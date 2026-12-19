/**
 * WHAT:  A nested comment thread: reply, collapse, delete, with a live total count.
 * WHY:   Recursion in React (a component rendering itself) plus immutable updates of
 *        a tree are a classic "can you think in data structures" question.
 * HOW:
 *   1. The whole tree lives in ONE state at the root.
 *   2. <Comment> renders its `replies` by rendering <Comment> again (base case: none).
 *   3. Pure recursive helpers build NEW trees: addReply (map), removeComment (filter),
 *      countComments (reduce).
 *   4. UI-only state (reply box, collapsed, draft) is local to each <Comment>.
 * EDGE CASES: empty reply, deep parent, deleting a subtree, collapsed counts all descendants.
 * COMPLEXITY: every update or count walks the tree, O(n). Fine for hundreds of comments.
 */
import { useRef, useState } from "react";
import "./styles.css";

const INITIAL = [
  {
    id: 1,
    author: "Maya",
    text: "Has anyone tried the new build tool?",
    replies: [
      {
        id: 2,
        author: "Ben",
        text: "Yes, cold start is much faster.",
        replies: [
          { id: 3, author: "Maya", text: "Nice, what about HMR?", replies: [] },
          { id: 4, author: "Luis", text: "HMR is instant for me.", replies: [] },
        ],
      },
      { id: 5, author: "Aisha", text: "Still waiting for plugin support.", replies: [] },
    ],
  },
  { id: 6, author: "Chen", text: "Great write up, thanks!", replies: [] },
];

// STEP 1: pure recursive helpers. Think "Russian dolls": do the same thing to every doll inside.

// Count a comment and everything below it. Base case: no replies -> the sum is 0.
function countComments(comments) {
  return comments.reduce((total, c) => total + 1 + countComments(c.replies), 0);
}

// Add `reply` under the comment `parentId`: match -> append, no match -> look deeper.
// map copies every node it visits, which is fine here. (Optimisation: return the original
// node when nothing below it changed, so React can skip those branches.)
// COMMON MISTAKE: parent.replies.push(reply) mutates state and React may not re-render.
function addReply(comments, parentId, reply) {
  return comments.map((c) =>
    c.id === parentId
      ? { ...c, replies: [...c.replies, reply] }
      : { ...c, replies: addReply(c.replies, parentId, reply) }
  );
}

// Remove one comment (its subtree disappears with it): filter this level, recurse below.
function removeComment(comments, id) {
  return comments
    .filter((c) => c.id !== id)
    .map((c) => ({ ...c, replies: removeComment(c.replies, id) }));
}

// STEP 2: the recursive component. INTERVIEW TIP: say "base case" out loud:
// a leaf has `replies = []`, so the map renders nothing and the recursion stops.
function Comment({ comment, onReply, onDelete }) {
  // UI state is local: opening a reply box in one comment must not touch the others.
  const [replying, setReplying] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [draft, setDraft] = useState("");

  const hidden = countComments(comment.replies);
  const text = draft.trim();

  function submit(event) {
    event.preventDefault();
    if (!text) return;
    onReply(comment.id, text);
    setDraft("");
    setReplying(false);
  }

  return (
    <li className="comment">
      <p>
        <strong>{comment.author}</strong>: {comment.text}
      </p>

      <div className="row">
        <button type="button" onClick={() => setReplying((r) => !r)}>Reply</button>
        {comment.replies.length > 0 && (
          <button type="button" aria-expanded={!collapsed} onClick={() => setCollapsed((c) => !c)}>
            {collapsed ? `Expand (${hidden})` : "Collapse"}
          </button>
        )}
        <button type="button" onClick={() => onDelete(comment.id)}>Delete</button>
      </div>

      {replying && (
        <form onSubmit={submit} className="row reply-form">
          <label htmlFor={`reply-${comment.id}`} className="sr-only">
            Reply to {comment.author}
          </label>
          <input
            id={`reply-${comment.id}`}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Write a reply"
            autoFocus
          />
          <button type="submit" className="primary" disabled={!text}>Post</button>
          <button type="button" onClick={() => setReplying(false)}>Cancel</button>
        </form>
      )}

      {/* STEP 3: the recursion. key = stable id (NOT the index) so each comment keeps
          its own local state when siblings are added or deleted. */}
      {!collapsed && comment.replies.length > 0 && (
        <ul className="thread plain">
          {comment.replies.map((reply) => (
            <Comment key={reply.id} comment={reply} onReply={onReply} onDelete={onDelete} />
          ))}
        </ul>
      )}
    </li>
  );
}

export default function App() {
  // STEP 4: ONE tree at the top. Children only call the callbacks they were given.
  const [comments, setComments] = useState(INITIAL);
  const [draft, setDraft] = useState("");
  const nextId = useRef(100); // ids for new comments; a ref does not cause a re-render

  function handleReply(parentId, text) {
    const reply = { id: nextId.current++, author: "You", text, replies: [] };
    setComments((tree) => addReply(tree, parentId, reply)); // functional: never a stale tree
  }

  function handleDelete(id) {
    setComments((tree) => removeComment(tree, id));
  }

  function handleAdd(event) {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setComments((tree) => [...tree, { id: nextId.current++, author: "You", text, replies: [] }]);
    setDraft("");
  }

  return (
    <main className="card wide">
      <h1>{countComments(comments)} comments</h1>
      <ul className="thread plain">
        {comments.map((c) => (
          <Comment key={c.id} comment={c} onReply={handleReply} onDelete={handleDelete} />
        ))}
      </ul>

      <form onSubmit={handleAdd} className="row">
        <label htmlFor="new-comment" className="sr-only">New comment</label>
        <input id="new-comment" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Add a comment" />
        <button type="submit" className="primary" disabled={!draft.trim()}>Comment</button>
      </form>
    </main>
  );
}
