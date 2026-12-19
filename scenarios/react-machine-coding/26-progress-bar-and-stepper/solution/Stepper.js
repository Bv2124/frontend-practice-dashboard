/**
 * WHAT:  A horizontal stepper that shows complete, active and upcoming steps.
 * WHY:   Shows deriving UI state from props and making only valid steps interactive.
 * HOW:
 *   1. Compare each step index with `current` to get its state.
 *   2. The state becomes a CSS class (colours) and ARIA (aria-current).
 *   3. Only completed steps are clickable; upcoming steps are disabled.
 * EDGE CASES: current at the first or last step, empty steps array.
 */
export default function Stepper({ steps, current, onStepClick }) {
  return (
    <ol className="stepper">
      {steps.map((label, index) => {
        // STEP 1: one derived string instead of three booleans.
        const state = index < current ? "complete" : index === current ? "active" : "upcoming";

        return (
          // The label is unique and stable, so it is a better key than the index.
          <li key={label} className={`step ${state}`} aria-current={state === "active" ? "step" : undefined}>
            <button
              type="button"
              className="step-dot"
              // STEP 2: do not let people skip ahead (they would skip validation).
              disabled={state === "upcoming"}
              onClick={() => onStepClick(index)}
              aria-label={`${label}, ${state}`}
            >
              {state === "complete" ? "✓" : index + 1}
            </button>
            <span className="step-label" aria-hidden="true">{label}</span>
          </li>
        );
      })}
    </ol>
  );
}
