# Prop drilling vs Context

`App` owns a `user` and a `theme`. They are needed by two deep components (`Avatar` and `ThemeButton`), but today they are passed through `Layout`, `Header` and `Toolbar`, which do not care about them.

## Requirements
1. Remove `user` and `theme` / `toggleTheme` props from `Layout`, `Header` and `Toolbar`. They must only receive what they really use.
2. Create `UserContext` and `ThemeContext` (in `context.js`) with Provider components and hooks `useUser()` and `useTheme()`. Hooks throw a clear error when used outside their provider.
3. `Avatar` reads the user, `ThemeButton` reads and toggles the theme, both through the hooks.
4. The whole app background switches between light and dark when the theme toggles.
5. Memoize each provider's value so unrelated re-renders do not update consumers. Keep the two contexts **separate**.

## Expected behaviour
| Action | Result |
|---|---|
| Page loads | Header shows avatar `Ada Lovelace`, theme `light` |
| Click **Toggle theme** | Card turns dark, label says `dark`; avatar is not re-rendered (see the console) |
| Read the code | `Layout`, `Header`, `Toolbar` have no `user` or `theme` props |

> Context is not "global state". It is a way to skip levels for values that many components read and that change rarely.
