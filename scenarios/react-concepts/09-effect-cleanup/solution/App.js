/**
 * WHAT:  A chat room component that connects in useEffect and cleans up.
 * WHY:   Missing cleanup is the most common cause of leaks and duplicate
 *        handlers. Interviewers ask when cleanup runs and what needs it.
 * HOW:
 *   1. The effect opens a connection for the current `room`.
 *   2. It returns a cleanup that disconnects.
 *   3. React runs the cleanup before the next effect (room changed) and on unmount.
 *   4. The header reads the server's open connection count (useSyncExternalStore).
 * EDGE CASES: StrictMode runs setup -> cleanup -> setup on mount; it works because
 *             cleanup fully reverses the setup.
 */
import { useEffect, useState, useSyncExternalStore } from "react";
import { connect, getOpenCount, subscribeToCount } from "./fakeServer";
import "./styles.css";

function ChatRoom({ room }) {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    // STEP 1: setup. Start with a fresh list for the new room.
    setMessages([]);
    console.log("1. effect: connecting to", room);
    const connection = connect(room, (text) => {
      // Functional update: we never read `messages` from the closure.
      setMessages((list) => [...list.slice(-4), text]);
    });

    // STEP 2: cleanup. Order when `room` changes: render -> this cleanup (for
    // the OLD room) -> the effect again (for the NEW room).
    // Analogy: switch the light off when you leave the room.
    // COMMON MISTAKE: forgetting this return. Each switch leaks a connection that
    // keeps delivering messages for a room nobody is looking at.
    return () => {
      console.log("2. cleanup: leaving", room);
      connection.disconnect();
    };
    // STEP 3: `room` is the only value the effect reads, so it is the dependency.
  }, [room]);

  return (
    <div className="box">
      <h2>Room: {room}</h2>
      <ul>
        {messages.map((message, index) => (
          // Index keys are fine here: the list is append only and rows have no state.
          <li key={index}>{message}</li>
        ))}
      </ul>
    </div>
  );
}

export default function App() {
  const [room, setRoom] = useState("general");
  const [show, setShow] = useState(true);
  // useSyncExternalStore subscribes React to the fake server's counter.
  const open = useSyncExternalStore(subscribeToCount, getOpenCount);

  return (
    <div className="card">
      <h1>Effect cleanup</h1>
      <p>
        Open connections: <span className="badge">{open}</span>
      </p>
      <div className="row">
        <select value={room} onChange={(e) => setRoom(e.target.value)}>
          <option value="general">general</option>
          <option value="random">random</option>
          <option value="help">help</option>
        </select>
        <button onClick={() => setShow((s) => !s)}>{show ? "Hide chat" : "Show chat"}</button>
      </div>
      {/* INTERVIEW TIP: hiding the component unmounts it, which runs the cleanup too. */}
      {show && <ChatRoom room={room} />}
    </div>
  );
}
