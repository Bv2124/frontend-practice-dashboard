/**
 * WHAT:  A chat window with a fake bot: optimistic sending, typing indicator,
 *        retry on failure, and smart auto scroll.
 * WHY:   Tests refs, effects after render, async flows with error handling, and UX
 *        judgement (do not yank the scroll position while the user reads history).
 * HOW:
 *   1. messages live in state. Sending appends the message first (optimistic).
 *   2. deliver() awaits fakeApi.sendMessage, then appends the bot reply or marks failure.
 *   3. A ref on the list plus an effect on [messages] scrolls to the bottom.
 *   4. A ref remembers if the user is near the bottom, so we only follow when they are.
 * EDGE CASES: blank input, double send while pending, failure then Retry, user scrolled up.
 */
import { useEffect, useRef, useState } from "react";
import { sendMessage, setShouldFail } from "./fakeApi";
import "./styles.css";

const INITIAL = [
  { id: 1, role: "bot", text: "Hi! Ask me anything.", status: "sent" },
  { id: 2, role: "me", text: "Hello bot", status: "sent" },
  { id: 3, role: "bot", text: "Nice to meet you.", status: "sent" },
];

export default function App() {
  // STEP 1: state and refs.
  const [messages, setMessages] = useState(INITIAL);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  const nextId = useRef(INITIAL.length + 1);
  const listRef = useRef(null);
  // INTERVIEW TIP: this is a REF, not state. It changes on every scroll event,
  // and we never want a re-render just because the user scrolled.
  const stickToBottom = useRef(true);

  // STEP 2: auto scroll. Effects run AFTER the DOM updated, so scrollHeight is the new height.
  // COMMON MISTAKE: scrolling inside the click handler. The new message is not in the DOM yet.
  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const last = messages[messages.length - 1];
    // Follow the conversation if the user is at the bottom, or if they just sent something.
    if (stickToBottom.current || last.role === "me") {
      el.scrollTop = el.scrollHeight;
      stickToBottom.current = true;
    }
  }, [messages, pending]);

  function handleScroll() {
    const el = listRef.current;
    // "near the bottom" = within 40px. Exact equality is flaky with fractional pixels.
    stickToBottom.current = el.scrollHeight - el.scrollTop - el.clientHeight < 40;
  }

  // STEP 3: one function for the first send AND for Retry.
  function setStatus(id, status) {
    setMessages((list) => list.map((m) => (m.id === id ? { ...m, status } : m)));
  }

  async function deliver(id, text) {
    setPending(true);
    try {
      const reply = await sendMessage(text);
      const botMessage = { id: nextId.current++, role: "bot", text: reply.text, status: "sent" };
      setMessages((list) => [...list, botMessage]);
    } catch {
      setStatus(id, "failed");
    } finally {
      // finally runs on success AND failure, so the indicator never gets stuck.
      setPending(false);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const text = draft.trim();
    if (!text || pending) return;
    const id = nextId.current++;
    // Optimistic: show it now, do not wait for the server.
    setMessages((list) => [...list, { id, role: "me", text, status: "sent" }]);
    setDraft("");
    deliver(id, text);
  }

  function retry(message) {
    setStatus(message.id, "sent");
    deliver(message.id, message.text);
  }

  return (
    <main className="chat">
      <h1>Chat</h1>
      <label className="toggle">
        <input type="checkbox" onChange={(e) => setShouldFail(e.target.checked)} /> Simulate network error
      </label>

      {/* role="log" + aria-live: screen readers announce each new message */}
      <div className="log" role="log" aria-live="polite" ref={listRef} onScroll={handleScroll}>
        {messages.map((m) => (
          <div key={m.id} className={`msg ${m.role}${m.status === "failed" ? " failed" : ""}`}>
            {m.text}
            {m.status === "failed" && (
              <small>
                Failed to send
                <button type="button" onClick={() => retry(m)} disabled={pending}>
                  Retry
                </button>
              </small>
            )}
          </div>
        ))}
        {/* Derived from `pending`: no separate "typing" state to keep in sync. */}
        {pending && <div className="typing">Bot is typing...</div>}
      </div>

      <form onSubmit={handleSubmit}>
        <label className="sr-only" htmlFor="draft">
          Message
        </label>
        <input id="draft" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Type a message" />
        <button type="submit" disabled={pending}>
          Send
        </button>
      </form>
    </main>
  );
}
