# Text ellipsis truncation (single and multi line)

The page has three truncation cases. Style them so long text is cut with an ellipsis `...` and the layout does not break.

| Case | Selector | Requirement |
|---|---|---|
| 1. Single line | `.title` | One line only, cut with an ellipsis. The box is `280px` wide. |
| 2. Multi line | `.excerpt` | Show at most **3 lines**, then an ellipsis. |
| 3. In a flex row | `.row .name` | A row with an avatar, a name and a button. The name must be cut with an ellipsis when it is too long; the avatar and button must keep their size. |
| Bonus | `.excerpt:hover` | Reveal the full text on hover (remove the clamp). |

Rules:
* Edit `styles.css` only. The HTML is done.
* No JavaScript.
* The full text must stay in the DOM (do not cut it with JS).

Use the three long strings in the HTML to test. Resize the preview to see the ellipsis move.
