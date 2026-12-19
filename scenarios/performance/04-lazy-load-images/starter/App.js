import { useCallback, useEffect, useRef, useState } from "react";
import { PHOTOS } from "./data";
import "./styles.css";

function LazyImage({ src, alt, width, height, onRequest }) {
  const frameRef = useRef(null);
  const [visible, setVisible] = useState(true); // TODO: start as false, become true when near the viewport
  const [loaded, setLoaded] = useState(false);

  // TODO: create an IntersectionObserver for frameRef.current with { rootMargin: "200px" }.
  // When entries[0].isIntersecting: setVisible(true) and observer.disconnect().
  // Return a cleanup function that disconnects the observer.
  // Hint: if IntersectionObserver is undefined, just setVisible(true).
  useEffect(() => {}, []);

  useEffect(() => {
    if (visible) onRequest?.();
  }, [visible, onRequest]);

  return (
    <div ref={frameRef} className="frame" style={{ aspectRatio: `${width} / ${height}` }}>
      {!loaded && <div className="ph">loading...</div>}
      {/* TODO: render the <img> only when `visible` is true (no src means no download). */}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={loaded ? "loaded" : ""}
        onLoad={() => setLoaded(true)}
      />
    </div>
  );
}

export default function App() {
  const [requested, setRequested] = useState(0);
  const onRequest = useCallback(() => {
    setRequested((count) => count + 1);
  }, []);

  return (
    <main className="card wide">
      <h1>Lazy gallery</h1>
      <p className="muted">
        Images requested: <strong>{requested}</strong> of {PHOTOS.length}. Scroll the grid.
      </p>

      <div className="grid">
        {PHOTOS.map((photo) => (
          <LazyImage
            key={photo.id}
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            onRequest={onRequest}
          />
        ))}
      </div>
    </main>
  );
}
