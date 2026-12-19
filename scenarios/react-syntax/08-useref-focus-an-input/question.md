# useRef: focus an input

Finish `SearchBox` in `SearchBox.jsx`. It has an input and two buttons. The markup and the state for the count display are ready; you write the refs. The tests in `SearchBox.test.jsx` are given.

| Behaviour | Requirement |
|---|---|
| on mount | the `Search` input is already focused |
| button `Focus search` | puts the focus back into the input (use a ref, not `document.getElementById`) |
| same button | also adds 1 to a click counter that lives in a ref |
| counter in a ref | changing it must NOT re-render the component |
| button `Show count` | copies the counter into state, so the page reads `Focus clicks: 2` after two clicks |

## Syntax you need

A ref holds a DOM element once you pass it to `ref`:

```jsx
const boxRef = useRef(null);
<input ref={boxRef} />
boxRef.current.focus();      // runs in an event handler or in useEffect
```

A ref is also a mutable box that does not re-render when changed:

```jsx
const timerId = useRef(0);
timerId.current = 42;        // no re-render
```

Autofocus on mount with an effect:

```jsx
useEffect(() => { boxRef.current.focus(); }, []);
```

## How it is checked

- the input has focus right after the first render
- clicking `Focus search` returns the focus to the input
- clicking `Focus search` three times causes no re-render (React `Profiler` counts commits)
- `Show count` then displays the right number from the ref
