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

## Usage

Clone into a project's `.claude/skills/` directory (or your global
`~/.claude/skills/`) to make a skill available:

```bash
git clone https://github.com/imericsin/interface-craft.git
cp -r interface-craft/visual-foundations-ui ~/.claude/skills/
```
