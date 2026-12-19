# Card hover animation

Three product-style cards sit in a row. Give them a **polished hover animation**.

## Requirements

| # | Requirement |
|---|---|
| 1 | On hover the card **lifts** 6px and its shadow becomes larger and softer. |
| 2 | The picture inside **zooms** slightly (scale 1.08) while staying clipped inside its frame (the card size must not change). |
| 3 | A "View details" panel **slides up** from the bottom of the picture on hover. |
| 4 | All motion lasts about 250ms and eases in and out; it also animates **back** when the mouse leaves. |
| 5 | Keyboard users get the same effect when the link inside the card is focused (`:focus-within`), plus a visible focus ring. |
| 6 | Hover effects only apply on devices that can hover (`@media (hover: hover)`), so touch screens do not get a stuck hover. |
| 7 | `prefers-reduced-motion`: no movement, only a colour or shadow change. |
| 8 | Only `transform`, `opacity` and `box-shadow` are animated. Never `margin`, `top` or `width`. |

Edit `styles.css`. The HTML is already done.
