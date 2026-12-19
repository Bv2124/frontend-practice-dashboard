import { ThemeProvider, useTheme } from "./ThemeContext";
import "./styles.css";

// This button sits deep in the tree. It reads the theme from context, with no props.
function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const next = theme === "light" ? "dark" : "light";

  return (
    <button type="button" onClick={toggleTheme}>
      Switch to {next} theme
    </button>
  );
}

function Header() {
  return (
    <header className="header">
      <h1>My app</h1>
      <ThemeToggle />
    </header>
  );
}

// Another consumer, to prove the value is shared.
function Status() {
  const { theme } = useTheme();
  return <p className="muted">Current theme: {theme}</p>;
}

export default function App() {
  return (
    <ThemeProvider>
      <div className="page">
        <Header />
        <section className="panel">
          <h2>Hello</h2>
          <p>This panel uses CSS variables, so it changes colour with the theme.</p>
          <Status />
        </section>
        <section className="panel">
          <p className="muted">Toggle the theme, then refresh the preview. It should be remembered.</p>
        </section>
      </div>
    </ThemeProvider>
  );
}
