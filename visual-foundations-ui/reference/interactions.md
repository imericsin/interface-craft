# Interaction & motion principles (reference snapshot)

Source of truth for how components move. Pairs with `principles.md` (which
covers static visual styling) — this doc covers everything time-based:
easing, duration, what to animate, and when *not* to animate.

## Choosing an easing curve

Easing is the single biggest lever on whether motion feels "right." Pick by
what the element is doing, not by habit:

- **`ease-out`** — default for anything **entering or exiting**: modals,
  dropdowns, popovers, toasts, page/section intro animations. Accelerates at
  the start, which reads as responsive — the element feels like it's
  reacting immediately to the trigger.
- **`ease-in-out`** — for elements **already on screen that move or morph**
  in place: a container resizing, a Dynamic-Island-style shape change, a
  panel sliding to a new position without leaving the viewport. Mimics
  natural acceleration-then-deceleration, like a car.
- **`ease`** (the CSS default/built-in) — reserve for **small hover
  transitions**: color, background-color, opacity. Its asymmetry (starts
  faster than it ends) suits small, gentle changes. Don't reach for it
  outside hover-scale interactions.
- **`ease-in`** — avoid for UI generally. Slow start / fast end reads as
  sluggish; it works against the expectation that motion settles at the end.
- **`linear`** — avoid for standard UI motion (looks robotic). Legitimate
  uses only: continuous/looping animation (marquees), literal time
  visualization (a "hold to delete" progress fill), 3D rotation.
- **Custom cubic-bezier curves** generally beat the browser's built-in
  named easings — the built-ins' acceleration isn't strong enough for most
  UI motion. Default to a custom curve unless the situation is the `ease`/
  hover case above.

## What to animate

- Animate `transform` and `opacity` only — these are compositor-safe and
  don't trigger layout/paint. This is the default for essentially every
  transition in a component.
- Be explicit about which properties transition. Never use `transition: all`
  — it silently animates properties that change for unrelated reasons.
- Multi-property transitions should share one duration/easing pair unless
  there's a specific reason to stagger them:
  ```css
  transition: transform 0.2s ease, opacity 0.2s ease;
  ```
- Put `transition-delay` on its own line rather than burying it in shorthand
  (`transition: transform 0.2s ease 1s` is hard to scan) — write
  `transition-delay: 1s;` separately.
- Gate hover-only transitions behind
  `@media (hover: hover) and (pointer: fine)` so touch devices don't get
  stuck in a hover state after a tap.

## Duration

- Keep UI animations short — **under ~300ms** as a hard ceiling for most
  interface motion. A `180ms` transition frequently reads as *more*
  responsive than a `400ms` one for the same interaction (e.g. a select
  opening).
- `0.2s` (200ms) is a reasonable default starting point for a generic
  transform/opacity transition; tune down for frequent/small interactions,
  tune up only for larger layout shifts.
- Prefer CSS transitions (interruptible, retargetable) over keyframe
  animations for anything that might be interrupted mid-motion by a new user
  action — e.g. re-triggering before the first animation finishes. Keyframes
  can cause visible jumps when interrupted; transitions smoothly retarget.

## Concrete technique checklist

- **Buttons**: scale to `0.97` on `:active` with a fast (~150ms) transition
  for tactile feedback.
- **Enter animations**: don't animate in from `scale(0)` — it reads as
  unnatural (nothing in the real world appears from literally nothing).
  Start from `0.9` or higher.
- **Sequential popovers/tooltips**: once one is already open, skip the
  entry delay for the next one triggered right after — the delay is a
  debounce against accidental hovers, not a stylistic pause, so it shouldn't
  re-apply while the user is clearly already interacting with this group of
  elements.
- **Popovers/menus/dropdowns**: scale from their trigger point via
  `transform-origin`, not from center — makes the motion feel spatially
  connected to what opened it.
- **Stuck/awkward transitions**: if a transition still feels off after
  correct easing + duration, a subtle blur filter across the transition can
  mask the visual gap between start and end states. Use as a last resort,
  not a first instinct.

## When *not* to animate

Motion is a tool, not an obligation — the rest of this skill treats motion
as a first-class part of the aesthetic (see `principles.md`'s "motion-first,
chrome-second"), but that doesn't mean every interaction needs it:

- **Never animate keyboard-initiated actions.** A keyboard shortcut expects
  an instant result; adding motion here reads as lag, not polish.
- **Be wary of animating high-frequency, repetitive interactions** — a
  component a user triggers dozens of times a day (e.g. opening a command
  palette, a frequently-used dropdown) should stay fast and mostly static.
  A delightful animation on first use becomes friction by the fiftieth.
- **Ask "why" before adding motion.** If the answer is "it would look
  nice" rather than "it clarifies what changed / where something came from
  / gives feedback that an action registered," it's probably decoration,
  not communication — lean toward leaving it static.

## Quick checklist when animating a component

- [ ] Easing matches the interaction type (enter/exit → `ease-out`,
      already-visible movement → `ease-in-out`, hover → `ease`).
- [ ] Only `transform`/`opacity` are transitioning; no `transition: all`.
- [ ] Duration is under 300ms unless there's a specific reason for longer.
- [ ] Popovers/menus use `transform-origin` at the trigger, not center.
- [ ] This interaction isn't keyboard-triggered or high-frequency — if it
      is, default to no animation or a near-instant one.
