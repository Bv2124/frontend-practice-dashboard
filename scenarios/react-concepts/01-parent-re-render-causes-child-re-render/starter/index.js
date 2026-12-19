import { createRoot } from "react-dom/client";
import App from "./App";

// On purpose there is NO <StrictMode> here. In development StrictMode renders
// every component twice, which would double the render counters in this demo.
createRoot(document.getElementById("root")).render(<App />);
