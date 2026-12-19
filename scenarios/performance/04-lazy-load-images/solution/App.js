/**
 * WHAT:  A photo gallery whose images are only requested when they are about to
 *        scroll into view, built with an IntersectionObserver.
 * WHY:   Image weight is the biggest part of most pages. Interviewers ask how you
 *        defer it without causing layout shift or hurting LCP.
 * HOW:
 *   1. LazyImage wraps the <img> in a frame with a fixed aspect-ratio.
 *   2. An IntersectionObserver watches the frame (rootMargin 200px).
 *   3. On the first intersection: set visible = true, then disconnect.
 *   4. Only when visible do we render the real `src`.
 *   5. onLoad adds a class that fades the image in.
 * EDGE CASES: no IntersectionObserver support, unmounting before it fires,
 *             the same image rendered twice, errors while loading.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import { PHOTOS } from "./data";
import "./styles.css";

function LazyImage({ src, alt, width, height, onRequest }) {
  const frameRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // STEP 1: observe the FRAME (it always exists), not the <img> (which has no src yet).
  useEffect(() => {
    const frame = frameRef.current;

    // Fallback: very old browsers or test environments. Load immediately.
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    // STEP 2: rootMargin 200px means "treat the viewport as 200px bigger".
    // Analogy: the delivery person starts walking before you reach the door.
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
          // STEP 3: we only need the first hit. Stop watching right away.
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    observer.observe(frame);

    // COMMON MISTAKE: forgetting this cleanup leaks one observer per image.
    return () => observer.disconnect();
  }, []);

  // Tell the parent when this image started loading (only for the counter).
  useEffect(() => {
    if (visible) onRequest?.();
  }, [visible, onRequest]);

  return (
    // INTERVIEW TIP: the aspect-ratio reserves the space BEFORE the image arrives,
    // so the page does not jump. A jump is layout shift (CLS).
    <div ref={frameRef} className="frame" style={{ aspectRatio: `${width} / ${height}` }}>
      {!loaded && <div className="ph">loading...</div>}
      {/* STEP 4: no src until visible. No src means the browser downloads nothing. */}
      {visible && (
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          className={loaded ? "loaded" : ""}
          onLoad={() => setLoaded(true)}
          decoding="async"
        />
      )}
    </div>
  );
}

export default function App() {
  const [requested, setRequested] = useState(0);

  // A stable callback (useCallback + functional update), so LazyImage's effect
  // does not re-run on every parent render and we never read a stale count.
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
