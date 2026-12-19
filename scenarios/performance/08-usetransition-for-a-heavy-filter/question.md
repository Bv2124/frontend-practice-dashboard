# useTransition for a heavy filter

A search box filters 400 cities. Each result row is expensive to render (about 0.4 ms each), so the whole list costs roughly 150 ms. The result: **typing feels laggy**. Each keystroke blocks the page until the list has finished rendering.

Keep the input instantly responsive by marking the list update as a **transition** (low priority, interruptible).

## Requirements
1. The input must update **immediately** on every keystroke, even while the list is still working.
2. The list filtering is a **non-urgent** update: use `useTransition` and `startTransition`.
3. While the list is catching up (`isPending`), show a status text `Updating list...` and dim the old results. No spinner flash on the very first render.
4. The slow list is a separate component and must **not** re-render when only the input text changes. Use `React.memo` on it.
5. The list shows `Showing N of 400 cities`.
6. Case insensitive matching: `lak` matches `Lake...`.

## Expected behaviour
| Action | Input | List |
|---|---|---|
| Type `n` | shows `n` right away | old list stays (dimmed), then updates |
| Type `no` quickly | shows `no` right away | React drops the work for `n` and renders for `no` |
| Clear the box | empty right away | all 400 cities come back |

## Before you start
Type fast in the starter and feel the lag. That is what the transition fixes. (A transition does **not** make rendering faster. It makes the UI feel responsive because urgent work goes first.)
