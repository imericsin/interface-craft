#!/usr/bin/env node
import { cp, mkdir, readdir, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const packageRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");

function parseArgs(argv) {
  const args = { global: false, skills: [], force: false };
  for (const arg of argv) {
    if (arg === "--global" || arg === "-g") args.global = true;
    else if (arg === "--force" || arg === "-f") args.force = true;
    else if (arg === "--help" || arg === "-h") args.help = true;
    else args.skills.push(arg);
  }
  return args;
}

async function listAvailableSkills() {
  const entries = await readdir(packageRoot, { withFileTypes: true });
  const skills = [];
  for (const entry of entries) {
    if (!entry.isDirectory() || entry.name.startsWith(".") || entry.name === "bin") continue;
    if (existsSync(join(packageRoot, entry.name, "SKILL.md"))) skills.push(entry.name);
  }
  return skills.sort();
}

function printHelp(available) {
  console.log(`interface-craft — install Claude Code skills

Usage:
  npx interface-craft [skill...] [options]

Options:
  --global, -g   Install into ~/.claude/skills instead of ./.claude/skills
  --force, -f    Overwrite an existing skill directory of the same name
  --help, -h     Show this help

With no [skill...] given, installs all available skills.

Available skills:
  ${available.join("\n  ") || "(none found)"}
`);
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const available = await listAvailableSkills();

  if (args.help) {
    printHelp(available);
    return;
  }

  const targets = args.skills.length > 0 ? args.skills : available;
  const unknown = targets.filter((name) => !available.includes(name));
  if (unknown.length > 0) {
    console.error(`Unknown skill(s): ${unknown.join(", ")}`);
    console.error(`Available: ${available.join(", ")}`);
    process.exitCode = 1;
    return;
  }

  const destRoot = args.global
    ? join(homedir(), ".claude", "skills")
    : join(process.cwd(), ".claude", "skills");

  await mkdir(destRoot, { recursive: true });

  for (const name of targets) {
    const src = join(packageRoot, name);
    const dest = join(destRoot, name);

    if (existsSync(dest) && !args.force) {
      console.log(`Skipping ${name} — already exists at ${dest} (use --force to overwrite)`);
      continue;
    }

    await cp(src, dest, { recursive: true, force: true });
    console.log(`Installed ${name} → ${dest}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
