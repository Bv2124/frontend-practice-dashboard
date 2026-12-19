import RadioGroup from "./RadioGroup";
import TextField from "./TextField";
import "./styles.css";

function SignupForm({ title }) {
  return (
    <form className="card" onSubmit={(e) => e.preventDefault()}>
      <h3>{title}</h3>
      <TextField label="Email" hint="We never share it." />
      <TextField label="Password" error="At least 8 characters" />
      <RadioGroup legend="Billing" options={["Monthly", "Yearly"]} />
    </form>
  );
}

export default function App() {
  // The same form twice: this is what exposes hard coded ids.
  return (
    <>
      <SignupForm title="Form 1" />
      <SignupForm title="Form 2" />
    </>
  );
}
