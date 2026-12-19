# Copy to clipboard with feedback

**Copy to clipboard is an async browser call that can fail, wrapped in a tiny state machine (`idle`, `copied`, `failed`) that resets itself after a timer.** The interview signal is error handling and timer cleanup, not the one line that copies.

## Analogy
Think of a **photocopier with a "Done" light**. You press the button, the machine may jam (failure). When it finishes the light turns on for two seconds and then switches itself off, even if you press again meanwhile (timer restart).

## Key points
- `await navigator.clipboard.writeText(text)` is the modern API. It needs a **secure context** (HTTPS or localhost) and usually a **user gesture**, and may be denied inside an iframe.
- Always guard: `navigator.clipboard` can be `undefined`. Use `try/catch` so both a missing API and a rejected promise reach the same fallback.
- Legacy fallback: create a hidden `<textarea>`, `select()` it, `document.execCommand("copy")`, remove it. Deprecated, but still the only option in old browsers.
- State: `status` as a union of literal strings. Better than `copied` plus `error` booleans that can disagree.
- Timer: store the id in `useRef`, `clearTimeout` before setting a new one (so clicks restart the countdown), and clear it in a `useEffect` cleanup on unmount.
- Put it in a **custom hook** so the logic is reusable and the component stays tiny.
- Accessibility: keep the button name stable and announce the result in an `aria-live="polite"` region. Colour alone is not feedback.
- Testing: jsdom has no clipboard. Stub it with `Object.assign(navigator, { clipboard: { writeText: vi.fn() } })`.

## What to say in the interview
"I wrap it in a `useCopyToClipboard` hook with a status of idle, copied or failed. It tries `navigator.clipboard.writeText` inside a try/catch and falls back to a hidden textarea with `execCommand`. The reset timer lives in a ref, is cleared on every new copy, and is cleaned up on unmount. The UI shows the label from status and an `aria-live` region announces the result."

## Common mistakes
- Calling `navigator.clipboard.writeText` without a guard or `catch` (crashes on HTTP pages, in iframes or when permission is denied).
- Not clearing the previous timeout, so a second click resets the label too early.
- Forgetting cleanup, so `setState` runs after unmount.
- Showing "Copied!" before the promise resolves.
- Feedback that only changes colour.

## Common follow-up questions
- Why does the Clipboard API need HTTPS and a user gesture?
- How do you copy HTML or an image (`ClipboardItem`)?
- How would you test this in jsdom?
- How would you show the feedback as a toast instead?
