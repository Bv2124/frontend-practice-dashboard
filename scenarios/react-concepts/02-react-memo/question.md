# React.memo

`App` has a counter. Every click re-renders `App`. Below the counter are four children that never use the counter. Each shows its own render count.

## Your task
1. Predict, then click **Increment** 3 times and read the badges.
2. `MemoChild` should skip renders when its props do not change. Wrap it with `memo`.
3. Do the same for `Badge`. Then notice the badge that is given an **inline object** prop still re-renders. Find out why and fix it in two different ways (a module level constant, and `useMemo`).

## What you should observe (solution), after 3 clicks
| Child | Props | Badge |
|---|---|---|
| `PlainChild` | `name="Ada"` | `4` (no memo, renders every time) |
| `MemoChild` | `name="Ada"` | `1` (skipped) |
| `Badge` inline object | `style={{ color: "teal" }}` | `4` (memo is broken by a new object each render) |
| `Badge` constant object | `style={TEAL}` | `1` |
| `Badge` with `useMemo` object | `style={memoStyle}` | `1` |

The demo runs without StrictMode so the counts are exact.
