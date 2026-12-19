# Responsive hamburger menu

A site header has a logo and four links. Make it **responsive**:

* On **narrow screens** (below 768px) the links are hidden behind a hamburger button. Pressing the button opens a vertical menu under the header, and the three bars turn into an X.
* On **wide screens** (768px and up) the button disappears and the links sit in a row on the right.

A small script (`index.js`, already written) toggles `aria-expanded` on the button when it is clicked, and closes the menu with the Escape key. **You write the CSS.**

## Requirements

| # | Requirement |
|---|---|
| 1 | Mobile first: base styles are for small screens, one `min-width` media query handles desktop. |
| 2 | Mobile closed: only logo and hamburger button show, menu is hidden. |
| 3 | Mobile open (`aria-expanded="true"`): links are stacked full width under the header, each a comfortable 48px tap target. |
| 4 | The hamburger icon is drawn with CSS only (a span plus two pseudo-elements) and animates to an X when open. |
| 5 | Desktop: no button, links in a horizontal row, hover underline, no JS dependence. |
| 6 | The button has a visible `:focus-visible` outline, and the animation respects `prefers-reduced-motion`. |
| 7 | Resize the window: the layout switches without reloading and a menu left open on mobile does not break the desktop view. |

Edit `styles.css`. The HTML and JS are already done.
