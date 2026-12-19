# useTransition and useDeferredValue

The page has two slow things. Make the UI stay responsive using React 18 concurrent features.

## Part A: search box with a slow list
`SlowList` renders up to 300 items and each one takes a moment. Typing in the input feels laggy because every keystroke re-renders the whole list before the input can update.
1. Keep the input value in `query` (urgent).
2. Give the list a **deferred** copy of the query with `useDeferredValue`.
3. Wrap `SlowList` in `memo`, so it only re-renders when the deferred value changes.
4. Show `Updating...` (and dim the list) while `query !== deferredQuery`.

## Part B: slow tab
Clicking the **Posts** tab renders a slow tab, and the whole page freezes until it is done.
1. Use `useTransition` and update the tab inside `startTransition`.
2. While pending, keep the **old tab visible** and show `Loading...` next to the tabs (use `isPending`).

## Expected behaviour
| Action | Result |
|---|---|
| Type quickly in the box | Input stays instant, list catches up a moment later, `Updating...` shows |
| Click **Posts** | Tabs respond at once, old content stays, `Loading...` appears, then Posts show |
| Click **Home** while Posts is rendering | Works at once (the slow render is interrupted) |
