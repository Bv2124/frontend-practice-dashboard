# Textarea character counter

**A character counter is derived state: the text is the single source of truth and every number on screen is calculated from it.** The interesting parts are counting correctly, a soft limit and accessible feedback.

## Analogy
Think of a **fuel gauge**. The tank (the text) is the only real thing. The gauge reading, the low fuel light and the "empty" warning are all just ways of reading the tank. You never store the light separately.

## Key points
- Controlled textarea: `value={text}` and `onChange={e => setText(e.target.value)}`.
- Derived values: `length`, `remaining = LIMIT - length`, `words`, and a `tone` (`"ok" | "warn" | "over"`). None of them is state.
- **Counting**: `text.length` counts UTF-16 code units, so `"😀".length === 2`. `Array.from(text).length` (or `[...text].length`) counts code points. For perfect results with combined emoji use `Intl.Segmenter` with `granularity: "grapheme"`.
- **Soft limit vs `maxLength`**: `maxLength` silently drops characters, which is bad when pasting. A soft limit lets users edit, shows how far over they are and blocks submission.
- Map `tone` to a CSS class. Keep thresholds as named constants (`LIMIT`, `WARN_AT`).
- Words: `text.trim().split(/\s+/).filter(Boolean).length`. The `filter(Boolean)` handles the empty string case (`"".split(/\s+/)` gives `[""]`).
- A11y: `aria-describedby` points at the counter, `aria-invalid` when over, and a **polite live region that only speaks near the limit**. Announcing every keystroke is noisy.
- Resetting after Post is just `setText("")` because the field is controlled.

## What to say in the interview
"The textarea is controlled and the text is my only state. Remaining characters, word count and the warning or over tone are derived each render. I count with `Array.from` so emoji count as one, and I would use `Intl.Segmenter` if grapheme accuracy mattered. I chose a soft limit instead of `maxLength` so pasting is not silently truncated; the Post button is disabled when empty or over. For accessibility the counter is linked with `aria-describedby`, the field gets `aria-invalid`, and a live region speaks only when 20 or fewer characters remain."

## Common mistakes
- Storing `count` in state and updating it in `onChange` (duplicate source of truth).
- Using `.length` and double counting emoji.
- Hard `maxLength` that truncates pasted text without telling the user.
- Counting an empty string as one word.
- Announcing the counter on every keystroke to screen readers.

## Common follow-up questions
- How do you count graphemes correctly?
- How do you auto-resize the textarea?
- How would you debounce a server-side check on the text?
- How would you share this counter as a reusable component?
