import { createRoot } from "react-dom/client";
import App from "./App";

// No <StrictMode> on purpose, so the console logs of this demo appear once.
createRoot(document.getElementById("root")).render(<App />);
