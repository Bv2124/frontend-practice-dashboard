/**
 * WHAT:  A reusable star rating with hover preview, click to rate and click again to clear.
 * WHY:   A small component that shows if you can split state correctly (saved value is the
 *        parent's, hover is local), derive values, and build an accessible widget.
 * HOW:
 *   1. Controlled props: `value` and `onChange`. The parent keeps the saved rating.
 *   2. Local state `hovered` holds the temporary preview (0 = not hovering).
 *   3. `shown = hovered || value` decides how many stars are filled.
 *   4. Real buttons + aria-labels + focus mirroring give keyboard and screen reader support.
 * EDGE CASES: readOnly mode, clicking the saved value again, mouse leaving, keyboard focus.
 */
import { useState } from "react";
import "./styles.css";

function StarRating({ value, onChange, max = 5, readOnly = false }) {
  // STEP 1: local state only for what the parent does not care about.
  // Analogy: trying on a jacket. The mirror shows a preview, the rack keeps the real one.
  const [hovered, setHovered] = useState(0);

  // STEP 2: derived value. COMMON MISTAKE: storing `shown` in state. It is computed.
  const shown = hovered || value;

  // STEP 3: click logic. Clicking the saved rating again clears it.
  function handleClick(n) {
    if (readOnly) return;
    onChange(n === value ? 0 : n);
  }

  // Star numbers are 1 based: [1, 2, 3, 4, 5].
  // COMMON MISTAKE: mixing the 0 based map index with the 1 based star number.
  const stars = Array.from({ length: max }, (_, index) => index + 1);

  return (
    <div>
      {/* STEP 4: the mouse-leave handler lives on the CONTAINER. On each star it would reset
          the preview every time the mouse moves between two stars (flicker). */}
      <div className="stars" onMouseLeave={() => setHovered(0)}>
        {stars.map((n) => (
          <button
            key={n}
            type="button"
            className={n <= shown ? "star filled" : "star"}
            aria-label={`${n} ${n === 1 ? "star" : "stars"}`}
            disabled={readOnly}
            onClick={() => handleClick(n)}
            onMouseEnter={() => setHovered(n)}
            // INTERVIEW TIP: mirror hover for keyboard users with focus / blur.
            onFocus={() => setHovered(n)}
            onBlur={() => setHovered(0)}
          >
            ★
          </button>
        ))}
      </div>
      {/* STEP 5: a polite live region announces the saved value to screen readers. */}
      <p className="muted" aria-live="polite">
        Rating: {value} out of {max}
      </p>
    </div>
  );
}

export default function App() {
  // The parent owns the saved rating (a "controlled" component).
  const [rating, setRating] = useState(0);

  return (
    <main className="card">
      <h1>Rate this product</h1>

      <section className="block">
        <h2>Your rating</h2>
        <StarRating value={rating} onChange={setRating} />
      </section>

      <section className="block">
        <h2>Average rating (read only)</h2>
        <StarRating value={4} readOnly />
      </section>
    </main>
  );
}
