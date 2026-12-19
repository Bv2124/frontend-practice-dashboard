# useEffect with cleanup

Finish `KeyCounter` in `KeyCounter.jsx`. It counts key presses anywhere on the page. The state and markup are ready; you write the two effects. The tests in `KeyCounter.test.jsx` are given.

| Behaviour | Requirement |
|---|---|
| text | `Keys pressed: 0`, going up by one on every key press |
| tab title | `document.title` is `Keys: <count>` and follows the count |
| subscription | ONE `keydown` listener on `window`, added when the component mounts |
| no re-subscribing | pressing keys (re-renders) must not add more listeners (use `[]`) |
| cleanup | the listener is removed on unmount, with the same function that was added |

## Syntax you need

An effect runs after render. The array at the end says when to re-run it:

```jsx
useEffect(() => {
  document.title = `Hello ${name}`;
}, [name]);          // re-runs only when name changes
```

An effect that subscribes returns a cleanup function. With `[]` it runs once on mount:

```jsx
useEffect(() => {
  const onResize = () => console.log("resized");
  window.addEventListener("resize", onResize);
  return () => window.removeEventListener("resize", onResize);   // cleanup on unmount
}, []);
```

## How it is checked

- the title starts as `Keys: 0` and follows each key press
- the counter text goes up on a key press
- exactly one `keydown` listener is added, even after several key presses
- on unmount `removeEventListener("keydown", sameHandler)` is called
