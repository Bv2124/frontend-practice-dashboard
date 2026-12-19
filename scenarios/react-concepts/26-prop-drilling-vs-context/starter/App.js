import { useState } from "react";
import { Layout } from "./components";
import "./styles.css";

const user = { name: "Ada Lovelace" };

export default function App() {
  const [theme, setTheme] = useState("light");
  const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"));

  // TODO 5: wrap the tree in <UserProvider user={user}> and <ThemeProvider>,
  // and move the `theme` state into ThemeProvider (context.js).
  // The card style below should read the theme through useTheme() in an inner component.
  return (
    <main
      className="card"
      style={{ background: theme === "dark" ? "#222" : "#fff", color: theme === "dark" ? "#eee" : "#222" }}
    >
      <h1>Prop drilling vs Context</h1>
      <Layout user={user} theme={theme} toggleTheme={toggleTheme}>
        <p>Page content</p>
      </Layout>
    </main>
  );
}
