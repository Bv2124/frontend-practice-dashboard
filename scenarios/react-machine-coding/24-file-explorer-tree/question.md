# File explorer tree

Build a VS Code style file explorer from nested data (provided in `App.js`):

```js
{ id, name, type: "folder" | "file", children: [ ...nodes ] }   // children only on folders
```

## Requirements
1. Render the tree recursively. Folders show `▸` when closed and `▾` when open, files show `•`. Children are indented.
2. Clicking a **folder** toggles it open or closed. The root folder starts open, all others closed.
3. Clicking a **file** selects it: the row is highlighted and the footer shows `Selected: <path>` (for example `project/src/App.js`).
4. Inside every folder: **+ File** and **+ Folder** buttons open an inline name input. Enter (or **Add**) creates the node in that folder, Escape or **Cancel** closes the input. The folder opens automatically so you see the result.
5. Names must be non-empty and unique within the same folder. Otherwise show an error (`A file or folder with this name already exists`).
6. Every node except the root has a **Delete** button. Deleting a folder deletes everything inside it. If the selected file disappears, clear the selection.
7. Order inside a folder: folders first, then files, both A to Z (at render time, without mutating state).
8. Accessible: `role="tree"`, `role="treeitem"`, `role="group"` and `aria-expanded` on folders.

## Acceptance checklist
- [ ] `project` is open; `src` and `public` are closed.
- [ ] Clicking `src` opens it; clicking again closes it, and its open sub-folders stay as they were.
- [ ] Clicking `App.js` highlights it and shows `Selected: project/src/App.js`.
- [ ] **+ File** on `src`, type `utils.js`, Enter: it appears in the file group sorted A to Z.
- [ ] Adding `utils.js` a second time shows the duplicate error.
- [ ] **+ Folder** `hooks` in `src`: it appears before the files.
- [ ] Deleting the selected file clears `Selected:`. Deleting a folder removes its contents.
- [ ] The root has no Delete button.
