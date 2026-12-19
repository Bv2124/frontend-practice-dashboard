# Toast notifications system

Build a tiny toast (snackbar) system: any component can show a message and it disappears on its own.

## Requirements
1. A `ToastProvider` holds the list of toasts and renders them in a stack in the top right corner.
2. A `useToast()` hook returns `addToast(message, type)`. `type` is `"success" | "error" | "info"` and changes the colour. Default `"info"`.
3. Each toast **auto dismisses after 3 seconds** and also has a close button (x).
4. Several toasts can be visible at the same time, newest at the bottom.
5. Timers are cleaned up when a toast closes early or the component unmounts (no `setState` on a removed toast).
6. The container is an `aria-live="polite"` region. Error toasts use `role="alert"`.
7. The demo `App` shows three buttons (Success, Error, Info) that call `addToast`.

## Expected behaviour
| Action | Result |
|---|---|
| Click **Success** | green toast "Saved!" appears, gone after about 3 s |
| Click **Error** 3 times quickly | three red toasts stacked, each leaves after its own 3 s |
| Click **x** on a toast | that toast disappears immediately, the others stay |

## Acceptance checklist
- [ ] Toasts appear from a hook called anywhere under the provider
- [ ] Each toast has a unique id (use it as the `key`)
- [ ] Auto dismiss works per toast and the timer is cleared on cleanup
- [ ] Manual close works
- [ ] Live region and roles are present
