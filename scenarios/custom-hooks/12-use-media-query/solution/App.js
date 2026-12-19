import useMediaQuery from "./useMediaQuery";
import "./styles.css";

// REUSE 1: swap the whole navigation on small screens.
function Nav() {
  const isMobile = useMediaQuery("(max-width: 600px)");
  return (
    <nav className="card">
      <h2>Navigation</h2>
      {isMobile ? (
        <button aria-label="Open menu">Menu (mobile layout)</button>
      ) : (
        <div className="row">
          <button>Home</button>
          <button>Products</button>
          <button>About</button>
          <span className="muted">(desktop layout)</span>
        </div>
      )}
    </nav>
  );
}

// REUSE 2: a badge that shows which breakpoint is active.
function BreakpointBadge() {
  const isSmall = useMediaQuery("(max-width: 600px)");
  const isMedium = useMediaQuery("(min-width: 601px) and (max-width: 900px)");
  const label = isSmall ? "small" : isMedium ? "medium" : "large";
  return (
    <section className="card">
      <h2>Breakpoint</h2>
      <p className="big">{label}</p>
      <p className="muted">Resize the preview to change it.</p>
    </section>
  );
}

// REUSE 3: user preferences. The query string can be anything the browser supports.
function Preferences() {
  const dark = useMediaQuery("(prefers-color-scheme: dark)");
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const touch = useMediaQuery("(pointer: coarse)");
  return (
    <section className="card">
      <h2>Preferences</h2>
      <p>Dark mode: <strong>{String(dark)}</strong></p>
      <p>Reduced motion: <strong>{String(reducedMotion)}</strong></p>
      <p>Touch screen: <strong>{String(touch)}</strong></p>
    </section>
  );
}

export default function App() {
  return (
    <main className="app">
      <Nav />
      <BreakpointBadge />
      <Preferences />
    </main>
  );
}
