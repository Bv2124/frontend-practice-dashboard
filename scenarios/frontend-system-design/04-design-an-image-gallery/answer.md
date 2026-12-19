# Design an image gallery

**An image gallery is an image delivery pipeline (right size, right format, from a CDN) plus a virtualised layout and an accessible lightbox driven by URL state.** Most of the work is controlling bytes and layout shift; the UI components are small.

## Analogy
A **museum**. Only a few rooms are lit at a time (virtualisation), each painting has an empty frame of the right size on the wall before the picture arrives (reserved aspect ratio), and visitors get a pocket guide size print first and the huge original only when they step up close (responsive images and the lightbox).

## Image delivery

- Store the **original** once. Serve **variants** through an image CDN or resizing service (`/img/981?w=320&fmt=avif`), cached at the edge.
- Formats: **AVIF** first, **WebP** fallback, JPEG last, picked with `<picture>` or content negotiation (`Accept` header).
- Responsive sizes: `srcset` with width descriptors and an accurate `sizes` attribute, so the browser picks the smallest sufficient image for the viewport and device pixel ratio.
- Generate a tiny **blur placeholder** (20 px wide, base64 inline, or a BlurHash/ThumbHash string in the API) and the dominant colour.
- Immutable URLs (content hash in the URL) with `Cache-Control: public, max-age=31536000, immutable`.
- Strip EXIF location data from public variants (privacy).

```html
<img
  src="/img/981?w=320&fmt=jpg"
  srcset="/img/981?w=320&fmt=avif 320w, /img/981?w=640&fmt=avif 640w, /img/981?w=960&fmt=avif 960w"
  sizes="(min-width: 1024px) 25vw, (min-width: 600px) 33vw, 50vw"
  width="320" height="240"
  loading="lazy" decoding="async"
  alt="Sunset over the harbour"
/>
```

`width` and `height` (or CSS `aspect-ratio`) let the browser reserve space before the bytes arrive: no layout shift. Use `fetchpriority="high"` and no lazy loading for the first row (the LCP candidates).

## API shape

```
GET /api/albums/42/photos?limit=60&cursor=...
{
  "items": [
    { "id": "981", "w": 4000, "h": 3000, "blurhash": "LKO2?U%2Tw=w]~RBVZRi};RPxuwH",
      "alt": "Sunset over the harbour", "src": "https://cdn.example.com/img/981" }
  ],
  "nextCursor": "...",
  "total": 5000
}
```

The API returns **width and height for every photo**, which is what makes a no-shift layout possible. `total` lets the scrollbar and "photo 981 of 5000" work.

## Architecture

```mermaid
flowchart TD
  URL[URL state: album, photo id] --> G[Gallery page]
  G --> D[Photos query cursor pages]
  D --> L[Layout engine]
  L --> V[Virtual rows]
  V --> T[Thumbnail components]
  T -->|click| URL
  URL -->|photo param| LB[Lightbox dialog]
  LB --> P[Preload next and previous]
  LB --> CDN[Image CDN]
  T --> CDN
```

**Component tree**

```
<AlbumPage>
  <Toolbar />                     sort, size slider, select mode
  <VirtualGrid>                   windowed rows
    <Thumbnail />                 <button> wrapping <img>, memoised
  <Lightbox />                    rendered in a portal, role="dialog" aria-modal
    <LightboxImage />             zoom and pan
    <LightboxControls />          prev, next, close, caption
  <SelectionBar />                visible when something is selected
```

## State

| State | Where | Notes |
|---|---|---|
| Photo list pages | Server cache (TanStack Query infinite query) | Cursor paging |
| Open photo id | **URL** (`?photo=981`) | Deep link, Back closes the lightbox |
| Selected ids | Local state (Set) | Not worth persisting |
| Zoom and pan | Local to the lightbox | Reset on photo change |

The URL is the single source of truth for "which photo is open". Opening pushes a history entry, closing pops it, so the browser Back button closes the lightbox as users expect.

## Layout and virtualisation

- **Uniform grid** (square crops): simplest, fixed row height, trivial to virtualise.
- **Justified rows** (Flickr style): compute rows from the aspect ratios so each row has the same height and fills the width. Row height is known up front, so windowing by row works. Run the algorithm once per width change and memoise.
- **Masonry**: columns of variable height. Compute column heights from `w` and `h` (no waiting for images), absolutely position items; virtualise by column offset. CSS `grid-template-rows: masonry` is not widely available yet, so do it in JS.
- Virtualise by row (TanStack Virtual or react-window): render visible rows plus overscan of 2 to 3 rows; unmount the rest so memory stays flat. For a 5,000 photo album that keeps about 50 `<img>` elements alive.
- Cancel decoding of far-away images by unmounting; `loading="lazy"` is the fallback for non-virtualised lists.

## Loading and preloading rules

1. First row: eager, high priority. Everything else: lazy.
2. Show the blur placeholder, fade the real image in when `onLoad` fires (skip the animation under `prefers-reduced-motion`).
3. Scrolling fast: delay starting requests until scroll velocity drops (otherwise you download thumbnails nobody sees).
4. Lightbox: when photo N opens, load the medium variant first, then the large one; preload N+1 and N-1 with `new Image().src = ...` (or `<link rel="preload" as="image">`).
5. Limit parallel fetches; HTTP/2 or HTTP/3 multiplexing helps, but do not start 200 at once.
6. On `onError`, show a placeholder with a Retry button using a cache-busting query once.

## Lightbox behaviour and accessibility

- Element: `role="dialog"`, `aria-modal="true"`, labelled by the caption, or use the native `<dialog>` with `showModal()` (focus trap and Escape for free, background becomes inert).
- **Focus management**: move focus to the dialog on open, trap it inside, return focus to the thumbnail that opened it on close.
- Keyboard: Left and Right arrows, Escape closes, Home and End jump, `+` and `-` zoom.
- Touch: swipe for next and previous, double tap or pinch to zoom (Pointer Events, `touch-action: none` on the image), swipe down to close.
- Every image has meaningful `alt` text (from the author or a generated caption); decorative thumbnails in a labelled list use `alt=""` only when the caption is already present.
- Thumbnails are `<button>` elements (not clickable divs); the grid has a heading and `aria-label` such as "Album photos, 5000 items".
- Lock page scroll while the dialog is open (without a layout jump: compensate the scrollbar width).
- Announce position: "Photo 981 of 5000" in a polite live region.

## Selection and bulk actions
Shift-click selects a range, Ctrl or Cmd-click toggles; a `Set<string>` of ids in state. Bulk delete is optimistic with an undo toast; bulk download is done by the server as a zip (do not zip 500 photos in the browser).

## Trade-offs

| Decision | Pros | Cons |
|---|---|---|
| Image CDN with on-the-fly sizes | Minimal storage, flexible | Cost, cold-cache latency, need allow-listed sizes |
| AVIF | Smallest files | Slower to encode, older browser fallback needed |
| Virtualise | Flat memory, fast | Complexity, no find-in-page for photo names |
| Justified layout | Beautiful rows | Relayout on resize, last row special-cased |
| URL-driven lightbox | Deep links, Back works | Need care to avoid history spam when paging through photos (use `replace` for next and previous) |
| Blurhash | Great perceived speed | Extra bytes in the API, decode cost |

## Key points
- Bytes first: responsive `srcset`, AVIF and WebP, CDN, immutable caching.
- Reserve space with width and height from the API: zero layout shift.
- Virtualise rows; layout is computed from aspect ratios, not from loaded images.
- The URL owns the lightbox state; Back closes it.
- Lightbox is a proper dialog: focus trap, keyboard, restore focus.
- Preload neighbours; never preload the whole album.

## What to say in the interview
"I would start with delivery: an image CDN producing responsive AVIF and WebP variants with immutable cache headers, and the API returning width, height and a blur placeholder for each photo. That lets me compute a justified or masonry layout up front, virtualise by row so only about 50 images are ever mounted, and avoid any layout shift. The open photo lives in the URL so links are shareable and Back closes the lightbox. The lightbox is a real dialog with focus trapping, arrow key navigation, swipe and zoom, and it preloads the neighbouring photos. The trade-off is complexity in the layout and virtualisation code in exchange for a fast, low-memory experience."

## Common mistakes
- Serving the full resolution original as the thumbnail.
- Images without dimensions, causing layout shift and janky scrolling.
- Lazy-loading the LCP image.
- Keeping thousands of `<img>` elements in the DOM.
- Lightbox without a focus trap, Escape key or focus restore.
- Storing the open photo only in component state, so there is no deep link.
- Pushing a history entry for each next and previous click.
- Missing or useless `alt` text.

## Common follow-up questions
- How would you build upload with drag and drop, progress and resumable chunks?
- How would you compute a masonry layout and virtualise it?
- How would you implement pinch zoom and pan with Pointer Events?
- How would you handle very large images (gigapixel, tiles)?
- How would you measure and enforce an image performance budget?
