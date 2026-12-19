# Sticky header

The page is a long article with a site header at the top. Make the **header stay visible at the top of the viewport while the user scrolls**, and make it behave well.

## Requirements

| # | Requirement |
|---|---|
| 1 | The header sticks to the top of the viewport while scrolling (use `position: sticky`, not `fixed`). |
| 2 | Content scrolls **underneath** the header, never on top of it (stacking order and an opaque or blurred background). |
| 3 | A soft shadow or bottom border separates the header from the content. |
| 4 | The nav links in the header are anchors (`#intro`, `#layout`, `#tips`). When clicked, the section heading must **not** hide behind the header. |
| 5 | The header must not take layout space away from the first section (no manual padding hacks on `body`). |

Edit `styles.css`. The HTML is already done.
