# Avoid inline objects and functions as props

`App` renders three children. Each child is already wrapped in `React.memo`, yet **all three re-render** whenever the parent re-renders. The cause is how the parent passes props.

Find the three culprits and fix them, **without removing `memo` and without changing what the UI shows**.

## The three children
| Child | Prop it receives | Today |
|---|---|---|
| `Badge` | `style={{ color: "teal", fontWeight: 700 }}` | new object every render |
| `Filters` | `options={{ sortBy, dir }}` | new object every render |
| `SaveButton` | `onSave={() => setSaved(saved + 1)}` | new function every render |

## Requirements
1. Each child shows a **render counter** badge.
2. Click **Re-render parent** (changes an unrelated counter): **no** child counter changes.
3. Change **sort by** or **direction**: only `Filters` re-renders (its data really changed).
4. Click **Save**: `Saved: N` increases, and only the parent updates. `SaveButton` itself does not re-render.
5. The three fixes use three different tools: a module constant, `useMemo` and `useCallback`. Say out loud why each one fits.

## Expected behaviour
| Action | Badge | Filters | SaveButton |
|---|---|---|---|
| Load | 1 | 1 | 1 |
| Re-render parent | 1 | 1 | 1 |
| Sort by: name to price | 1 | 2 | 1 |
| Save | 1 | 2 | 1 |

(StrictMode doubles renders in development. Compare **changes**, not absolute numbers.)
