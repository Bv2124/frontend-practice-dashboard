import { useRef, useState } from "react";
import { sendMessage, setShouldFail } from "./fakeApi";
import "./styles.css";

const INITIAL = [
  { id: 1, role: "bot", text: "Hi! Ask me anything.", status: "sent" },
  { id: 2, role: "me", text: "Hello bot", status: "sent" },
  { id: 3, role: "bot", text: "Nice to meet you.", status: "sent" },
];

export default function App() {
  const [messages, setMessages] = useState(INITIAL);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  const nextId = useRef(INITIAL.length + 1);
  // TODO: add a ref for the scrollable list (listRef) and attach it to the <div className="log">.
  // TODO: add a ref `stickToBottom` (start true) that onScroll keeps up to date.

  // TODO: effect that runs after `messages` changes and sets
  //       listRef.current.scrollTop = listRef.current.scrollHeight
  //       (only when stickToBottom.current is true or the last message is yours).

  // TODO: deliver(id, text): set pending, await sendMessage(text), append the bot reply,
  //       and on error mark message `id` as status "failed". Clear pending in finally.
  async function deliver(id, text) {}

  function handleSubmit(event) {
    event.preventDefault();
    const text = draft.trim();
    if (!text || pending) return;
    // TODO: append { id, role: "me", text, status: "sent" } immediately, clear the draft, call deliver.
  }

  // TODO: retry(message): mark it "sent" again and call deliver(message.id, message.text).
  function retry(message) {}

  return (
    <main className="chat">
      <h1>Chat</h1>
      <label className="toggle">
        <input type="checkbox" onChange={(e) => setShouldFail(e.target.checked)} /> Simulate network error
      </label>

      {/* TODO: role="log" aria-live="polite", ref, and an onScroll handler */}
      <div className="log">
        {messages.map((m) => (
          <div key={m.id} className={`msg ${m.role}`}>
            {m.text}
            {/* TODO: if m.status === "failed" show "Failed to send" and a Retry button */}
          </div>
        ))}
        {/* TODO: show <div className="typing">Bot is typing...</div> while pending */}
      </div>

      <form onSubmit={handleSubmit}>
        <label className="sr-only" htmlFor="draft">Message</label>
        <input id="draft" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Type a message" />
        <button type="submit" disabled={pending}>Send</button>
      </form>
    </main>
  );
}
