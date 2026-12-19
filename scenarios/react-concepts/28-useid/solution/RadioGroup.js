import { useId } from "react";

export default function RadioGroup({ legend, options }) {
  // STEP 3: the `name` ties radios into one group. Two groups with the same name
  // would behave as ONE group (selecting in form 2 would deselect form 1).
  // INTERVIEW TIP: useId is for ids and names. It is NOT for list keys:
  // here the key comes from the data (`option`).
  const name = useId();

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
