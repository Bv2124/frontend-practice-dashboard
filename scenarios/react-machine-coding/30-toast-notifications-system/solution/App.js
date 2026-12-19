/**
 * WHAT:  A global toast (snackbar) system: provider + hook + auto dismissing toasts.
 * WHY:   Tests context, effect cleanup, unique ids, immutable list updates and a11y.
 * HOW:
 *   1. ToastProvider keeps an array of { id, message, type } in state.
 *   2. It shares addToast / removeToast through context; useToast() reads them.
 *   3. Each <Toast> owns a 3 second timer in useEffect and clears it on cleanup.
 *   4. The stack is an aria-live region so screen readers announce new toasts.
 * EDGE CASES: closing early (timer must be cleared), many toasts at once,
 *             StrictMode double effects, unmount while a timer is pending.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import "./styles.css";

const ToastContext = createContext(null);
const DURATION_MS = 3000;

// STEP 1: a small hook so consumers never touch the context object directly.
export function useToast() {
  const ctx = useContext(ToastContext);
  // INTERVIEW TIP: throw a helpful error when the provider is missing.
  if (!ctx) throw new Error("useToast must be used inside <ToastProvider>");
  return ctx;
}

// STEP 2: one toast owns its own timer.
function Toast({ toast, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, DURATION_MS);
    // COMMON MISTAKE: no cleanup. If the user closes the toast first (or the
    // component unmounts), the old timer would still fire later.
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`toast ${toast.type}`} role={toast.type === "error" ? "alert" : undefined}>
      <span>{toast.message}</span>
      <button onClick={onClose} aria-label="Close notification">
        ×
      </button>
    </div>
  );
}

// Tiny wrapper so each toast gets a STABLE onClose for its own id.
// (A new arrow function on every render would restart the timer every render.)
function ToastItem({ toast, removeToast }) {
  const close = useCallback(() => removeToast(toast.id), [removeToast, toast.id]);
  return <Toast toast={toast} onClose={close} />;
}

// STEP 3: the provider holds the state and the functions.
function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  // A ref counter survives re-renders and does not cause one. Good for ids.
  const nextId = useRef(1);

  // useCallback keeps the function identity stable.
  const removeToast = useCallback((id) => {
    setToasts((list) => list.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback((message, type = "info") => {
    const id = nextId.current++;
    // Functional update + new array: never push into the old one.
    setToasts((list) => [...list, { id, message, type }]);
    return id;
  }, []);

  // Memoize the context value so consumers only re-render when it really changes.
  const value = useMemo(() => ({ addToast, removeToast }), [addToast, removeToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      {/* aria-live: screen readers read new children out loud */}
      <div className="toasts" aria-live="polite">
        {toasts.map((t) => (
          // The unique id is the key. COMMON MISTAKE: using the index as key.
          <ToastItem key={t.id} toast={t} removeToast={removeToast} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

// STEP 4: demo consumer.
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
