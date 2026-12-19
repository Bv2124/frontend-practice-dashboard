import Card from "./Card";
import ColorScope from "./ColorScope";
import SlowTree from "./SlowTree";
import "./styles.css";

export default function App() {
  return (
    <>
      <h1 style={{ textAlign: "center" }}>Composition</h1>

      {/* STEP 4: three different Cards from ONE component. No new props needed. */}
      <Card header={<h3>Plain</h3>}>Just some text</Card>

      <Card header={<h3>Form</h3>} footer={<button>Save</button>}>
        <label className="field">
          Name
          <input placeholder="Ada" />
        </label>
      </Card>

      <Card
        header={<h3>List</h3>}
        footer={
          <>
            <button>Cancel</button>
            <button>Confirm</button>
          </>
        }
      >
        <ul>
          <li>One</li>
          <li>Two</li>
        </ul>
      </Card>

      <section className="card">
        <h3>Part B</h3>
        {/* STEP 5: SlowTree is created HERE (in App), not inside ColorScope. */}
        <ColorScope>
          <SlowTree />
        </ColorScope>
      </section>
    </>
  );
}
