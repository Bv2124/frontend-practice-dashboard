/**
 * WHAT:  An accessible, auto-playing image carousel (gradient "images").
 * WHY:   Tests index state with wrap-around, effects with cleanup, hover/pause logic
 *        and accessibility for moving content.
 * HOW:
 *   1. `index` is the only real state (plus `playing` and `hovered` flags).
 *   2. All slides sit in a flex track shifted with translateX; CSS animates it.
 *   3. Autoplay = setTimeout in an effect that depends on [index, playing, hovered].
 *   4. Dots, arrows and keyboard all just call setIndex.
 * EDGE CASES: wrap at both ends, manual click right before the timer, hover pause,
 *             unmount (cleanup), StrictMode double effect.
 */
import { useEffect, useState } from "react";
import "./styles.css";

// "Images" are gradients, so the app works offline with no image files.
const SLIDES = [
  { id: 1, title: "Sunrise", from: "#ffb347", to: "#ff6b6b" },
  { id: 2, title: "Ocean", from: "#4facfe", to: "#00c6a7" },
  { id: 3, title: "Forest", from: "#5ee27a", to: "#1b6b3a" },
  { id: 4, title: "Dusk", from: "#a18cd1", to: "#fbc2eb" },
  { id: 5, title: "Night", from: "#2c3e8f", to: "#0b1030" },
];
const DELAY = 3000;

export default function App() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const count = SLIDES.length;

  // STEP 1: wrap-around with modulo.
  // COMMON MISTAKE: (0 - 1) % 5 is -1 in JavaScript. Add `count` first.
  // Functional updates mean these are safe to call from a timer (no stale index).
  function next() {
    setIndex((i) => (i + 1) % count);
  }
  function prev() {
    setIndex((i) => (i - 1 + count) % count);
  }

  // STEP 2: autoplay. A film operator who winds the strip every 3 seconds.
  // INTERVIEW TIP: setTimeout + dependency on `index` means any index change
  // (button, dot, key or the timer itself) cancels the old timer and starts a fresh one.
  useEffect(() => {
    if (!playing || hovered) return undefined;
    const id = setTimeout(next, DELAY);
    return () => clearTimeout(id); // COMMON MISTAKE: no cleanup = several timers at once
    // `next` only uses the setter, so it is safe to leave out of the dependencies.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, playing, hovered]);

  // STEP 3: keyboard support for the focused carousel.
  function handleKeyDown(event) {
    if (event.key === "ArrowRight") next();
    if (event.key === "ArrowLeft") prev();
  }

  return (
    <main className="card">
      <div
        className="carousel"
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured scenes"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div className="viewport">
          {/* STEP 4: shift the whole track. translateX(-100%) = one slide to the left. */}
          <div className="track" style={{ transform: `translateX(-${index * 100}%)` }}>
            {SLIDES.map((slide, i) => (
              <div
                key={slide.id}
                className="slide"
                role="group"
                aria-roledescription="slide"
                // Off-screen slides are hidden from screen readers.
                aria-hidden={i !== index}
                style={{ background: `linear-gradient(135deg, ${slide.from}, ${slide.to})` }}
              >
                <span>Slide {i + 1} of {count}: {slide.title}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="row controls">
          <button type="button" onClick={prev}>Previous</button>
          {/* Moving content needs a pause control (WCAG 2.2.2). */}
          <button type="button" onClick={() => setPlaying((p) => !p)}>
            {playing ? "Pause" : "Play"}
          </button>
          <button type="button" onClick={next}>Next</button>
        </div>

        <div className="dots">
          {SLIDES.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              className={i === index ? "dot active" : "dot"}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === index ? "true" : undefined}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
