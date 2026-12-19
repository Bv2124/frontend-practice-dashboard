/**
 * WHAT:  Two hand-rolled SVG charts: a bar chart (money per month) and a donut chart (share per category).
 * WHY:   Interviewers ask "how would you draw a chart without a library?". The answer is: a scale function,
 *        a few <rect> or <circle> elements, and a viewBox so it resizes. No dependency needed.
 * HOW:
 *   1. SVG has its own coordinate system, set by viewBox. We draw in that system and CSS scales it.
 *   2. Bar chart: scale = (value / max) * chartHeight. Bars grow UP, but SVG y grows DOWN, so y = height - barHeight.
 *   3. Donut: one <circle> per slice with stroke-dasharray. Circumference is 100 (radius 15.9155), so a
 *      slice of 25 percent is just dasharray "25 75". Each slice is rotated by the sum of the slices before it.
 *   4. Accessibility: role="img" + aria-label on the svg, <title> on each mark, and the numbers are always also
 *      shown in text (legend / labels) because colour alone is not enough.
 * EDGE CASES: all zero values (no division by zero), one single slice, long labels.
 */
export const COLORS = ["#2563eb", "#16a34a", "#f59e0b", "#db2777", "#7c3aed", "#0891b2"];

const money = (cents) => (cents / 100).toFixed(2);

// Round the maximum up to a "nice" number (23 -> 25, 480 -> 500) so the top gridline reads well.
function niceMax(value) {
  if (value <= 0) return 1;
  const magnitude = 10 ** Math.floor(Math.log10(value));
  const step = magnitude / 2;
  return Math.ceil(value / step) * step;
}

export function BarChart({ data, label }) {
  const width = 480;
  const height = 220;
  const pad = { top: 16, right: 12, bottom: 28, left: 52 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const max = niceMax(Math.max(0, ...data.map((d) => d.value))); // STEP 2: the largest value sets the scale
  const slot = plotW / data.length;
  const barW = slot * 0.6;
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => f * max);

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label} className="chart">
      {/* gridlines and y axis labels */}
      {ticks.map((t) => {
        const y = pad.top + plotH - (t / max) * plotH;
        return (
          <g key={t}>
            <line x1={pad.left} x2={width - pad.right} y1={y} y2={y} stroke="#e5e7eb" />
            <text x={pad.left - 6} y={y + 4} textAnchor="end" fontSize="11" fill="#667">
              {Math.round(t / 100)}
            </text>
          </g>
        );
      })}
      {/* bars */}
      {data.map((d, i) => {
        const h = (d.value / max) * plotH;
        const x = pad.left + i * slot + (slot - barW) / 2;
        return (
          <g key={d.label}>
            <rect x={x} y={pad.top + plotH - h} width={barW} height={h} rx="4" fill={d.highlight ? "#2563eb" : "#93c5fd"}>
              <title>{`${d.label}: ${money(d.value)}`}</title>
            </rect>
            <text x={x + barW / 2} y={height - 8} textAnchor="middle" fontSize="11" fill="#445">
              {d.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function DonutChart({ data, label }) {
  const total = data.reduce((sum, d) => sum + d.value, 0);
  let used = 0; // percent already drawn, so the next slice starts where the last one ended

  return (
    <div className="donut-wrap">
      <svg viewBox="0 0 42 42" role="img" aria-label={label} className="donut">
        <circle cx="21" cy="21" r="15.9155" fill="none" stroke="#e5e7eb" strokeWidth="6" />
        {total > 0 &&
          data.map((d, i) => {
            const percent = (d.value / total) * 100;
            // STEP 3: dasharray "percent rest"; dashoffset moves the start. 25 = start at the top (12 o'clock).
            const slice = (
              <circle
                key={d.label}
                cx="21"
                cy="21"
                r="15.9155"
                fill="none"
                stroke={COLORS[i % COLORS.length]}
                strokeWidth="6"
                strokeDasharray={`${percent} ${100 - percent}`}
                strokeDashoffset={25 - used}
              >
                <title>{`${d.label}: ${money(d.value)} (${percent.toFixed(1)}%)`}</title>
              </circle>
            );
            used += percent;
            return slice;
          })}
        <text x="21" y="22.5" textAnchor="middle" fontSize="4.5" fill="#111">
          {money(total)}
        </text>
      </svg>
      {/* STEP 4: the legend repeats the data as text */}
      <ul className="legend">
        {data.map((d, i) => (
          <li key={d.label}>
            <span className="swatch" style={{ background: COLORS[i % COLORS.length] }} />
            {d.label} <strong>{money(d.value)}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}
