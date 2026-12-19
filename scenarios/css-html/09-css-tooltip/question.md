# CSS tooltip

Build a **tooltip with only CSS**. The text comes from a `data-tooltip` attribute in the HTML, so there is no extra markup to maintain.

## Requirements

| # | Requirement |
|---|---|
| 1 | Hovering **or keyboard focusing** an element with `data-tooltip` shows the tooltip. |
| 2 | The tooltip is a dark rounded bubble with light text, centred above the element by default. |
| 3 | A small arrow connects the bubble to the element. |
| 4 | `data-position="bottom"`, `"left"` and `"right"` place it on the other sides. |
| 5 | It fades in (150ms) and never blocks the mouse (the cursor can move past it). |
| 6 | The bubble does not wrap into a tall narrow column: single line, `white-space: nowrap`, with a maximum width and wrapping allowed for long text in the last demo. |
| 7 | The tooltip text is **not** injected as real DOM, so say in your answer how a screen reader gets it (hint: `aria-label` or `aria-describedby`). |

Edit `styles.css`. The HTML is already done.
