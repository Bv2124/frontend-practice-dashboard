# useCopyToClipboard

Write a hook that copies text to the clipboard and tells the component whether it worked. The demo has a reusable `CopyButton` used twice: once to copy a code snippet and once to copy an invite link. The button shows "Copied!" for a moment.

You edit **`useCopyToClipboard.js`**. `App.js` is the demo and is already finished.

## API

```js
const { copy, copied, error } = useCopyToClipboard({ resetAfter = 2000 } = {})

copy(text: string): Promise<boolean>
```

| Part | Meaning |
|---|---|
| `copy(text)` | Tries to copy `text`. Resolves `true` on success, `false` on failure. Never throws. |
| `copied` | `true` right after a successful copy, back to `false` after `resetAfter` ms. |
| `error` | The `Error` from the last failed copy, otherwise `null`. |
| `resetAfter` | How long `copied` stays `true` in milliseconds. |

## Requirements
1. Use `navigator.clipboard.writeText` when it exists.
2. If it does not exist (insecure context, old browser), fall back to a hidden `<textarea>` and `document.execCommand("copy")`.
3. A failed copy sets `error` and leaves `copied` as `false`. The next try clears the old error.
4. Copying twice quickly restarts the reset timer (no early flip back to `false`).
5. The timer is cleared on unmount.
6. Importing or rendering the hook must not touch `navigator.clipboard` (it may be undefined).

## Expected behaviour
| Action | Result |
|---|---|
| Click Copy | text is on the clipboard, `copied = true`, button says "Copied!" |
| 2 seconds later | `copied = false`, button says "Copy" |
| Clipboard blocked by the browser | `error` is set, `copy` resolves `false` |
| Click Copy twice within 1 s | "Copied!" stays for 2 s after the last click |
