# position: relative / absolute / fixed / sticky demo

The page already contains four demo areas and a "Back to top" button. Use the four non-static `position` values so that each demo behaves as described.

| Demo | Element | Required behaviour |
|---|---|---|
| 1. relative | `.nudge` | Shifted 12px down and 20px right of where it would normally be. The text after it must **not** move (its original space stays reserved). |
| 2. absolute | `.badge` inside `.card` | Pinned to the top right corner of the card (8px from the top and the right edge). It must stay inside the card, not jump to the page corner. |
| 3. sticky | `.sticky-title` | While you scroll the grey `.scroll-area`, the title sticks to the top of that area. |
| 4. fixed | `.back-to-top` | Always visible in the bottom right corner of the **viewport** (16px from each edge), even while scrolling. |

Rules:
* Edit `styles.css` only. The HTML is done.
* No JavaScript.
* The badge must not push the card text around (take it out of the flow).

Scroll the page and the grey area to see the behaviour.
