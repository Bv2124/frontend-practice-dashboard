# Design an image gallery

Design the **photo gallery of a photo-sharing site**. A user opens an album with 5,000 photos. They see a grid of thumbnails, can scroll quickly through it, click a photo to open a full screen viewer (lightbox) with next and previous, and share a link to a single photo.

You have about 45 minutes.

## Requirements

**Functional**
- Responsive grid or justified rows of thumbnails, with infinite scroll or pagination.
- Lightbox: open, close, next and previous (keyboard, buttons, swipe), zoom, caption and metadata.
- Deep link to a photo (`/album/42?photo=981`) that opens the lightbox directly.
- Optional: select multiple photos, download, delete.
- Loading placeholders, error placeholder for a broken image.

**Non-functional**
- Largest Contentful Paint under 2.5 s on a 4G phone; no layout shift as images load.
- Fast scrolling through thousands of thumbnails without running out of memory.
- Data savings: a phone should not download desktop-size images.
- Accessible: keyboard, screen readers, reduced motion.

## What to cover

1. Image delivery: formats, sizes, CDN, placeholders.
2. Layout and virtualisation strategy.
3. Component tree and state (lightbox, selection, URL).
4. Lazy loading and preloading rules.
5. Lightbox interaction and accessibility.
6. API shape and caching.
7. Trade-offs.

## Example scenarios

| Situation | Expected behaviour |
|---|---|
| Album opens on a phone | The first screen of thumbnails loads at about 200 px wide, in AVIF or WebP |
| User flings the scroll to photo 3,000 | Photos far away are not rendered, scrolled-past ones are unmounted |
| User opens photo 981 and presses the Right arrow | Photo 982 shows instantly because it was preloaded |
| User shares `?photo=981` | The recipient lands on the grid with the lightbox open on that photo |
| An image fails to load | A neutral placeholder with a retry button replaces it, layout does not shift |
