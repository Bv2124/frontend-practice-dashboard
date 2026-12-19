# Nested comments (recursion)

Build a Reddit style comment thread where replies can be nested to any depth. The starting data is in `App.js`:

```js
{ id, author, text, replies: [ ...more comments... ] }
```

## Requirements
1. Render the whole tree. Each reply is indented under its parent (nesting any depth).
2. Show `N comments` in the heading: the total number of comments at **all** levels.
3. Every comment has a **Reply** button. It opens an inline form (input + **Post** + **Cancel**). Posting adds a new comment authored by `You` at the **end** of that comment's replies and closes the form. Empty (or spaces only) text cannot be posted.
4. Every comment has a **Collapse / Expand** toggle that hides its replies. The collapsed label shows how many replies are hidden (`Expand (3)`; counts all descendants). Use `aria-expanded`.
5. Every comment has **Delete**, which removes it **and all its replies**.
6. A form at the bottom adds a new top-level comment.
7. All updates are immutable: never mutate the existing tree.

## Acceptance checklist
- [ ] The initial thread shows nested replies two or three levels deep with correct counts.
- [ ] **Reply** on a deep comment opens a form under that comment only.
- [ ] Posting a reply adds it under the right parent and the heading count increases by 1.
- [ ] Posting an empty reply is not possible (button disabled or ignored).
- [ ] **Collapse** hides all descendants; **Expand (n)** brings them back with other threads unchanged.
- [ ] **Delete** on a parent removes the whole subtree and the count drops by the subtree size.
- [ ] A new top-level comment appears at the bottom of the list.
- [ ] Other comments keep their collapse state after adding a reply elsewhere.
