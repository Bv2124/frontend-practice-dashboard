# Progress bar and stepper

Build two reusable components and wire them in `App.js`.

## 1. `ProgressBar` (`ProgressBar.js`)
Props: `value` (number) and `label` (string).
- A track with a coloured fill whose width is `value` percent, plus the text `42%` beside the label.
- `value` is clamped to 0 to 100 and rounded. `NaN` counts as 0.
- Accessible: `role="progressbar"`, `aria-valuemin/max/now`, and the label as its accessible name.

## 2. `Stepper` (`Stepper.js`)
Props: `steps` (array of labels), `current` (index) and `onStepClick(index)`.
- Each step shows a circle with its number (completed steps show `✓`) and a label, joined by a line.
- States: **complete** (before current, green, clickable), **active** (current, blue, `aria-current="step"`), **upcoming** (after current, grey, disabled).

## 3. App
- Steps: `Cart`, `Address`, `Payment`, `Review`. **Back** and **Next** buttons move `current` (disabled at the ends). Clicking a completed step jumps back to it.
- A `ProgressBar` labelled `Checkout progress` shows `current / (steps - 1)` as a percentage (0, 33, 67, 100).
- A second `ProgressBar` labelled `Upload` with a **Start upload** button: it increases by 5 every 200 ms until 100, then shows `Upload complete`. The button is disabled while uploading and **Reset upload** sets it back to 0. The timer must be cleaned up.

## Acceptance checklist
- [ ] First render: step 1 active, checkout progress `0%`, Back disabled.
- [ ] **Next** moves to `Address`: step 1 shows `✓`, progress `33%`.
- [ ] Clicking the completed `Cart` step jumps back to it; upcoming steps cannot be clicked.
- [ ] On the last step Next is disabled and progress is `100%`.
- [ ] **Start upload** fills the bar in about 4 seconds, then shows `Upload complete`.
- [ ] **Reset upload** returns it to `0%`; leaving the page mid-upload leaves no running timer.
- [ ] The bars expose `role="progressbar"` with correct `aria-valuenow` values.
