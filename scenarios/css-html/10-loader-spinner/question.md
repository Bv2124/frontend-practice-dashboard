# Loader spinner

Build three loading indicators using **only CSS animations**. No images, no GIFs, no JavaScript.

## Requirements

| # | Loader | Description |
|---|---|---|
| 1 | Ring | A 48px circle outline, grey ring with one blue quarter, rotating forever at a steady speed. |
| 2 | Dots | Three 12px dots in a row that bounce up and down one after another (staggered by 150ms). |
| 3 | Bar | A 200px wide, 6px tall track with a blue segment that sweeps left to right forever (indeterminate progress). |

Also:

| # | Requirement |
|---|---|
| 4 | Only `transform` and `opacity` are animated (smooth, cheap). |
| 5 | Users who prefer reduced motion see a **calm** fallback: the ring stops rotating but a slow pulse keeps it recognisable, or a static visible state. |
| 6 | Each loader has `role="status"` and an accessible name in the HTML (already done); keep a visually hidden text for screen readers working (`.sr-only`). |

Edit `styles.css`. The HTML is already done.
