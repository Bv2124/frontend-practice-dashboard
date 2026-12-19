# Lazy-load images

A gallery shows 30 photos. Right now every `<img>` gets its `src` immediately, so the browser downloads all 30 images on page load even though only the first few are visible.

Build a `LazyImage` component that loads its image only when it is about to scroll into view.

## Requirements
1. `LazyImage` takes `src`, `alt`, `width` and `height`.
2. Until the image is near the viewport it renders **no `src`** (an empty frame with a "loading" placeholder).
3. Use an `IntersectionObserver` with `rootMargin: "200px"`, so loading starts 200 px **before** the image is visible.
4. The frame always reserves its space with the photo's aspect ratio, so nothing jumps when the image arrives (no layout shift).
5. When the image has loaded, fade it in (add the `loaded` class) and hide the placeholder.
6. The observer must fire **once** and then disconnect. Always clean up in the effect return.
7. Show a counter `Images requested: X of 30` so the learner can see it grow while scrolling.

## Expected behaviour
| Action | Result |
|---|---|
| Page load | only the first few photos (inside the viewport + 200px) have a `src`; counter is small |
| Scroll down the grid | more photos get a `src`, the counter grows |
| Scroll back up | nothing is requested again, photos stay loaded |

> In this exercise the photos are inline SVG data URLs so it works offline. Treat `src` as if it were a real network URL.
