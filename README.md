# Interface Craft

Personal collection of [Claude Code](https://claude.com/claude-code) skills
for UI/UX design and component generation.

## Available skills

- [`visual-foundations-ui`](visual-foundations-ui/SKILL.md) — generate or
  restyle UI components using a refined, minimal design language: static
  styling (restrained grayscale palette + single accent, border/shadow
  hierarchy, semantic corner radius, split typography) in
  [`principles.md`](visual-foundations-ui/reference/principles.md), motion
  rules (easing, duration, what to animate and when not to) in
  [`interactions.md`](visual-foundations-ui/reference/interactions.md), and a
  revision-triggered feedback loop that learns designer-specific preferences
  into [`preferences.md`](visual-foundations-ui/reference/preferences.md).

## Install

The fastest way — no install step, just run it in your project:

```bash
npx interface-craft
```

This copies every skill in this repo into `./.claude/skills/`. To install
into your global `~/.claude/skills/` instead (available across all
projects):

```bash
npx interface-craft --global
```

To install a specific skill only:

```bash
npx interface-craft visual-foundations-ui
```

If a skill of the same name is already installed, it's skipped by default —
pass `--force` to overwrite it with the version from this repo.

### As a dev dependency

If you'd rather pin a version and re-run the install as part of your own
project's setup:

```bash
npm install --save-dev interface-craft
npx interface-craft
```

### Manual clone

```bash
git clone https://github.com/imericsin/interface-craft.git
cp -r interface-craft/visual-foundations-ui ~/.claude/skills/
```
