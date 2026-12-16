#!/usr/bin/env node
// check-facts.mjs: re-read the names index.html prints against the a0lite-braid tree.
//
// The page names CLI groups and verbs, repository files, and (when printed)
// skill directories, CLI modules and plugin paths. Those names live in another
// repository and move when it moves, so this script extracts them from the page
// and checks each one exists in the source checkout. Nothing here uses the
// network, and nothing writes.
//
//   node check-facts.mjs [--file index.html] [--source <a0lite-braid checkout>]
//
// Exit 0 every name checked and holds; 1 a name moved; 2 the page or source
// cannot be read; 3 at least one name could not be checked (e.g. permission).

import { readFileSync, statSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));

function parseArgs(argv) {
  const opts = {
    file: join(HERE, "index.html"),
    source: resolve(HERE, "../../a0lite-braid"),
  };
  for (let i = 0; i < argv.length; i++) {
    const flag = argv[i];
    const value = argv[i + 1];
    if (flag === "--file") opts.file = resolve(value ?? ""), i++;
    else if (flag === "--source") opts.source = resolve(value ?? ""), i++;
    else if (flag === "--help" || flag === "-h") { console.log(usage()); process.exit(0); }
    else { console.error(`unknown argument ${flag}\n\n${usage()}`); process.exit(64); }
  }
  return opts;
}

function usage() {
  return "usage: node check-facts.mjs [--file index.html] [--source <a0lite-braid checkout>]";
}

const opts = parseArgs(process.argv.slice(2));

let html;
try {
  html = readFileSync(opts.file, "utf8");
} catch (error) {
  console.error(`FAIL: cannot read ${opts.file} (${error.message})`);
  process.exit(2);
}

let sourceStat;
try {
  sourceStat = statSync(opts.source);
} catch (error) {
  console.error(`FAIL: cannot read source ${opts.source} (${error.message})`);
  process.exit(2);
}
if (!sourceStat.isDirectory()) {
  console.error(`FAIL: source is not a directory: ${opts.source}`);
  process.exit(2);
}

// Strip tags so names split across markup (e.g. <code>) are read as text.
const text = html
  .replace(/<script[\s\S]*?<\/script>/gi, " ")
  .replace(/<style[\s\S]*?<\/style>/gi, " ")
  .replace(/<[^>]+>/g, " ")
  .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");

const uniq = (list) => [...new Set(list)];

// Skill directory names: skills/<name>/ (the directory name under the plugin's skills/).
const skillNames = uniq([...text.matchAll(/(?<![A-Za-z0-9_.\/-])skills\/([a-z0-9][a-z0-9-]*)\//g)].map((m) => m[1]));

// CLI modules: braid/<name>.py: exclude the nested plugin-prefix form
// (.a0lite/plugins/braid/braid/...), which is a plugin path, checked separately.
const cliModules = uniq([...text.matchAll(/(?<![A-Za-z0-9_.\/-])braid\/([a-z_][a-z0-9_]*\.py)\b/g)].map((m) => m[1]));

// Plugin paths: .a0lite/plugins/braid/braid[/...]
const pluginPaths = uniq(
  [...text.matchAll(/\.a0lite\/plugins\/braid\/braid(?:\/[A-Za-z0-9_.-]+(?:\/[A-Za-z0-9_.-]+)*)?\/?/g)]
    .map((m) => m[0].replace(/[.,;:)]+$/, "")),
);

// CLI groups and verbs: `braid <group> <verb> ...`, including pipe forms like
// `braid memory add|search|list|forget`. The group must be in cli.py's GROUPS and
// every verb must be a verb the group's module registers.
// Commands are read from code and pre blocks only, so prose such as "braid on
// a0lite" is not mistaken for an invocation.
const codeText = [...html.matchAll(/<(code|pre)[^>]*>([\s\S]*?)<\/\1>/gi)]
  .map((m) => m[2].replace(/<[^>]+>/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&"))
  .join("\n");
const cliCommands = [];
for (const m of codeText.matchAll(/\bbraid ([a-z]+) ([a-z]+(?:\|[a-z]+)*)/g)) {
  const group = m[1];
  const verbs = m[2].split("|");
  cliCommands.push({ group, verbs });
}

// Other repository files/directories named by the page: bin/..., scripts/..., docs/..., tests/...
const repoPaths = uniq(
  [...text.matchAll(/(?<![A-Za-z0-9_.\/-])(?:bin|scripts|docs|tests)\/[A-Za-z0-9_.\/-]+/g)]
    .map((m) => m[0].replace(/[.,;:)]+$/, "").replace(/\/+$/, "")),
);

function readTextSafe(path) {
  try {
    return readFileSync(path, "utf8");
  } catch (error) {
    if (error && (error.code === "EACCES" || error.code === "EPERM")) return null;
    return null;
  }
}

const results = [];
const ok = (kind, name, detail) => results.push({ state: "ok", kind, name, detail });
const moved = (kind, name, detail) => results.push({ state: "moved", kind, name, detail });
const unchecked = (kind, name, detail) => results.push({ state: "unchecked", kind, name, detail });

function existsWithMode(path) {
  try {
    statSync(path);
    return { exists: true };
  } catch (error) {
    if (error && (error.code === "EACCES" || error.code === "EPERM")) return { exists: null, reason: error.message };
    if (error && error.code === "ENOENT") return { exists: false };
    return { exists: false };
  }
}

// 0. CLI groups and verbs.
{
  const cliPath = join(opts.source, "braid/cli.py");
  const cliSrc = readTextSafe(cliPath);
  if (cliSrc === null) {
    for (const { group, verbs } of cliCommands) unchecked("cli-verb", `braid ${group} ${verbs.join("|")}`, `cannot read ${cliPath}`);
  } else {
    const gm = cliSrc.match(/GROUPS\s*=\s*\(([^)]*)\)/);
    if (!gm) {
      for (const { group, verbs } of cliCommands) unchecked("cli-verb", `braid ${group} ${verbs.join("|")}`, `no GROUPS in ${cliPath}`);
    } else {
      const groups = [...gm[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]);
      const seen = new Set();
      for (const { group, verbs } of cliCommands) {
        const label = `braid ${group} ${verbs.join("|")}`;
        if (seen.has(label)) continue;
        seen.add(label);
        if (!groups.includes(group)) { moved("cli-verb", label, `group ${group} is not in braid/cli.py GROUPS`); continue; }
        const modPath = join(opts.source, "braid", `${group}.py`);
        const src = readTextSafe(modPath);
        if (src === null) { unchecked("cli-verb", label, `cannot read ${modPath}`); continue; }
        const missing = verbs.filter((v) => !new RegExp(`["']${v}["']`).test(src));
        if (missing.length) { moved("cli-verb", label, `verb(s) ${missing.join(", ")} not registered in braid/${group}.py`); continue; }
        ok("cli-verb", label, `braid/${group}.py`);
      }
    }
  }
}

// 1. Skill directories.
if (skillNames.length) {
  const root = join(opts.source, ".a0lite/plugins/braid/braid/skills");
  let rootReadable = true;
  try {
    readdirSync(root);
  } catch {
    rootReadable = false;
  }
  for (const name of skillNames) {
    const dir = join(root, name);
    const md = join(dir, "SKILL.md");
    const probe = existsWithMode(dir);
    if (probe.exists === null) { unchecked("skill", name, probe.reason); continue; }
    if (!rootReadable || !probe.exists) { moved("skill", name, `missing ${dir}`); continue; }
    const mdProbe = existsWithMode(md);
    if (mdProbe.exists === null) { unchecked("skill", name, mdProbe.reason); continue; }
    if (!mdProbe.exists) { moved("skill", name, `missing ${md}`); continue; }
    ok("skill", name, `.a0lite/plugins/braid/braid/skills/${name}/SKILL.md`);
  }
}

// 2. CLI modules.
for (const file of cliModules) {
  const path = join(opts.source, "braid", file);
  const probe = existsWithMode(path);
  if (probe.exists === null) { unchecked("cli", file, probe.reason); continue; }
  if (!probe.exists) { moved("cli", `braid/${file}`, `missing ${path}`); continue; }
  ok("cli", `braid/${file}`, `braid/${file}`);
}

// 3. Plugin paths (when the page prints one).
for (const rel of pluginPaths) {
  const path = join(opts.source, rel);
  const probe = existsWithMode(path);
  if (probe.exists === null) { unchecked("plugin", rel, probe.reason); continue; }
  if (!probe.exists) { moved("plugin", rel, `missing ${path}`); continue; }
  ok("plugin", rel, rel);
}

// 3b. Aging figures: no version-like tokens or tallies on the page.
{
  // Release versions: three-part numbers or a v-prefixed pair. A runtime floor
  // such as "Python 3.12" is a requirement, not a release figure.
  const semver = text.match(/\bv?\d+\.\d+\.\d+\b|\bv\d+\.\d+\b/g);
  if (semver) moved("figures", "no aging figures", `release version token(s): ${[...new Set(semver)].join(", ")}`);
  else ok("figures", "no aging figures", "no release versions");
}

// 4. Other repository files/directories.
for (const rel of repoPaths) {
  const path = join(opts.source, rel);
  const probe = existsWithMode(path);
  if (probe.exists === null) { unchecked("repo", rel, probe.reason); continue; }
  if (!probe.exists) { moved("repo", rel, `missing ${path}`); continue; }
  ok("repo", rel, rel);
}

// Report.
for (const r of results) {
  if (r.state === "ok") console.log(`  ok         ${r.kind.padEnd(7)} ${r.name}`);
  else if (r.state === "moved") console.log(`  MOVED      ${r.kind.padEnd(7)} ${r.name}: ${r.detail}`);
  else console.log(`  unchecked  ${r.kind.padEnd(7)} ${r.name}: ${r.detail}`);
}

const checked = results.filter((r) => r.state === "ok").length;
const movedCount = results.filter((r) => r.state === "moved").length;
const uncheckedCount = results.filter((r) => r.state === "unchecked").length;
console.log("");
console.log(`checked ${checked}, moved ${movedCount}, unchecked ${uncheckedCount} (of ${results.length} names)`);

if (movedCount > 0) process.exit(1);
if (uncheckedCount > 0) process.exit(3);
process.exit(0);
