# box-sizing

The page has a row of three "columns", each `width: 33.33%` with `padding: 16px` and a `4px` border. At the moment the third column wraps to the next line or overflows, because the box is wider than 33.33%.

Fix the layout so that the three columns sit on one line, exactly filling the row, **without changing the widths, paddings or borders**.

| Check | Expected |
|---|---|
| Three `.col` boxes in the row | They fit on one line, no horizontal scrollbar |
| Total width of one `.col` | Exactly 33.33% of the row (padding and border included) |
| `.demo-content` (a box with `width: 200px`, `padding: 20px`) | Stays `200px` wide in total |
| Headings, paragraphs, buttons | Also use the same sizing model (apply it globally, including pseudo elements) |

Edit `styles.css`. The HTML is done.

Bonus: explain in one sentence why `width: 100%` plus `padding` overflows its parent by default.
