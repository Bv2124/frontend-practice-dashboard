import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { useTaskStore } from "./useTaskStore";

// StrictMode is left out on purpose: it renders everything twice in development,
// which would make the render counters in this demo confusing.

// Subscribing OUTSIDE React: no component, no hook. It runs on every state change.
useTaskStore.subscribe((state) => console.log("store changed, tasks:", state.tasks.length));

createRoot(document.getElementById("root")).render(<App />);
