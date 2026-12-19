// TODO: derive each step's state from its index:
//   index < current  -> "complete" (show a check mark, clickable)
//   index === current -> "active" (aria-current="step")
//   index > current  -> "upcoming" (button disabled)
// Add the state as a CSS class: className={`step ${state}`}.
export default function Stepper({ steps, current, onStepClick }) {
  return (
    <ol className="stepper">
      {steps.map((label, index) => (
        <li key={label} className="step">
          {/* TODO: onClick should call onStepClick(index) for completed steps only */}
          <button type="button" className="step-dot">
            {index + 1}
          </button>
          <span className="step-label">{label}</span>
        </li>
      ))}
    </ol>
  );
}
