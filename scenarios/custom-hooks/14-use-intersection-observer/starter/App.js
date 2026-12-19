import { useCallback, useEffect, useState } from "react";
import useIntersectionObserver from "./useIntersectionObserver";
import "./styles.css";

// REUSE 1: fade a card in the first time it scrolls into view.
function RevealCard({ title }) {
  const { ref, isIntersecting } = useIntersectionObserver({
    threshold: 0.3,
    freezeOnceVisible: true,
  });
  return (
    <article ref={ref} className={`card reveal ${isIntersecting ? "visible" : ""}`}>
      <h2>{title}</h2>
      <p className="muted">I appear the first time at least 30% of me is on screen.</p>
    </article>
  );
}

// REUSE 2: an invisible sentinel at the end of the list. When it scrolls into
// view, the parent loads more items (infinite scroll).
function Sentinel({ onVisible, disabled }) {
  const { ref, isIntersecting } = useIntersectionObserver({ rootMargin: "100px" });

  useEffect(() => {
    if (isIntersecting && !disabled) {
      onVisible();
    }
  }, [isIntersecting, disabled, onVisible]);

  return <div ref={ref} className="muted">{disabled ? "No more items" : "Loading more..."}</div>;
}

const PAGE = 4;
const MAX = 20;

export default function App() {
  const [count, setCount] = useState(PAGE);

  // useCallback keeps the identity stable, so the Sentinel effect does not
  // re-run (and load again) on every render while it is still visible.
  const loadMore = useCallback(() => {
    setCount((c) => Math.min(c + PAGE, MAX));
  }, []);

  return (
    <main className="app">
      <section className="card">
        <h2>Scroll down</h2>
        <p className="muted">
          Showing {count} of {MAX} cards. They fade in as they enter view, and more load near the bottom.
        </p>
        <button onClick={loadMore} disabled={count >= MAX}>Load more manually</button>
      </section>
      {Array.from({ length: count }, (_, i) => (
        <RevealCard key={i} title={`Card ${i + 1}`} />
      ))}
      <Sentinel onVisible={loadMore} disabled={count >= MAX} />
    </main>
  );
}
