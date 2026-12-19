# Specificity quiz

The page shows several lines of text. The stylesheet has conflicting colour rules. **Two parts.**

## Part 1: predict

For each case (1 to 7), read the rules in `styles.css` and **write down the colour** the text will have, with a one line reason, in the `PREDICTIONS` comment at the top of the file. Then look at the page to check yourself.

| Case | Topic |
|---|---|
| 1 | `#id` against a two class selector |
| 2 | Two rules with the same specificity |
| 3 | Inline style against an `#id` rule |
| 4 | Descendant selector against a lone class |
| 5 | `!important` against an `#id` |
| 6 | `:where()` against a plain class |
| 7 | An inherited colour against an element selector |

## Part 2: fix three losers

Under the marker `/* === Your fixes === */` add CSS so that:

| Fix | Element | Must look like |
|---|---|---|
| F1 | the "promo" link in the sidebar | green text |
| F2 | the primary button | blue background (`#2563eb`) with white text |
| F3 | the paragraph that has an inline `style="color: red"` | green text |

Rules for the fixes:

* Do **not** edit the HTML and do **not** edit the legacy rules above the marker.
* Use `!important` **only if there is no other way**, and write a comment saying why.
* Prefer raising specificity just enough (match the winning selector) over adding more ids.

Edit `styles.css`. The HTML is already done.
