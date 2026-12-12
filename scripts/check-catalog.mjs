#!/usr/bin/env node
// Checks that the skill catalog is consistent across the skill folders,
// .claude-plugin/plugin.json, README.md, and CHANGELOG.json.
// No dependencies. Run from anywhere: node scripts/check-catalog.mjs

import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join, dirname, posix } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];
const warnings = [];

const read = (rel) => readFileSync(join(root, rel), "utf8");
const isDir = (p) => existsSync(p) && statSync(p).isDirectory();

function readJson(rel) {
  try {
    return JSON.parse(read(rel));
  } catch (err) {
    errors.push(`${rel} is not valid JSON: ${err.message}`);
    return null;
  }
}

// Returns the top-level keys of a YAML frontmatter block, with scalar values.
// Handles plain, quoted, and folded/literal block scalars, which is all this
// repo uses. Nested keys (such as metadata.author) are recorded as present.
function parseFrontmatter(text, rel) {
  const lines = text.split(/\r?\n/);
  if (lines[0] !== "---") {
    errors.push(`${rel}: missing YAML frontmatter (first line must be ---)`);
    return null;
  }
  const end = lines.indexOf("---", 1);
  if (end === -1) {
    errors.push(`${rel}: frontmatter is not closed with ---`);
    return null;
  }
  const fields = {};
  let key = null;
  for (const line of lines.slice(1, end)) {
    const top = line.match(/^([A-Za-z][\w-]*):\s*(.*)$/);
    if (top) {
      key = top[1];
      const value = top[2].trim();
      fields[key] = /^[>|][-+]?$/.test(value) ? "" : value.replace(/^(["'])(.*)\1$/, "$2");
    } else if (key && /^\s+\S/.test(line)) {
      fields[key] = `${fields[key]} ${line.trim()}`.trim();
    } else if (line.trim() !== "") {
      errors.push(`${rel}: cannot parse frontmatter line: ${line}`);
    }
  }
  return fields;
}

// 1. Skills on disk
const skillsOnDisk = [];
for (const category of readdirSync(join(root, "skills")).sort()) {
  const catDir = join(root, "skills", category);
  if (!isDir(catDir)) continue;
  for (const name of readdirSync(catDir).sort()) {
    const skillDir = join(catDir, name);
    if (!isDir(skillDir)) continue;
    const rel = posix.join("skills", category, name);
    skillsOnDisk.push(rel);
    const skillFile = posix.join(rel, "SKILL.md");
    if (!existsSync(join(root, skillFile))) {
      errors.push(`${rel}: has no SKILL.md`);
      continue;
    }
    const fm = parseFrontmatter(read(skillFile), skillFile);
    if (!fm) continue;
    if (!fm.name) errors.push(`${skillFile}: frontmatter has no name`);
    else if (fm.name !== name) errors.push(`${skillFile}: name "${fm.name}" does not match folder "${name}"`);
    if (!fm.description) errors.push(`${skillFile}: frontmatter has no description`);
    if (!("license" in fm)) warnings.push(`${skillFile}: frontmatter has no license`);
    if (!("metadata" in fm)) warnings.push(`${skillFile}: frontmatter has no metadata (author, version)`);
  }
}

// 2. plugin.json
const plugin = readJson(".claude-plugin/plugin.json");
if (plugin) {
  const listed = (plugin.skills ?? []).map((p) => posix.normalize(p).replace(/\/$/, ""));
  const seen = new Set();
  for (const p of listed) {
    if (seen.has(p)) errors.push(`plugin.json lists ${p} more than once`);
    seen.add(p);
    if (!existsSync(join(root, p, "SKILL.md"))) errors.push(`plugin.json lists ${p}, which has no SKILL.md`);
  }
  for (const s of skillsOnDisk) {
    if (!seen.has(s)) errors.push(`${s} is missing from .claude-plugin/plugin.json`);
  }
}

// 3. README skills table
const readme = read("README.md");
const linked = [...readme.matchAll(/\]\(\.\/(skills\/[^)\s]+?)\/SKILL\.md\)/g)].map((m) => m[1]);
const linkCounts = new Map();
for (const l of linked) linkCounts.set(l, (linkCounts.get(l) ?? 0) + 1);
for (const [l, n] of linkCounts) {
  if (!existsSync(join(root, l, "SKILL.md"))) errors.push(`README.md links to ${l}/SKILL.md, which does not exist`);
  if (n > 1) errors.push(`README.md links to ${l}/SKILL.md ${n} times`);
}
for (const s of skillsOnDisk) {
  if (!linkCounts.has(s)) errors.push(`${s} is missing from the README skills table`);
}

// 4. CHANGELOG.json matches the plugin version
const changelog = readJson("CHANGELOG.json");
if (changelog && plugin) {
  const latest = Array.isArray(changelog) ? changelog[0]?.version : undefined;
  if (latest !== plugin.version) {
    errors.push(`plugin.json version ${plugin.version} does not match the latest CHANGELOG.json entry (${latest ?? "none"})`);
  }
}

// 5. Cursor rules
if (isDir(join(root, "rules"))) {
  for (const file of readdirSync(join(root, "rules")).filter((f) => f.endsWith(".mdc")).sort()) {
    const rel = posix.join("rules", file);
    const fm = parseFrontmatter(read(rel), rel);
    if (!fm) continue;
    for (const k of ["description", "globs", "alwaysApply"]) {
      if (!(k in fm)) errors.push(`${rel}: frontmatter has no ${k}`);
    }
  }
}

for (const w of warnings) console.log(`warning: ${w}`);
for (const e of errors) console.log(`error: ${e}`);
if (errors.length) {
  console.log(`\nCatalog check failed with ${errors.length} error(s).`);
  process.exit(1);
}
console.log(`Catalog check passed: ${skillsOnDisk.length} skills, plugin ${plugin.version}.`);
