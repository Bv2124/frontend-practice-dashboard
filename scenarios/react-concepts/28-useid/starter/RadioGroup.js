// A group of radio buttons. Radios in the same group share a `name`.
// TODO 4: generate a unique group name with useId() instead of the fixed "plan".
export default function RadioGroup({ legend, options }) {
  const name = "plan"; // BUG: two groups on the page would act as ONE group

  return (
    <fieldset>
      <legend>{legend}</legend>
      {options.map((option) => (
        <label key={option} style={{ marginRight: 12 }}>
          <input type="radio" name={name} value={option} /> {option}
        </label>
      ))}
    </fieldset>
  );
}
