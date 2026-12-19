import { useState } from "react";
import "./styles.css";

// TODO: remove these two static imports. They put Reports and Settings in the main
// bundle, so the browser downloads them even if the user never opens those tabs.
// Hint: use lazy(() => import("./Reports")) at MODULE level instead.
import Reports from "./Reports";
import { Settings } from "./Settings";

// Demo only: pretend the network takes 600 ms.
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// TODO: write loadReports and loadSettings loader functions that return the import() promise.
// Hint: Settings is a NAMED export, lazy needs { default: module.Settings }.
const loadReports = () => delay(600);
const loadSettings = () => delay(600);

function Home() {
  return (
    <section>
      <h2>Home</h2>
      <p>Welcome back. This tab is part of the main bundle, so it is instant.</p>
    </section>
  );
}

const TABS = [
  { id: "home", label: "Home", Page: Home },
  { id: "reports", label: "Reports", Page: Reports, preload: loadReports },
  { id: "settings", label: "Settings", Page: Settings, preload: loadSettings },
];

export default function App() {
  const [active, setActive] = useState("home");
  const current = TABS.find((tab) => tab.id === active);
  const Page = current.Page;

  return (
    <main className="card">
      <h1>Code splitting</h1>

      <nav className="tabs">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            className={tab.id === active ? "active" : ""}
            onClick={() => setActive(tab.id)}
            // TODO: preload the chunk on hover and focus (onMouseEnter, onFocus).
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {/* TODO: wrap the page in <Suspense fallback={...}> once the pages are lazy. */}
      <Page />
    </main>
  );
}
