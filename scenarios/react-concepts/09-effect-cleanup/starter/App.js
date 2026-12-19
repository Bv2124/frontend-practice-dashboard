import { useEffect, useState, useSyncExternalStore } from "react";
import { connect, getOpenCount, subscribeToCount } from "./fakeServer";
import "./styles.css";

function ChatRoom({ room }) {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    setMessages([]);
    console.log("1. effect: connecting to", room);
    const connection = connect(room, (text) => {
      setMessages((list) => [...list.slice(-4), text]);
    });

    // TODO: return a cleanup function that closes the connection.
    // Without it, every room change (and every hide/show) leaks a connection.
    // Hint: connection.disconnect()
  }, [room]);

  return (
    <div className="box">
      <h2>Room: {room}</h2>
      <ul>
        {messages.map((message, index) => (
          <li key={index}>{message}</li>
        ))}
      </ul>
    </div>
  );
}

export default function App() {
  const [room, setRoom] = useState("general");
  const [show, setShow] = useState(true);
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
      {show && <ChatRoom room={room} />}
    </div>
  );
}
