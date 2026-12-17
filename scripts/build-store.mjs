#!/usr/bin/env node
// Walk contributions/, content-hash every file under skill/, and lay out the two
// publish trees under dist/ (docs/CATALOG.md 3):
//
//   dist/catalog/   -> the `catalog` branch
//     store/catalog.json           the catalog
//     core/<id>/SKILL.<hash>.md     only SKILL.md, the download-count surface
//   dist/assets/    -> the `assets` branch
//     core/<id>/<every other file, hashed>
//
// downloadCount is emitted as 0 here; aggregate-stats.mjs fills it from the
// date-bucket ledger (stats-history.json), which lives on the `catalog` branch.

import { promises as fs } from "node:fs"
import path from "node:path"
import {
  CONTRIBUTIONS_DIR,
  REPO_ROOT,
  exists,
  listContributionIds,
  parseFrontmatter,
  publishedSource,
  readJson,
  walkFiles,
} from "./util.mjs"

// ----------------------------------------------------------------------------
// Config — branch names are the contract identifier (catalog refs, workflow
// deploy targets, stats query URLs all derive from these). Change here only.
// ----------------------------------------------------------------------------
const REPO = "zzhonglei/GeoCode-Release"
const CATALOG_BRANCH = "catalog" // stats surface + catalog index (only SKILL.md)
const ASSETS_BRANCH = "assets" // bulk skill files (everything except SKILL.md)

const SCHEMA_VERSION = 3

const DIST_DIR = path.join(REPO_ROOT, "dist")
const DIST_CATALOG = path.join(DIST_DIR, "catalog")
const DIST_ASSETS = path.join(DIST_DIR, "assets")

// Download bases written into the catalog: a file is at `refs[file.ref] + "/" + file.source`
// (jsdelivr), or at `fallbackRefs[file.ref] + "/" + file.source` (GitHub raw). publish.yml then
// pins `refs.assets` to the commit it deploys (docs/CATALOG.md 1).
const REFS = {
  catalog: `https://cdn.jsdelivr.net/gh/${REPO}@${CATALOG_BRANCH}`,
  assets: `https://cdn.jsdelivr.net/gh/${REPO}@${ASSETS_BRANCH}`,
}
const FALLBACK_REFS = {
  catalog: `https://raw.githubusercontent.com/${REPO}/${CATALOG_BRANCH}`,
  assets: `https://raw.githubusercontent.com/${REPO}/${ASSETS_BRANCH}`,
}

// ----------------------------------------------------------------------------
// Helpers
// ----------------------------------------------------------------------------

async function copyFile(srcAbs, destAbs) {
  await fs.mkdir(path.dirname(destAbs), { recursive: true })
  await fs.copyFile(srcAbs, destAbs)
}

async function writeJson(p, data) {
  await fs.mkdir(path.dirname(p), { recursive: true })
  await fs.writeFile(p, JSON.stringify(data, null, 2) + "\n", "utf-8")
}

async function rmrf(p) {
  await fs.rm(p, { recursive: true, force: true })
}

// ----------------------------------------------------------------------------
// Per-skill build
// ----------------------------------------------------------------------------

async function buildSkill(id) {
  const root = path.join(CONTRIBUTIONS_DIR, id)
  const manifestDir = path.join(root, "manifest")
  const skillDir = path.join(root, "skill")

  const meta = await readJson(path.join(manifestDir, "meta.json"))
  const skillMd = await fs.readFile(path.join(skillDir, "SKILL.md"), "utf-8")
  const fm = parseFrontmatter(skillMd)
  if (!fm) throw new Error(`[${id}] SKILL.md missing frontmatter`)
  const frontmatterName = String(fm.data.name ?? "").trim()
  if (!frontmatterName) throw new Error(`[${id}] frontmatter.name is required`)
  // meta.displayName when set, otherwise frontmatter.name (which validation keeps equal to the id).
  const metaDisplayName = typeof meta.displayName === "string" ? meta.displayName.trim() : ""
  const displayName = metaDisplayName || frontmatterName

  const skillFiles = await walkFiles(skillDir)
  if (!skillFiles.includes("SKILL.md")) throw new Error(`[${id}] skill/SKILL.md missing`)

  const packageFiles = [] // { source, dest, ref }
  let totalBytes = 0

  for (const rel of skillFiles) {
    const srcAbs = path.join(skillDir, rel)
    const buf = await fs.readFile(srcAbs)
    const source = publishedSource(id, rel, buf)
    const ref = rel === "SKILL.md" ? "catalog" : "assets"
    packageFiles.push({ source, dest: rel, ref })
    await copyFile(srcAbs, path.join(ref === "catalog" ? DIST_CATALOG : DIST_ASSETS, source))
    totalBytes += buf.byteLength
  }

  return {
    id,
    displayName,
    version: meta.version,
    description: meta.description,
    tags: meta.tags,
    author: meta.author,
    license: meta.license,
    deprecated: meta.deprecated === true,
    ...(typeof meta.sourceUrl === "string" && meta.sourceUrl.trim() ? { sourceUrl: meta.sourceUrl.trim() } : {}),
    size: totalBytes,
    fileCount: skillFiles.length,
    downloadCount: 0,
    packageFiles,
  }
}

// ----------------------------------------------------------------------------
// Main
// ----------------------------------------------------------------------------

async function main() {
  if (!(await exists(CONTRIBUTIONS_DIR))) {
    console.error("contributions/ does not exist — nothing to build.")
    process.exit(1)
  }

  await rmrf(DIST_DIR)

  const generatedAt = new Date().toISOString()
  const ids = (await listContributionIds()).sort()

  const skills = []
  for (const id of ids) {
    console.log(`Building ${id}...`)
    skills.push(await buildSkill(id))
  }

  await writeJson(path.join(DIST_CATALOG, "store", "catalog.json"), {
    schemaVersion: SCHEMA_VERSION,
    generatedAt,
    refs: REFS,
    fallbackRefs: FALLBACK_REFS,
    skills,
  })

  console.log(`OK: built ${skills.length} skill(s) into dist/catalog + dist/assets`)
}

main().catch((err) => {
  console.error("build-store.mjs crashed:", err)
  process.exit(2)
})
