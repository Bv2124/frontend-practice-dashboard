# Events and a controlled input

**A controlled input gets its `value` from React state and reports every keystroke through `onChange`, so state is the single source of truth.** Form submission is handled with `onSubmit` on the form plus `event.preventDefault()`.

## Analogy
A controlled input is a **puppet**: React holds the strings (`value`), and each keystroke asks the puppeteer (`onChange`) to move it. An uncontrolled input is a free actor who only gets asked for their lines at the end.

## Key points
- Event handler props are camelCase (`onClick`, `onChange`, `onSubmit`) and receive a function.
- `event.target.value` is the current text of the input (always a string).
- Controlled = `value` + `onChange` together. `value` without `onChange` makes a read-only field and React warns.
- Use `<form onSubmit>` with a `type="submit"` button so Enter works and the form stays accessible.
- `event.preventDefault()` stops the browser's default (full page reload).
- Link a label with `htmlFor` + `id`.

## What to say in the interview
"I keep the input value in state and pass it back as `value`, updating it in `onChange`. That makes validation, formatting and clearing the field trivial. For submit I attach `onSubmit` to the form, call `preventDefault`, and read from state, not from the DOM."

## Common mistakes
- `onClick={handleClick()}` (calls it during render) instead of `onClick={handleClick}`.
- Forgetting `preventDefault` so the page reloads and state is lost.
- Using `onClick` on the button instead of `onSubmit` on the form (Enter stops working).
- Setting `value` without `onChange`.

## Syntax cheat sheet
```jsx
const [name, setName] = useState("");
<input id="name" value={name} onChange={(e) => setName(e.target.value)} />

function handleSubmit(event) {
  event.preventDefault();
  setSaved(name);
  setName("");
}
<form onSubmit={handleSubmit}> ... <button type="submit">Save</button> </form>
```
Why: the state drives the field, and `preventDefault` keeps the submit inside React instead of reloading the page.

## Common follow-up questions
- How would you handle several fields? (one state object, or one handler using `event.target.name`)
- When is an uncontrolled input with a `ref` fine? (file inputs, simple forms)
- How do libraries like react-hook-form reduce re-renders?
