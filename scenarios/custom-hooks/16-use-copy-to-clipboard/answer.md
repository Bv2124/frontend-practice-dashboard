# useCopyToClipboard

**`useCopyToClipboard` wraps the asynchronous Clipboard API behind a tiny `copy(text)` function plus `copied` and `error` state.** It feature-detects the API, falls back for old browsers and resets the "copied" flag on a timer.

## Analogy
It is a **photocopier with a "Done" light**. You put the page in (`copy(text)`), the light turns on (`copied`), and a few seconds later it switches itself off. If the machine jams, a separate error lamp lights up (`error`) instead of the machine exploding.

## Key points
- `navigator.clipboard.writeText(text)` returns a **Promise**. It needs a **secure context** (HTTPS or localhost) and usually a user gesture such as a click.
- **Feature detect**, never assume: `typeof navigator !== "undefined" && navigator.clipboard?.writeText`.
- Fallback: hidden `<textarea>`, `select()`, `document.execCommand("copy")`, remove the element. `execCommand` is deprecated but still the only option on some insecure pages.
- Wrap in `try/catch`: permission denied rejects the promise. Store the error and resolve `false`, so callers never need their own try/catch.
- `copied` auto-resets with `setTimeout`. Keep the timer id in a **ref**, clear the previous timer before starting a new one, and clear it on unmount.
- `useCallback` makes `copy` stable so it is safe in effects and memoised children.
- State updates after unmount are avoided by clearing the timer, and a copy that finishes after unmount is harmless.
- Accessibility: announce the change with `aria-live="polite"` and do not rely on colour only.

## What to say in the interview
"The hook exposes `copy`, `copied` and `error`. `copy` is async and uses `navigator.clipboard.writeText` when it exists. Otherwise it falls back to a hidden textarea and `execCommand`. Errors are caught and stored, so the function never throws. A ref holds the reset timer so rapid copies restart it, and an effect cleanup clears it on unmount. I guard every browser API so it also renders on the server and in tests."

## Common mistakes
- Calling `navigator.clipboard.writeText` unguarded: it is `undefined` on HTTP pages, so you get a TypeError.
- Not awaiting the promise and showing "Copied!" even when the browser rejected it.
- Multiple overlapping `setTimeout`s that flip `copied` back too early.
- Forgetting to remove the temporary textarea in the fallback.
- Using the clipboard outside a user gesture (e.g. on page load): browsers block it.

## Common follow-up questions
- How do you copy images or HTML (`ClipboardItem`)?
- How do you read the clipboard and ask for permission?
- How would you show a toast instead of changing the button label?
- How do you test it when jsdom has no clipboard (mock `navigator.clipboard`)?
