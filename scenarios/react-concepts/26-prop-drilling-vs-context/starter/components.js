// Starter: everything is DRILLED through props.
// TODO 4: remove `user`, `theme` and `toggleTheme` from Layout, Header and Toolbar.
//         Avatar and ThemeButton should get their data from useUser() / useTheme().

export function Layout({ user, theme, toggleTheme, children }) {
  return (
    <div>
      <Header user={user} theme={theme} toggleTheme={toggleTheme} />
      <div>{children}</div>
    </div>
  );
}

function Header({ user, theme, toggleTheme }) {
  return (
    <header className="row">
      <Toolbar user={user} theme={theme} toggleTheme={toggleTheme} />
    </header>
  );
}

function Toolbar({ user, theme, toggleTheme }) {
  return (
    <>
      <Avatar user={user} />
      <ThemeButton theme={theme} toggleTheme={toggleTheme} />
    </>
  );
}

function Avatar({ user }) {
  console.log("1. Avatar rendered");
  return <span className="badge">{user.name}</span>;
}

function ThemeButton({ theme, toggleTheme }) {
  return <button onClick={toggleTheme}>Toggle theme ({theme})</button>;
}
