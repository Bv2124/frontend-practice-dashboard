import { useState } from "react";
import "./styles.css";

// A reusable, controlled star rating.
// The parent owns the saved `value`. The component owns only the hover preview.
function StarRating({ value, onChange, max = 5, readOnly = false }) {
  // TODO: add a `hovered` state (0 means "not hovering").

  // TODO: derive how many stars to show as filled: the hovered number if hovering,
  // otherwise the saved value.
  const shown = value;

  // TODO: handleClick(n): clicking the saved rating again clears it (onChange(0)),
  // otherwise call onChange(n).
  function handleClick(n) {}

  const stars = Array.from({ length: max }, (_, index) => index + 1);

  return (
    <div>
      {/* TODO: clear the hover preview when the mouse leaves this container. */}
      <div className="stars">
        {stars.map((n) => (
          // TODO: onMouseEnter sets the hover preview, onFocus / onBlur do the same for the
          // keyboard. Add disabled={readOnly}.
          <button
            key={n}
            type="button"
            className={n <= shown ? "star filled" : "star"}
            aria-label={`${n} ${n === 1 ? "star" : "stars"}`}
            onClick={() => handleClick(n)}
          >
            ★
          </button>
        ))}
      </div>
      <p className="muted" aria-live="polite">
        Rating: {value} out of {max}
      </p>
    </div>
  );
}

export default function App() {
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
