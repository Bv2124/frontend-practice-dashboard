# Nested comments (recursion)

**Nested data is rendered with a recursive component and updated with recursive pure functions.** A `Comment` renders its own `replies` by rendering `Comment` again; the base case is an empty list.

## Analogy
Think of **Russian nesting dolls**. Every doll can contain more dolls. To count all dolls you open one, count it, then do exactly the same thing for each doll inside. When a doll is empty you stop (base case).

## Key points
- The tree lives in **one** `useState` at the top. Children are given callbacks (`onReply`, `onDelete`) and never own tree data.
- `Comment` is recursive: `replies.map((r) => <Comment key={r.id} comment={r} ... />)`. Props pass straight through the recursion.
- Updates are pure recursive functions that return a new tree:
  - `addReply`: `map`; match the parent id or recurse into `replies`.
  - `removeComment`: `filter` the level, then recurse into the survivors.
  - `countComments`: `1 + count of replies` for each node (a reduce).
- A simple `map` copy rebuilds every node it visits, which is fine at this size. An optimisation is to return the original node when nothing below it changed, so untouched branches keep their identity.
- UI-only state (`replying`, `collapsed`, draft text) stays **local** in each `Comment`, so one thread opening does not re-render or reset others. It survives because `key={id}` is stable.
- New ids from a `useRef` counter (or `crypto.randomUUID()`), never `Math.random()` in render.
- Accessibility: `aria-expanded` on the toggle, labelled inputs, `<ul>` / `<li>` structure.
- Complexity: each update is O(n) over the tree; flat normalised storage (`byId` + `parentId`) makes it O(1) but needs a rebuild step to render.

## What to say in the interview
"I render with a recursive Comment component and keep the whole tree in one state at the root. Mutations are pure recursive helpers: add uses map and recurses until it finds the parent id, delete uses filter, count uses reduce. Local UI state like the open reply box lives inside each comment with a stable key. For very large threads I would normalise the data by id and cap or virtualise the depth."

## Common mistakes
- `parent.replies.push(newComment)`: mutates state, nothing re-renders reliably.
- Searching only the top level and missing deep parents.
- Index as `key` (replies get removed or inserted, so local state sticks to the wrong comment).
- Forgetting the base case or rendering an empty `<ul>` for leaf comments.
- Deleting a parent but leaving orphaned replies in a flat structure.
- Storing the "reply box open" flag in the tree itself.

## Common follow-up questions
- Flat (normalised) storage vs a nested tree?
- How do you handle 50 levels of indentation on mobile?
- How would you lazy load more replies?
