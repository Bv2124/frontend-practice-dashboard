// TODO: make this component real.
// 1. Clamp `value` to 0..100, round it, and treat NaN as 0.
// 2. Fill width = `${pct}%` (a CSS transition on .progress-fill already animates it).
// 3. Add role="progressbar", aria-valuemin={0}, aria-valuemax={100}, aria-valuenow={pct}
//    and aria-label={label} on the track element.
export default function ProgressBar({ value, label }) {
  const pct = 0;

  return (
    <div className="progress">
      <div className="progress-label">
        <span>{label}</span>
        <span>{pct}%</span>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: "0%" }} />
      </div>
    </div>
  );
}
