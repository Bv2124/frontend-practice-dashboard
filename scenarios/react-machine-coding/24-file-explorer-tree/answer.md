# File explorer tree

**A file explorer is a recursive component over nested data, with per-folder UI state and pure recursive functions for add and delete.** The tree is shared state at the top; "is this folder open" is local to each node.

## Analogy
Think of **real folders in a filing cabinet**. Each drawer may contain files or more drawers. To find or change something you open one drawer and repeat the same routine inside. Whether a drawer is currently pulled out (open) is a property of that drawer, not of the whole cabinet.

## Key points
- Data: `{ id, name, type, children? }`. A folder with `children: []` is valid and different from a file.
- `TreeNode` renders itself for children. Base case: a file, or a closed folder, renders no children.
- State placement:
  - tree (shared, changes structure) lives in `App`;
  - `selectedId` is shared (footer needs it) and lives in `App`;
  - `open`, `adding` (inline form) and the draft text are local to the node, so toggling one folder does not re-render the others.
- Immutable recursive helpers: `addNode` (map and match the parent id), `removeNode` (filter then recurse), `findPath` (the selected path, and also a way to detect that the selection vanished).
- Sorting for display uses a **copy**: `[...children].sort(...)` with folders first, then `localeCompare`.
- Validate before add: trimmed, non-empty, unique per folder (case-insensitive is a nice touch).
- Keys: stable node ids, never indexes, so local `open` state follows the right folder after sorting and inserts.
- Accessibility: `role="tree" / "treeitem" / "group"`, `aria-expanded` on folders, `aria-selected` on files, real buttons for rows so Tab works. Full arrow-key navigation is the follow-up.
- Complexity: update helpers are O(n) over the tree.

## What to say in the interview
"I keep the tree in one state at the root and render it with a recursive TreeNode. Open or closed is local state in each folder, selection is lifted because the footer needs it. Add and delete are pure recursive functions using map and filter, and I sort a copy at render time. I validate duplicate names per folder, use stable ids as keys, and add the tree ARIA roles. For big trees I would load children lazily and virtualise the rows."

## Common mistakes
- Mutating `children.push(...)` inside the tree.
- Keeping `open` for all folders in one big object at the root, then having to clean it up after deletes.
- Sorting `node.children` in place (mutates state).
- Index keys, so an open folder's state jumps to a different folder after insert.
- Forgetting to clear `selectedId` when the selected node is deleted.
- Allowing duplicate or empty names.

## Common follow-up questions
- How would you implement keyboard navigation per the ARIA tree pattern?
- How would you lazy load children from an API?
- How would you support rename and drag and drop?
