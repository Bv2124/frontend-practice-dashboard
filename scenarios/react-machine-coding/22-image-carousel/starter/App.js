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

  // TODO: next / prev with wrap-around using modulo. Hint: prev is (i - 1 + count) % count
  function next() {}
  function prev() {}

  // TODO: autoplay. When playing and not hovered, setTimeout(next, DELAY).
  // Return a cleanup that calls clearTimeout. Depend on [index, playing, hovered].
  useEffect(() => {}, [index, playing, hovered]);

  // TODO: ArrowRight -> next, ArrowLeft -> prev
  function handleKeyDown(event) {}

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
          {/* TODO: translate the track by the current index: translateX(-${index * 100}%) */}
          <div className="track">
            {SLIDES.map((slide, i) => (
              <div
                key={slide.id}
                className="slide"
                style={{ background: `linear-gradient(135deg, ${slide.from}, ${slide.to})` }}
              >
                <span>Slide {i + 1} of {count}: {slide.title}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="row controls">
          <button type="button" onClick={prev}>Previous</button>
          {/* TODO: toggle `playing` and show "Pause" or "Play" */}
          <button type="button">Pause</button>
          <button type="button" onClick={next}>Next</button>
        </div>

        {/* TODO: one dot button per slide: onClick jumps, aria-label "Go to slide N",
            aria-current on the active one, className "dot active" for the current slide */}
        <div className="dots"></div>
      </div>
    </main>
  );
}
