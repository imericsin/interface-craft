---
name: visual-foundations-ui
description: Generate or restyle a UI component (button, card, toolbar, modal, badge, dropdown, etc.) using a restrained grayscale palette with a single accent, border-vs-shadow hierarchy, semantic corner radius, split display/functional typography, and motion-first interactions. Use when the user asks to build, design, or style a UI component and wants this specific refined, minimal aesthetic.
---

# Visual foundations for UI components

Generate new UI components (or restyle existing ones) using a considered
visual language: React + Tailwind + Framer Motion is the default stack, but
the principles apply to any framework.

Work in two steps:

## Step 1 — Apply the baked-in principles

Use `reference/principles.md` as the primary source of truth. It encodes five
rules:

1. **Restraint with one loud accent** — grayscale base (off-white canvas,
   white surfaces, near-black text), one accent color reserved strictly for
   status/attention/brand (never a default button fill).
2. **Border vs. shadow as a hierarchy tool** — outer structural containers get
   a 1px hairline border; inner floating/interactive elements (toolbars,
   badges, cards-within-cards) get a soft shadow instead. Never stack both on
   the same edge.
3. **Radius maps to semantics** — full/pill radius for anything transient or
   status-like (toolbars, badges, chips, tabs); medium radius (`rounded-xl`/
   `2xl`, ~12–16px) for content containers. Avoid sharp corners entirely.
4. **Split typography** — one display/expressive typeface for headline/brand
   moments only, one clean grotesque sans for all functional UI text, and
   monospace reserved exclusively for literal/technical strings (paths,
   hashes, code-like values). Never mix these roles.
5. **Motion-first, chrome-second** — static styling stays deliberately simple
   so it doesn't compete with interaction/motion for attention. Prefer subtle
   transitions (hover, state change, expand/collapse) over decorative static
   styling.

Read `reference/principles.md` in full before generating code — it has the
concrete token values (colors, radius scale, shadow values, spacing) to apply,
not just the prose rules above.

For anything time-based — easing, duration, what property to animate, and
when to skip animation entirely — read `reference/interactions.md`. It's the
source of truth for motion, same role `principles.md` plays for static
styling.

When generating a component:

- Identify which of the five rules are load-bearing for *this* component type
  (e.g. a badge cares most about rule 3 + rule 1; a modal cares most about
  rule 2 + rule 4).
- Default to the token values in `reference/principles.md` rather than
  inventing new colors/radii/shadows.
- Default to the easing/duration rules in `reference/interactions.md` for any
  transition or animation rather than picking curves/timings ad hoc.
- If the user's existing codebase already has a design system or token file,
  reconcile: keep their existing color tokens/semantic names, but apply the
  *structural* rules (radius taxonomy, border/shadow split, type split) from
  this skill on top of them. Don't force the exact reference palette into a
  codebase that already has its own.
- Before applying the general defaults, check `reference/preferences.md` for
  entries relevant to this component type or category — a learned preference
  overrides the general principle it narrows.

## Step 2 — Audit against a live reference (optional)

`reference/principles.md` is a fixed snapshot, not a live feed, so treat it as
a strong default rather than an absolute truth. If the user has a specific
live site or app they want matched:

1. Fetch the current reference in a browser tool.
2. Screenshot 2–4 components of a similar *type* to what was just built.
3. Compare against what was generated: check accent color usage, radius
   choice, border-vs-shadow placement, and type pairing.
4. Note any drift and apply corrections if it's clearly a principle miss.
   If the reference itself has evolved in a way that contradicts
   `reference/principles.md`, flag it to the user and offer to update the
   reference doc — don't silently rewrite the shared reference without
   telling them, since other consumers of this skill rely on it.

Skip this step when there's no specific live reference to check against, the
user has no browser tool available, or they explicitly say to skip it.

## Learning from revisions

Taste is trainable through deliberate reflection, not just exposure — the
same is true for this skill's output. If a single component goes through
**more than 3 rounds of revision** in one working session (the user asks for
a change, then another, then another, then a fourth+), that's a signal the
generated defaults missed something the general principles doc can't know
about this designer's taste. At that point:

1. Pause before making the next change and ask *why* — not just "what should
   I change" but "what about the previous versions wasn't working, and is
   that a one-off for this component or a preference you'd want applied more
   broadly?" The goal is to distinguish a one-off fix from a durable rule.
2. If the designer confirms it's a durable preference (not just "this one
   component is unusual"), propose a short, concrete entry for
   `reference/preferences.md` — a rule plus a one-line reason, following the
   format already in that file. Show the proposed entry before writing it.
3. Only write to `reference/preferences.md` after the designer confirms the
   wording. This file is meant to stay curated and specific, not an
   auto-logged history of every edit.
4. On future components, check `reference/preferences.md` *before* applying
   the general defaults from `principles.md`/`interactions.md` — a learned
   preference narrows or overrides the general rule it addresses, it doesn't
   sit alongside it as an equal, competing option.

Don't apply this after 1-2 revisions — normal iteration doesn't need a
retro. The 3-revision threshold is a floor, not a trigger to interrupt the
designer's flow early; use judgment if revisions are clearly trivial (typo
fixes, a single color tweak) versus substantive (repeated pushback on the
same structural choice).

## Output expectations

- Produce working component code (framework matching the user's project, or
  React + Tailwind if unspecified/greenfield), not just a description.
- Keep Framer Motion (or the project's existing animation library) transitions
  short and purposeful — hover/tap scale, height/opacity expand, spring for
  playful elements — matching rule 5. Don't animate everything; static
  elements should stay static.
- Briefly note (1–2 sentences, not a report) which of the five rules most
  shaped the output, so the user can sanity-check the styling choice.
