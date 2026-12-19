import { memo } from "react";
import { useTheme, useUser } from "./context";

// Layout, Header and Toolbar only receive what they use: nothing, or children.
export function Layout({ children }) {
  return (
    <div>
      <Header />
      <div>{children}</div>
    </div>
  );
}

function Header() {
  return (
    <header className="row">
      <Toolbar />
    </header>
  );
}

function Toolbar() {
  return (
    <>
      <Avatar />
      <ThemeButton />
    </>
  );
}

// STEP 5: consumers read context directly. memo skips renders caused by the PARENT;
// a context change still re-renders it. The user context did not change, so the
// console log below appears only on mount (twice in StrictMode), not on theme toggles.
const Avatar = memo(function Avatar() {
  const user = useUser();
  console.log("1. Avatar rendered");
  return <span className="badge">{user.name}</span>;
});

function ThemeButton() {
  const { theme, toggleTheme } = useTheme();
  return <button onClick={toggleTheme}>Toggle theme ({theme})</button>;
}
