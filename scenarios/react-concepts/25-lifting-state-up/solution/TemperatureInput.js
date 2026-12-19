const NAMES = { c: "Celsius", f: "Fahrenheit" };

// STEP 1: a CONTROLLED component. No state of its own: the parent owns the data.
// Analogy: a wall clock wired to the master clock. It only displays and reports.
export default function TemperatureInput({ scale, value, onChange }) {
  return (
    <label className="field">
      {NAMES[scale]}
      {/* The input reports the new text upward; it never stores it. */}
      <input value={value} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}
