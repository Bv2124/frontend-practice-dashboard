/**
 * WHAT:  A file explorer: open/close folders, select files, add and delete nodes.
 * WHY:   Recursive rendering + recursive immutable updates + choosing where state lives.
 *        It is the "tree" cousin of nested comments and very common in machine coding rounds.
 * HOW:
 *   1. The tree is ONE state in <App>; `selectedId` is shared, so it also lives there.
 *   2. <TreeNode> renders itself for each child. Base case: a file or a closed folder.
 *   3. `open`, the inline add form and its error are LOCAL to each node.
 *   4. addNode / removeNode / findPath are pure recursive helpers (no mutation).
 *   5. Children are sorted at render time on a copy: folders first, then A-Z.
 * EDGE CASES: duplicate or empty name, deleting the selected file, deleting a folder
 *             with contents, the root cannot be deleted.
 * COMPLEXITY: add, remove and find walk the tree, O(n).
 */
import { useRef, useState } from "react";
import "./styles.css";

const INITIAL_TREE = {
  id: 1,
  name: "project",
  type: "folder",
  children: [
    {
      id: 2,
      name: "src",
      type: "folder",
      children: [
        { id: 3, name: "App.js", type: "file" },
        { id: 4, name: "index.js", type: "file" },
        {
          id: 5,
          name: "components",
          type: "folder",
          children: [
            { id: 6, name: "Button.js", type: "file" },
            { id: 7, name: "Card.js", type: "file" },
          ],
        },
      ],
    },
    {
      id: 8,
      name: "public",
      type: "folder",
      children: [{ id: 9, name: "index.html", type: "file" }],
    },
    { id: 10, name: "package.json", type: "file" },
    { id: 11, name: "README.md", type: "file" },
  ],
};

// STEP 1: pure helpers.

// COMMON MISTAKE: nodes.sort(...) sorts the array that lives in state. Copy first.
function sortNodes(nodes) {
  return [...nodes].sort((a, b) => {
    if (a.type !== b.type) return a.type === "folder" ? -1 : 1; // folders first
    return a.name.localeCompare(b.name);
  });
}

// Append newNode to the folder `parentId`. Match -> append, otherwise look deeper.
function addNode(node, parentId, newNode) {
  if (node.type === "file") return node;
  if (node.id === parentId) return { ...node, children: [...node.children, newNode] };
  return { ...node, children: node.children.map((child) => addNode(child, parentId, newNode)) };
}

// Remove the node `id` (its whole subtree goes with it): filter this level, recurse below.
function removeNode(node, id) {
  if (node.type === "file") return node;
  return {
    ...node,
    children: node.children.filter((c) => c.id !== id).map((c) => removeNode(c, id)),
  };
}

// Path like "project/src/App.js", or null when the id does not exist (depth first search).
function findPath(node, id, prefix = "") {
  const here = prefix ? `${prefix}/${node.name}` : node.name;
  if (node.id === id) return here;
  if (node.type === "folder") {
    for (const child of node.children) {
      const found = findPath(child, id, here);
      if (found) return found;
    }
  }
  return null;
}

// STEP 2: the recursive component. INTERVIEW TIP: "base case = file or closed folder".
function TreeNode({ node, selectedId, onSelect, onAdd, onDelete, isRoot = false }) {
  const isFolder = node.type === "folder";
  // Local UI state: opening one folder must not touch the others.
  const [open, setOpen] = useState(isRoot);
  const [adding, setAdding] = useState(null); // null | "file" | "folder"
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  function startAdding(kind) {
    setAdding(kind);
    setName("");
    setError("");
    setOpen(true); // show the new node when it appears
  }

  function cancel() {
    setAdding(null);
    setError("");
  }

  function submit(event) {
    event.preventDefault();
    const clean = name.trim();
    if (!clean) {
      setError("Name is required");
      return;
    }
    const exists = node.children.some((c) => c.name.toLowerCase() === clean.toLowerCase());
    if (exists) {
      setError("A file or folder with this name already exists");
      return;
    }
    onAdd(node.id, clean, adding);
    cancel();
  }

  const selected = !isFolder && node.id === selectedId;

  return (
    <li role="treeitem" aria-expanded={isFolder ? open : undefined} aria-selected={isFolder ? undefined : selected}>
      <div className={selected ? "node-row selected" : "node-row"}>
        {/* STEP 3: a real <button> gives keyboard focus and Enter/Space for free. */}
        <button
          type="button"
          className="node-label"
          onClick={() => (isFolder ? setOpen((o) => !o) : onSelect(node.id))}
        >
          <span aria-hidden="true">{isFolder ? (open ? "▾" : "▸") : "•"}</span> {node.name}
        </button>
        {isFolder && (
          <>
            <button type="button" onClick={() => startAdding("file")}>+ File</button>
            <button type="button" onClick={() => startAdding("folder")}>+ Folder</button>
          </>
        )}
        {!isRoot && (
          <button type="button" aria-label={`Delete ${node.name}`} onClick={() => onDelete(node.id)}>
            Delete
          </button>
        )}
      </div>

      {adding && (
        <form onSubmit={submit} className="row add-form" onKeyDown={(e) => e.key === "Escape" && cancel()}>
          <label htmlFor={`add-${node.id}`} className="sr-only">
            New {adding} name
          </label>
          <input
            id={`add-${node.id}`}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={`New ${adding} name`}
            autoFocus
          />
          <button type="submit" className="primary">Add</button>
          <button type="button" onClick={cancel}>Cancel</button>
          {error && <span className="error" role="alert">{error}</span>}
        </form>
      )}

      {/* STEP 4: the recursion. key = stable id so each folder keeps its own `open` state
          even when siblings are inserted or the list is re-sorted. */}
      {isFolder && open && (
        <ul role="group" className="tree plain">
          {sortNodes(node.children).map((child) => (
            <TreeNode
              key={child.id}
              node={child}
              selectedId={selectedId}
              onSelect={onSelect}
              onAdd={onAdd}
              onDelete={onDelete}
            />
          ))}
        </ul>
      )}
    </li>
  );
}

export default function App() {
  const [tree, setTree] = useState(INITIAL_TREE);
  const [selectedId, setSelectedId] = useState(null);
  const nextId = useRef(100);

  function handleAdd(parentId, name, type) {
    const node = { id: nextId.current++, name, type, ...(type === "folder" ? { children: [] } : {}) };
    setTree((t) => addNode(t, parentId, node));
  }

  function handleDelete(id) {
    const next = removeNode(tree, id);
    setTree(next);
    // COMMON MISTAKE: leaving selectedId pointing at a node that no longer exists.
    // If the selected node was inside the deleted subtree it is gone from `next`.
    if (selectedId !== null && !findPath(next, selectedId)) setSelectedId(null);
  }

  const path = selectedId ? findPath(tree, selectedId) : null;

  return (
    <main className="card wide">
      <h1>Explorer</h1>
      <ul role="tree" className="tree plain">
        <TreeNode
          node={tree}
          selectedId={selectedId}
          onSelect={setSelectedId}
          onAdd={handleAdd}
          onDelete={handleDelete}
          isRoot
        />
      </ul>
      <p className="muted">{path ? `Selected: ${path}` : "Nothing selected"}</p>
    </main>
  );
}
