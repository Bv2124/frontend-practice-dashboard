# Composition with children

Use **composition** instead of configuration: let components accept other components as `children` or slot props.

## Part A: a flexible `Card`
The current `Card` takes `title`, `text` and `buttonLabel`. Every new need means another prop.
1. Rewrite `Card` so it accepts `header` and `footer` slot props and renders `children` as the body.
2. Use it in `App` with three different contents: plain text, a form-like body with an input, and a body with a list and a button footer.

## Part B: children keep wrappers cheap
`ColorScope` holds a `color` state (three buttons change it) and paints a background. It currently renders `<SlowTree />` itself, so every colour change re-renders the slow tree.
1. Change `ColorScope` to render `{children}` instead, and in `App` pass `<SlowTree />` as its child.
2. The render counter inside `SlowTree` must stay the same when the colour changes.

## Expected behaviour
| Action | Result |
|---|---|
| Click a colour button | Background changes, `SlowTree renders: 1` stays `1` |
| Part A cards | Three cards with different header, body and footer, from one `Card` |

> This demo turns StrictMode off (`index.js`) so render counts are exact.
