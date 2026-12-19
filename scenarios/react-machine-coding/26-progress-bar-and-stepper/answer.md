# Progress bar and stepper

**Both are small presentational components: they receive plain props and render the right markup, while the parent owns the state.** The visual state of each step and the bar width are derived from numbers, never stored.

## Analogy
Think of a **train line map**. Stations before the train are ticked, the current station is highlighted, the rest are greyed out. The map itself does not move the train; the driver (the parent) tells it where we are. The bar along the route is just "how far along the line".

## Key points
- Lift state up: `current` and `upload` live in `App`; the components are controlled by props.
- `ProgressBar`: clamp (`Math.min(100, Math.max(0, v))`), guard `NaN`, round, set width with inline style and animate with a CSS `transition`.
- ARIA: `role="progressbar"`, `aria-valuemin`, `aria-valuemax`, `aria-valuenow`, and an accessible name (`aria-label`). The native `<progress>` is an alternative.
- `Stepper`: compute `state` from `index` vs `current` (complete, active, upcoming). Style with a class per state.
- Only completed steps are interactive; upcoming are `disabled`. The active step has `aria-current="step"`.
- Percentage for the stepper is derived: `current / (steps.length - 1) * 100`. Watch the division when there is only one step.
- Simulated upload: `useEffect` with `setInterval`, a functional update (`v => Math.min(100, v + 5)`), and a cleanup. Derive `uploading = running && upload < 100` so the timer stops itself at 100 without extra state.
- `key` for the steps is the unique label (or id), not the index, if steps can change.

## What to say in the interview
"I keep the state in App and make ProgressBar and Stepper dumb components. The bar clamps and rounds its value and exposes the progressbar role with aria-value attributes. For the stepper I derive complete, active and upcoming from the index, make only completed steps clickable, and mark the active one with aria-current. The upload simulation is an interval in an effect with a cleanup, using a functional update so it never reads a stale value."

## Common mistakes
- Values above 100 or below 0 overflowing the track.
- Storing the percentage in state when it can be computed from `current`.
- `setUpload(upload + 5)` inside the interval (stale closure, stuck at 5).
- No `clearInterval`, so a second click doubles the speed.
- Making upcoming steps clickable and letting users skip validation.
- Missing ARIA, so screen readers see an empty div.

## Common follow-up questions
- How do you build an indeterminate bar?
- How would you add an error state to a step?
- Why prefer `transform: scaleX` for smooth animation?
