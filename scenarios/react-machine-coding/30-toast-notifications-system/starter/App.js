import { createContext, useContext, useState } from "react";
import "./styles.css";

const ToastContext = createContext(null);

// Consumers call this hook to get addToast.
export function useToast() {
  return useContext(ToastContext);
}

function Toast({ toast, onClose }) {
  // TODO: auto dismiss after 3000 ms. Hint: useEffect + setTimeout(onClose, 3000)
  //       and return a cleanup function that calls clearTimeout.
  return (
    <div className={`toast ${toast.type}`}>
      <span>{toast.message}</span>
      {/* TODO: this button should call onClose */}
      <button aria-label="Close notification">x</button>
    </div>
  );
}

function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  // TODO: create unique ids. Hint: useRef(1) counter, increment on each add.

  // TODO: addToast(message, type = "info") must add { id, message, type } to the list (new array!).
  function addToast(message, type = "info") {}

  // TODO: removeToast(id) must remove that one toast. Hint: filter.
  function removeToast(id) {}

  return (
    <ToastContext.Provider value={{ addToast, removeToast }}>
      {children}
      {/* TODO: make this container aria-live="polite" */}
      <div className="toasts">
        {toasts.map((t) => (
          <Toast key={t.id} toast={t} onClose={() => removeToast(t.id)} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

function Demo() {
  const { addToast } = useToast();
  return (
    <main className="card">
      <h1>Toast demo</h1>
      <div className="row">
        <button onClick={() => addToast("Saved!", "success")}>Success</button>
        <button onClick={() => addToast("Something failed", "error")}>Error</button>
        <button onClick={() => addToast("FYI: new version", "info")}>Info</button>
      </div>
    </main>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <Demo />
    </ToastProvider>
  );
}
