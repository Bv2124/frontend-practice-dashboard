# Sticky footer

This page has very little content, so the footer floats in the middle of a tall screen. Make the footer **sit at the bottom of the viewport when the content is short**, and be **pushed down naturally when the content is long**.

## Requirements

| # | Requirement |
|---|---|
| 1 | Short content: the footer touches the bottom edge of the window. No empty white strip under it. |
| 2 | Long content: the footer comes after the content (it is not fixed and does not overlap anything). |
| 3 | The header keeps its natural height. The `main` area takes all the remaining space. |
| 4 | No JavaScript, no hard-coded pixel heights for the header or footer. |
| 5 | There must be no vertical scrollbar when the content is short. |

You can test requirement 2 by adding a lot of text inside `<main>` in `index.html`.

Edit `styles.css`. The HTML is already done.
