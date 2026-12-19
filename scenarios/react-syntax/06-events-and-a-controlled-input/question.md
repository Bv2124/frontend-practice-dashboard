# Events and a controlled input

Finish `NameForm` in `NameForm.jsx`. The markup is ready; you wire the state and the events. The tests in `NameForm.test.jsx` are given.

| Action | Result |
|---|---|
| first render | a greeting `Hello, stranger!` and an empty input labelled `Name` |
| type `Ada` | the greeting updates live to `Hello, Ada!` and the input shows `Ada` |
| click `Save` (or press Enter) | shows `Saved: Ada` and clears the input |
| submit | the page must NOT reload (`event.preventDefault()`) |

## Syntax you need

A controlled input: React state is the single source of truth.

```jsx
const [city, setCity] = useState("");
<input value={city} onChange={(e) => setCity(e.target.value)} />
```

A form handler. `onSubmit` goes on the `<form>`, and you stop the browser reload:

```jsx
function handleSubmit(event) {
  event.preventDefault();   // no page reload
  // ...use the state here
}
<form onSubmit={handleSubmit}>...<button type="submit">Go</button></form>
```

Event props are camelCase and take a function (not a call): `onClick={fn}`, not `onClick={fn()}`.

## How it is checked

- the greeting starts as `Hello, stranger!` and follows what you type
- the input's value comes from state (typing `Ada` leaves `Ada` in the field)
- submitting shows `Saved: Ada` and clears the input
- pressing Enter in the input submits the form (it is a real `<form>`)
- the submit event is default-prevented
