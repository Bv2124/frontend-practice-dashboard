import { convert } from "./convert";
import TemperatureInput from "./TemperatureInput";
import "./styles.css";

export default function App() {
  // TODO 2: keep ONE source of truth here: { value: "", scale: "c" }
  // (what was typed and in which scale). Do not store both temperatures.

  // TODO 3: derive both field values during render with convert().
  // The field the user is typing in shows the raw text; the other shows the conversion.

  // TODO 4: derive `boils` (celsius >= 100) from the Celsius value.

  return (
    <main className="card">
      <h1>Lifting state up</h1>
      {/* TODO 5: pass value and onChange (which updates the shared state) to both inputs */}
      <TemperatureInput scale="c" />
      <TemperatureInput scale="f" />
      <p className="badge">Water does not boil</p>
    </main>
  );
}
