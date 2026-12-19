# Copy to clipboard with feedback

Build a reusable copy button that copies text to the clipboard and tells the user what happened.

## Requirements
1. Write a hook `useCopyToClipboard(resetMs = 2000)` returning `{ status, copy }`. `status` is `"idle"`, `"copied"` or `"failed"`. `copy(text)` is async.
2. Use `navigator.clipboard.writeText`. If it is unavailable or rejects, try a **fallback** (hidden `<textarea>` plus `document.execCommand("copy")`). If that fails too, set `"failed"`.
3. The `CopyButton` shows **Copy** (idle), **Copied!** (success) or **Copy failed** (error) and returns to **Copy** after `resetMs`.
4. Clicking again while "Copied!" is shown restarts the timer (no early reset). The timer is cleared on unmount.
5. Demo page: a code snippet with a copy button, and an input where the user types text and copies it. The copy button for an empty input is disabled.
6. Accessibility: an `aria-live="polite"` region announces "Copied to clipboard" or "Copy failed", and the button keeps its accessible name.
7. The app must never throw when `navigator.clipboard` is undefined.

## Expected behaviour
| Action | Result |
|---|---|
| Click **Copy** | clipboard contains the text, button shows "Copied!" for 2 s, then "Copy" |
| Click twice within 2 s | label stays "Copied!" until 2 s after the last click |
| Clipboard blocked | "Copy failed" is shown |

## Acceptance checklist
- [ ] Hook returns status and copy, reusable by two buttons
- [ ] Fallback path exists and `navigator.clipboard` is guarded
- [ ] Timer stored in a ref, cleared on re-click and on unmount
- [ ] Live region announces the result
