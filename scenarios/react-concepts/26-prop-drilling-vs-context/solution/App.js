import { Layout } from "./components";
import { ThemeProvider, UserProvider, useTheme } from "./context";
import "./styles.css";

// Defined outside the component, so its identity is stable between renders.
const user = { name: "Ada Lovelace" };

// This inner component reads the theme to colour the card.
function Card() {
  const { theme } = useTheme();
  return (
    <main
      className="card"
      style={{ background: theme === "dark" ? "#222" : "#fff", color: theme === "dark" ? "#eee" : "#222" }}
    >
      <h1>Prop drilling vs Context</h1>
      <Layout>
        <p>Page content</p>
      </Layout>
    </main>
  );
}

export default function App() {
  // STEP 6: providers wrap the tree once. Order does not matter here because the
  // two contexts are independent.
  return (
    <UserProvider user={user}>
      <ThemeProvider>
        <Card />
      </ThemeProvider>
    </UserProvider>
  );
}
