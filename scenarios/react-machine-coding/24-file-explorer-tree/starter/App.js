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

// TODO: folders first, then files, each group A-Z. Return a NEW sorted array (never sort in place).
function sortNodes(nodes) {
  return nodes;
}

// TODO: return a new tree where newNode is appended to the children of the folder `parentId`.
// Hint: node.id === parentId ? { ...node, children: [...node.children, newNode] } : recurse into children
function addNode(node, parentId, newNode) {
  return node;
}

// TODO: return a new tree without the node `id` (filter children, then recurse into the rest).
function removeNode(node, id) {
  return node;
}

// TODO: return the path of names to the node with `id`, for example "project/src/App.js", or null.
function findPath(node, id, prefix = "") {
  return null;
}

// TODO: make this recursive. A folder renders its children (sorted) as nested <TreeNode />s when open.
function TreeNode({ node, selectedId, onSelect, onAdd, onDelete, isRoot }) {
  // TODO: local state: `open` (root starts open), `adding` ("file" | "folder" | null), `name`, `error`
  const isFolder = node.type === "folder";

  return (
    <li role="treeitem">
      <div className="node-row">
        {/* TODO: folder click toggles open (▸ / ▾); file click calls onSelect(node.id) and highlights when selected */}
        <button type="button" className="node-label">
          {isFolder ? "▸" : "•"} {node.name}
        </button>
        {/* TODO: for folders show "+ File" / "+ Folder" which open an inline form with an input and Add / Cancel */}
        {!isRoot && (
          <button type="button" onClick={() => onDelete(node.id)}>Delete</button>
        )}
      </div>
      {/* TODO: nested <ul role="group"> of children when the folder is open */}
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

  // TODO: remove the node and clear selectedId if the selected node was inside the removed subtree.
  function handleDelete(id) {}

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
