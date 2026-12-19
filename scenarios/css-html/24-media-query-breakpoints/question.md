# Media query breakpoints

Make the page responsive using a **mobile first** approach with three layouts. The HTML is done; edit `styles.css`.

| Viewport width | Layout |
|---|---|
| below `640px` (base, no media query) | Header menu stacked vertically; cards in **1 column**; sidebar **hidden**; base font `1rem` |
| `640px` and up | Header menu in a **row**; cards in **2 columns** |
| `1024px` and up | Cards in **3 columns**; **sidebar visible** to the right of the cards (page is a 2 column grid: content and a `220px` sidebar); page max width `1100px` |

Extra requirements:

| Query | What to do |
|---|---|
| `@media (hover: hover)` | The card lifts (`translateY(-4px)`) on hover only for devices that really hover (not touch) |
| `@media (prefers-reduced-motion: reduce)` | Remove the card transition |
| `@media print` | Hide the header menu and the sidebar |

Rules:
* Use `min-width` queries in ascending order. No `max-width` queries for layout.
* Do not use JavaScript.
* Resize the preview to check the three layouts.
