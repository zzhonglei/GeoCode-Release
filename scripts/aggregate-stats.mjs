#!/usr/bin/env node
// Fill downloadCount in store/catalog.json from the ledger stats-history.json, which keeps jsdelivr's daily hits on
// the catalog branch's SKILL.md files (docs/CATALOG.md 5).
//
// Ledger: { "catalog": { "/core/<id>/SKILL.<hash>.md": { "<date>": hits, ... } } }. It is the source of truth: a
// skill's downloadCount is the sum over every date of every SKILL.md path of the skill, so each version's downloads
// add up. Downloads through the retired release branch, which older clients used, were folded into a "seed" bucket
// under each skill's SKILL.md path of the time; they add up the same way, and no harvest writes that bucket.
//
// Both period=day and period=year are queried: the stats API returns only the top 100 files, and day records a new
// SKILL.<hash> the day it is installed; year catches up on runs that were missed. A bucket takes the larger of the
// stored and the fetched hits, never their sum: jsdelivr lags about two days, so a recent day keeps rising across runs.

import { promises as fs } from "node:fs"
import path from "node:path"

const REPO = "zzhonglei/GeoCode-Release"
const BRANCH = "catalog"
const PERIODS = ["day", "year"]

// publish.yml points CATALOG_PATH at the built catalog before it is deployed; refresh-stats.yml runs on the catalog
// branch, where it is ./store/catalog.json. The ledger lives beside the catalog.
const CATALOG_PATH = path.resolve(process.env.CATALOG_PATH ?? "./store/catalog.json")
const LEDGER_PATH = path.join(path.dirname(CATALOG_PATH), "stats-history.json")

const SKILL_PATH_REGEX = /^\/core\/([^/]+)\/SKILL\.[a-f0-9]+\.md$/

// Skills published again under a new id: old id -> new id, the old id's downloads counting for the new one.
const RENAMED = { "docx-reader": "docx" }

/** The branch's files with hits in one period: [{ name, dates: { date: hits } }]. */
async function fetchFiles(period) {
  const url = `https://data.jsdelivr.com/v1/stats/packages/gh/${REPO}@${BRANCH}/files?period=${period}&limit=100`
  const res = await fetch(url, { headers: { Accept: "application/json" } })
  if (!res.ok) throw new Error(`stats ${period}: ${res.status} ${res.statusText}`)
  const body = await res.json()
  if (!Array.isArray(body)) throw new Error(`stats ${period}: unexpected body`)
  return body
    .filter((file) => typeof file?.name === "string" && file.hits?.dates && typeof file.hits.dates === "object")
    .map((file) => ({ name: file.name, dates: file.hits.dates }))
}

/** Merges fetched SKILL.md buckets into the ledger's entries; true when any rose. */
function merge(entries, files) {
  let changed = false
  for (const { name, dates } of files) {
    if (!SKILL_PATH_REGEX.test(name)) continue
    const bucket = (entries[name] ??= {})
    for (const [date, raw] of Object.entries(dates)) {
      const hits = Number(raw)
      if (Number.isFinite(hits) && hits > (bucket[date] ?? 0)) {
        bucket[date] = hits
        changed = true
      }
    }
  }
  return changed
}

/** downloadCount by skill id. */
function countBySkill(entries) {
  const counts = {}
  for (const [name, bucket] of Object.entries(entries)) {
    const found = name.match(SKILL_PATH_REGEX)?.[1]
    if (!found) continue
    const id = RENAMED[found] ?? found
    counts[id] = (counts[id] ?? 0) + Object.values(bucket).reduce((sum, hits) => sum + (Number(hits) || 0), 0)
  }
  return counts
}

const writeJson = (file, data) => fs.writeFile(file, JSON.stringify(data, null, 2) + "\n", "utf-8")

async function main() {
  // Both must be there and readable: rebuilt without the ledger, every count would fall to what jsdelivr still
  // reports, and the ledger written back would lose the rest for good.
  const catalog = JSON.parse(await fs.readFile(CATALOG_PATH, "utf-8"))
  const ledger = JSON.parse(await fs.readFile(LEDGER_PATH, "utf-8"))
  const entries = ledger[BRANCH]
  if (!entries || typeof entries !== "object" || Object.keys(entries).length === 0) {
    throw new Error(`the ledger has no ${BRANCH} entries`)
  }

  // jsdelivr being unreachable is no failure: the counts are rebuilt from the ledger as it is.
  let ledgerChanged = false
  for (const period of PERIODS) {
    try {
      if (merge(entries, await fetchFiles(period))) ledgerChanged = true
    } catch (err) {
      console.warn(`Stats fetch failed (non-fatal): ${err.message}`)
    }
  }

  const counts = countBySkill(entries)
  let catalogChanged = false
  for (const skill of catalog.skills) {
    const next = counts[skill.id] ?? 0
    if (skill.downloadCount !== next) {
      skill.downloadCount = next
      catalogChanged = true
    }
  }

  // Every skill in the catalog should have ledger entries; one without is installed by no one yet, or its SKILL.md
  // hits were never captured.
  const missing = catalog.skills.filter((skill) => counts[skill.id] === undefined).map((skill) => skill.id)
  console.log(
    `Stats: ${catalog.skills.length} skill(s), ${catalog.skills.length - missing.length} located` +
      (missing.length ? ` — MISSING: ${missing.join(", ")}` : ""),
  )

  if (catalogChanged) {
    catalog.lastStatsAt = new Date().toISOString()
    await writeJson(CATALOG_PATH, catalog)
    console.log(`Updated downloadCount for ${catalog.skills.length} skill(s).`)
  } else {
    console.log("No downloadCount changes — catalog unchanged.")
  }

  if (ledgerChanged) {
    await writeJson(LEDGER_PATH, ledger)
    console.log(`Updated ledger (${Object.keys(entries).length} path(s) tracked).`)
  } else {
    console.log("No ledger changes — stats-history.json unchanged.")
  }
}

main().catch((err) => {
  console.error("aggregate-stats.mjs failed:", err.message)
  process.exit(1)
})
