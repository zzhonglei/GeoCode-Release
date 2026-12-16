#!/usr/bin/env node
// Validate every skill under contributions/. Run by validate.yml on PRs and by
// publish.yml before every build. Exits non-zero with a clear error list when any skill fails.
//
// Per-skill rules:
//   1. Directory id matches [a-z][a-z0-9-]*[a-z0-9] (URL-safe slug).
//   2. manifest/README.md exists and is non-empty.
//   3. manifest/meta.json exists, is valid JSON, and passes the meta schema.
//   4. skill/SKILL.md exists.
//   5. skill/SKILL.md frontmatter has `name` equal to the id and a non-empty `description`.
//   6. A skill whose files changed has a higher version than the published one (docs/CATALOG.md 2.4).

import { promises as fs } from "node:fs"
import path from "node:path"
import { execFileSync } from "node:child_process"
import {
  CONTRIBUTIONS_DIR,
  ID_REGEX,
  exists,
  listContributionIds,
  parseFrontmatter,
  publishedSource,
  readJson,
  walkFiles,
} from "./util.mjs"

// ----------------------------------------------------------------------------
// Semver helpers (hand-rolled — keep this script dependency-free)
// ----------------------------------------------------------------------------

const SEMVER_REGEX = /^(\d+)\.(\d+)\.(\d+)$/

/** Parse "1.2.3" → [1, 2, 3]. Returns null on malformed input. */
function parseSemver(v) {
  if (typeof v !== "string") return null
  const m = v.trim().match(SEMVER_REGEX)
  if (!m) return null
  return [Number(m[1]), Number(m[2]), Number(m[3])]
}

/** Strict-greater compare. Returns true iff a > b. */
function semverGt(a, b) {
  for (let i = 0; i < 3; i++) {
    if (a[i] > b[i]) return true
    if (a[i] < b[i]) return false
  }
  return false
}

// ----------------------------------------------------------------------------
// Published catalog (the baseline for the version check)
// ----------------------------------------------------------------------------

/**
 * Read the published catalog from the catalog branch: id -> { version, sources }. `sources` are the
 * content-hashed published paths, so they differ exactly when a file was added, removed, renamed or
 * changed. Empty when the catalog branch has not been fetched.
 */
function loadPublished() {
  let text
  try {
    text = execFileSync("git", ["show", "origin/catalog:store/catalog.json"], {
      stdio: ["ignore", "pipe", "ignore"],
      encoding: "utf-8",
    })
  } catch {
    console.warn("Warning: origin/catalog not fetched; skipping the version check.")
    return new Map()
  }
  const out = new Map()
  for (const s of JSON.parse(text).skills ?? []) {
    out.set(s.id, { version: s.version, sources: s.packageFiles.map((f) => f.source).sort() })
  }
  return out
}

// ----------------------------------------------------------------------------
// meta.json schema validation (hand-rolled, no npm deps)
// ----------------------------------------------------------------------------

function validateMeta(meta, errors, prefix) {
  const requireString = (key, opts = {}) => {
    const v = meta[key]
    if (v === undefined || v === null) {
      if (opts.optional) return
      errors.push(`${prefix} missing required field: ${key}`)
      return
    }
    if (typeof v !== "string") {
      errors.push(`${prefix} field ${key} must be a string`)
      return
    }
    if (!opts.allowEmpty && v.trim() === "") {
      errors.push(`${prefix} field ${key} must not be empty`)
    }
  }

  requireString("description")
  requireString("author")
  requireString("license")
  // version is required and must be MAJOR.MINOR.PATCH. Monotonic check below
  // (validateVersions) compares it against the catalog branch.
  requireString("version")
  if (typeof meta.version === "string" && meta.version.trim() !== "" && !parseSemver(meta.version)) {
    errors.push(`${prefix} field version must be MAJOR.MINOR.PATCH (e.g. "0.1.0")`)
  }

  if (!Array.isArray(meta.tags)) {
    errors.push(`${prefix} field tags must be an array`)
  } else if (meta.tags.length === 0) {
    errors.push(`${prefix} field tags must not be empty`)
  } else if (meta.tags.some((t) => typeof t !== "string" || t.trim() === "")) {
    errors.push(`${prefix} field tags must contain only non-empty strings`)
  }

  if (meta.deprecated !== undefined && typeof meta.deprecated !== "boolean") {
    errors.push(`${prefix} field deprecated must be a boolean if present`)
  }

  // displayName is OPTIONAL. When present, build-store.mjs uses it as the
  // catalog's UI-facing name in place of SKILL.md frontmatter.name. This
  // lets the LLM trigger label (frontmatter.name, often verbose) and the
  // UI card title (short, scannable) diverge when needed.
  if (meta.displayName !== undefined) {
    if (typeof meta.displayName !== "string") {
      errors.push(`${prefix} field displayName must be a string when present`)
    } else if (meta.displayName.trim() === "") {
      errors.push(`${prefix} field displayName must not be empty when present`)
    }
    // Length is enforced cross-field in validateSkill below — the effective
    // display name (displayName ?? frontmatter.name) is what actually ships
    // to the UI, so the check belongs there.
  }

  // sourceUrl is OPTIONAL. When present it must be an http(s) URL. The client's
  // "view details" link points here (e.g. an upstream repo) instead of a local
  // README — this is how a redistributed skill links to its canonical source.
  // A skill may omit README.md when it supplies a sourceUrl (enforced in
  // validateSkill below).
  if (meta.sourceUrl !== undefined) {
    if (typeof meta.sourceUrl !== "string") {
      errors.push(`${prefix} field sourceUrl must be a string when present`)
    } else if (!/^https?:\/\/\S+$/.test(meta.sourceUrl.trim())) {
      errors.push(`${prefix} field sourceUrl must be an http(s) URL when present`)
    }
  }
}

// ----------------------------------------------------------------------------
// Per-skill validation
// ----------------------------------------------------------------------------

async function validateSkill(id, errors) {
  const skillRoot = path.join(CONTRIBUTIONS_DIR, id)
  const prefix = `[${id}]`

  if (!ID_REGEX.test(id)) {
    errors.push(`${prefix} directory name must match ${ID_REGEX} (lowercase, hyphen-separated, URL-safe)`)
  }

  const manifestDir = path.join(skillRoot, "manifest")
  const skillDir = path.join(skillRoot, "skill")

  if (!(await exists(manifestDir))) {
    errors.push(`${prefix} missing manifest/ directory`)
    return
  }
  if (!(await exists(skillDir))) {
    errors.push(`${prefix} missing skill/ directory`)
    return
  }

  // 1. meta.json (parsed first so the README check can consult sourceUrl;
  //    hoisted out of try so step 4 can cross-check displayName)
  let meta
  const metaPath = path.join(manifestDir, "meta.json")
  if (!(await exists(metaPath))) {
    errors.push(`${prefix} missing manifest/meta.json`)
  } else {
    try {
      meta = await readJson(metaPath)
      validateMeta(meta, errors, prefix)
    } catch (err) {
      errors.push(`${prefix} ${err.message}`)
    }
  }

  // 2. README.md — required UNLESS meta.json supplies a sourceUrl. Every skill
  //    must have at least one human-facing info destination: a local README or
  //    a sourceUrl the client's "view details" link can point to.
  const hasSourceUrl = typeof meta?.sourceUrl === "string" && meta.sourceUrl.trim() !== ""
  const readmePath = path.join(manifestDir, "README.md")
  const readme = await fs.readFile(readmePath, "utf-8").catch(() => undefined)
  const readmeMissingOrEmpty = readme === undefined || readme.trim() === ""
  if (readmeMissingOrEmpty && !hasSourceUrl) {
    errors.push(`${prefix} must provide a non-empty manifest/README.md or a sourceUrl in meta.json`)
  }

  // 3. SKILL.md
  const skillMdPath = path.join(skillDir, "SKILL.md")
  const skillMd = await fs.readFile(skillMdPath, "utf-8").catch(() => undefined)
  if (skillMd === undefined) {
    errors.push(`${prefix} missing skill/SKILL.md`)
    return
  }
  const fm = parseFrontmatter(skillMd)
  if (!fm) {
    errors.push(`${prefix} skill/SKILL.md missing YAML frontmatter (--- ... ---)`)
    return
  }
  if (fm.data.name !== id) {
    errors.push(`${prefix} skill/SKILL.md frontmatter.name must be the id "${id}"`)
  }
  if (typeof fm.data.description !== "string" || fm.data.description.trim() === "") {
    errors.push(`${prefix} skill/SKILL.md frontmatter.description must be a non-empty string`)
  }

  // 4. Cross-field: effective display name (what actually ships to catalog
  //    and renders in UI cards) must stay short enough to display cleanly.
  //    Mirror the resolution rule in build-store.mjs: meta.displayName wins
  //    when present, otherwise SKILL.md frontmatter.name.
  const DISPLAY_NAME_MAX = 30
  const metaDisplayName = typeof meta?.displayName === "string" ? meta.displayName.trim() : ""
  const frontmatterName = typeof fm.data.name === "string" ? fm.data.name.trim() : ""
  const effectiveDisplayName = metaDisplayName || frontmatterName
  if (effectiveDisplayName.length > DISPLAY_NAME_MAX) {
    const source = metaDisplayName ? "manifest/meta.json displayName" : "SKILL.md frontmatter.name"
    errors.push(
      `${prefix} effective display name too long (${effectiveDisplayName.length} chars > ${DISPLAY_NAME_MAX}). ` +
        `Shorten ${source}, or — if frontmatter.name needs to stay verbose for LLM matching — add a short "displayName" in manifest/meta.json.`,
    )
  }
}

// ----------------------------------------------------------------------------
// Version check
// ----------------------------------------------------------------------------

/**
 * A version never goes down, and changed files need a higher version: an installed copy only
 * updates when the version rises. Works the same on a PR and on a direct push to main.
 */
async function validateVersions(ids, errors) {
  const published = loadPublished()
  for (const id of ids) {
    const before = published.get(id)
    if (!before) continue // not published yet
    const meta = await readJson(path.join(CONTRIBUTIONS_DIR, id, "manifest", "meta.json")).catch(() => undefined)
    const oldVer = parseSemver(before.version)
    const newVer = parseSemver(meta?.version)
    if (!oldVer || !newVer) continue // shape errors are reported by validateMeta

    const skillDir = path.join(CONTRIBUTIONS_DIR, id, "skill")
    const sources = []
    for (const rel of await walkFiles(skillDir)) {
      sources.push(publishedSource(id, rel, await fs.readFile(path.join(skillDir, rel))))
    }
    const changed = sources.sort().join("\n") !== before.sources.join("\n")

    if (semverGt(oldVer, newVer)) {
      errors.push(`[${id}] version ${meta.version} is lower than the published ${before.version}`)
    } else if (changed && !semverGt(newVer, oldVer)) {
      errors.push(`[${id}] skill/ changed but version is still ${meta.version}; raise it above the published ${before.version}`)
    }
  }
}

// ----------------------------------------------------------------------------
// Main
// ----------------------------------------------------------------------------

async function main() {
  const ids = await listContributionIds()
  if (ids.length === 0) {
    console.log("No contributions/ directories found — nothing to validate.")
    return
  }

  const errors = []
  for (const id of ids) {
    await validateSkill(id, errors)
  }
  await validateVersions(ids, errors)

  if (errors.length > 0) {
    console.error(`Validation failed for ${errors.length} issue(s):\n`)
    for (const e of errors) console.error(`  - ${e}`)
    process.exit(1)
  }
  console.log(`OK: ${ids.length} skill(s) passed validation.`)
}

main().catch((err) => {
  console.error("validate-skill.mjs crashed:", err)
  process.exit(2)
})
