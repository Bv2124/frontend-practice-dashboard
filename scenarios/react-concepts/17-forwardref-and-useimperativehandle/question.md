# forwardRef and useImperativeHandle

Build a reusable `FancyInput` component and let its **parent** control it through a `ref`, without handing out the raw DOM node.

## Requirements
1. `FancyInput` renders a labelled `<input>`.
2. The parent creates a ref with `useRef` and passes it as `ref={...}` to `FancyInput`.
3. The ref must expose exactly three methods: `focus()`, `clear()` and `shake()`.
   - `focus()` focuses the input.
   - `clear()` empties the input and focuses it.
   - `shake()` adds the CSS class `shake` for 300 ms (a "validation failed" effect).
4. The parent renders three buttons (**Focus**, **Clear**, **Shake**) that call those methods.
5. The parent must **not** be able to reach the `<input>` element itself (`ref.current.value` is `undefined`).

## Expected behaviour
| Action | Result |
|---|---|
| Type "hello", click **Clear** | Input is empty and has focus |
| Click **Focus** | Input gets the caret |
| Click **Shake** | Input wiggles, then stops |
| Log `fancy.current` | `{ focus, clear, shake }` and nothing else |

> Imperative code is the escape hatch. Interviewers want to see that you know when it is justified (focus, scroll, play/pause, animations) and that you keep the surface small.
