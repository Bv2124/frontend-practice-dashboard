/**
 * WHAT:  A reusable, accessible progress bar.
 * WHY:   A tiny component that still tests clamping, derived values and ARIA.
 * HOW:
 *   1. Clamp and round the incoming value to 0..100 (NaN becomes 0).
 *   2. The fill width is the percentage; CSS animates the change.
 *   3. role="progressbar" + aria-value* tell screen readers the progress.
 * EDGE CASES: negative, above 100, NaN, decimals.
 */
export default function ProgressBar({ value, label }) {
  // STEP 1: sanitise. Number.isFinite is false for NaN and Infinity.
  // COMMON MISTAKE: trusting the prop, then a value of 140 overflows the track.
  const pct = Number.isFinite(value) ? Math.round(Math.min(100, Math.max(0, value))) : 0;

  return (
    <div className="progress">
      <div className="progress-label">
        <span>{label}</span>
        <span>{pct}%</span>
      </div>
      {/* STEP 2: the ARIA attributes go on the element that represents the bar. */}
      <div
        className="progress-track"
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
      >
        {/* INTERVIEW TIP: width + CSS transition is enough; no JS animation needed. */}
        <div className="progress-fill" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
