import React from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
import App from "./App";

// No StrictMode: render counters in this demo would be doubled otherwise.
createRoot(document.getElementById("root")).render(<App />);
