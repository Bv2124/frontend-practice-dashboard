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

// TODO: pure recursive helpers. They must RETURN NEW arrays/objects (no push, no mutation).

// Count every comment at every level. Hint: reduce, 1 + countComments(c.replies)
function countComments(comments) {
  return 0;
}

// Return a new tree where `reply` is appended to the replies of the comment with id parentId.
// Hint: comments.map(c => c.id === parentId ? {...c, replies: [...c.replies, reply]} : {...c, replies: addReply(c.replies, ...)})
function addReply(comments, parentId, reply) {
  return comments;
}

// Return a new tree without the comment id (and therefore without its subtree).
// Hint: filter this level, then map and recurse into the survivors' replies.
function removeComment(comments, id) {
  return comments;
}

// TODO: make this component RECURSIVE: render comment.replies with <Comment /> again.
function Comment({ comment, onReply, onDelete }) {
  // TODO: local UI state: `replying` (is the form open), `draft` (input text), `collapsed`.
  return (
    <li className="comment">
      <p>
        <strong>{comment.author}</strong>: {comment.text}
      </p>
      <div className="row">
        {/* TODO: Reply (opens the form), Collapse / Expand (n) with aria-expanded, Delete */}
        <button type="button">Reply</button>
        <button type="button" onClick={() => onDelete(comment.id)}>Delete</button>
      </div>
      {/* TODO: reply form: input + Post (disabled when empty) + Cancel. Post calls onReply(comment.id, text) */}
      {/* TODO: nested <ul> of replies (hidden when collapsed) */}
    </li>
  );
}

export default function App() {
  const [comments, setComments] = useState(INITIAL);
  const [draft, setDraft] = useState("");
  const nextId = useRef(100); // simple id source for new comments

  function handleReply(parentId, text) {
    const reply = { id: nextId.current++, author: "You", text, replies: [] };
    setComments((tree) => addReply(tree, parentId, reply));
  }

  function handleDelete(id) {
    setComments((tree) => removeComment(tree, id));
  }

  // TODO: add a top-level comment (append to the end of `comments`), then clear the draft.
  function handleAdd(event) {
    event.preventDefault();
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
        <button type="submit" className="primary">Comment</button>
      </form>
    </main>
  );
}
