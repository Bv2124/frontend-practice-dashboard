# Pure CSS accordion with details

Build a good looking FAQ accordion that works **with no JavaScript**. The markup uses the native `<details>` and `<summary>` elements. You style it.

## Requirements

| # | Requirement |
|---|---|
| 1 | Each question (`summary`) looks like a card header: padding, border, pointer cursor, full width. |
| 2 | The browser's default triangle is hidden and replaced by a **plus icon** on the right made with `::after`. |
| 3 | When an item is open, the icon turns into a **minus** (or rotates) and the item gets a highlighted border. |
| 4 | The answer panel has padding and a divider line above the text. |
| 5 | Keyboard users can see where they are: a clear `:focus-visible` outline on the summary. |
| 6 | Only one item can be open at a time (the HTML already uses the `name="faq"` attribute, check that it works). |
| 7 | The open animation is a short fade in of the answer text, disabled for `prefers-reduced-motion`. |

Edit `styles.css`. The HTML is already done.
