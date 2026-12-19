# lazy and Suspense

Load a heavy component only when the user asks for it, and show a loading fallback in the meantime.

## Requirements
1. `Heavy.js` is a separate file with a default exported component (a pretend chart). It must **not** be imported statically by `App.js`.
2. In `App.js` create `Heavy` with `React.lazy` and a dynamic `import("./Heavy")`. The helper `loadHeavy()` (already in the file) adds an artificial 1.2 second delay so the loading state is visible.
3. A **Show chart** button toggles the chart. While the chunk loads show `Loading chart...` using `Suspense`.
4. If loading fails (tick **Break the import** to simulate it), show `Could not load the chart` with a **Retry** button. Use an error boundary (`react-error-boundary`). Note: a rejected `lazy()` stays rejected, so Retry must create a fresh lazy component.
5. Bonus: **preload** the module on button hover so the click feels instant.

## Expected behaviour
| Action | Result |
|---|---|
| Open the page | No chart code loaded, only the button |
| Click **Show chart** | `Loading chart...` for ~1 s, then the chart |
| Hover the button for 1.5 s, then click | Chart appears at once (already preloaded) |
| Tick **Break the import**, click | Error message with **Retry** |

> Questions to answer out loud: why must `lazy()` be outside the component, and why do we need Suspense?
