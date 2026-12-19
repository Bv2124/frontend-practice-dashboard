import "./styles.css";
import { useWindowSize } from "./useWindowSize";

// Reuse 1: a live readout of the window size.
function SizeReadout() {
  const { width, height } = useWindowSize();
  return (
    <section className="card">
      <h2>Window size (reuse 1)</h2>
      <p className="big">{width} x {height}</p>
      <p className="muted">Resize the preview pane or the browser window.</p>
    </section>
  );
}

// Reuse 2: a layout label that depends on the width.
function LayoutLabel() {
  const { width } = useWindowSize();
  let layout = "desktop";
  if (width < 600) layout = "mobile";
  else if (width < 1024) layout = "tablet";

  return (
    <section className="card">
      <h2>Responsive layout (reuse 2)</h2>
      <span className="badge">Layout: {layout}</span>
      <p className="muted">mobile under 600, tablet under 1024, desktop above.</p>
    </section>
  );
}

export default function App() {
  return (
    <main>
      <h1>useWindowSize demo</h1>
      <SizeReadout />
      <LayoutLabel />
    </main>
  );
}
