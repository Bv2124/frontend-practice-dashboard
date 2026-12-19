// A labelled input with optional hint and error text.
// TODO 1: replace the hard coded id with useId() (import it from react).
// TODO 2: derive `${id}-hint` and `${id}-error` and connect them with aria-describedby.
export default function TextField({ label, hint, error }) {
  const id = "field"; // BUG: every instance gets the same id

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input id={id} type="text" />
      {hint && <span className="muted">{hint}</span>}
      {/* TODO 3: when `error` exists set aria-invalid on the input and give this element its id */}
      {error && <span className="error">{error}</span>}
    </div>
  );
}
