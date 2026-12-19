# useContext: share a value without props

Finish `Theme.jsx`. It contains a context, a Provider and two consumers in ONE file. The tests in `Theme.test.jsx` render the Provider wrapped tree (given).

```jsx
<ThemeProvider initial="dark">
  <ThemeLabel />    {/* shows "Theme: dark" */}
  <ThemeButton />   {/* "Switch theme" flips light <-> dark */}
</ThemeProvider>
```

| Piece | Requirement |
|---|---|
| `ThemeContext` | made with `createContext`, default value `{ theme: "light", toggle: () => {} }` |
| `ThemeProvider({ initial = "light", children })` | holds the theme in state and provides `{ theme, toggle }` |
| `ThemeLabel` | shows `Theme: <theme>`, reads it with `useContext` (takes NO props) |
| `ThemeButton` | a button `Switch theme` that calls `toggle` from the context |
| outside any Provider | `ThemeLabel` falls back to the default, `Theme: light` |

## Syntax you need

Create, provide, consume:

```jsx
const LangContext = createContext("en");                 // 1. create (with a default)

function LangProvider({ children }) {                    // 2. provide
  const [lang, setLang] = useState("en");
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

function Greeting() {                                    // 3. consume anywhere below
  const { lang } = useContext(LangContext);
  return <p>{lang}</p>;
}
```

`value` can be any JavaScript value, usually an object with the data and the functions to change it.

## How it is checked

- with no Provider the default value is used (`Theme: light`)
- the Provider's `initial` prop sets the starting theme
- a button deep in the tree switches the theme with no props passed
- two consumers stay in sync
- `ThemeLabel` and `ThemeButton` declare no parameters (they read context, not props)
