# Lazy-load images

**Lazy loading delays downloading an image until the user is about to see it.** It saves bandwidth and makes the first load faster, because the browser only fetches what is near the viewport.

## Analogy
A **newspaper delivery**. You do not carry every page of next week's paper to the reader today. You deliver the page when they are about to turn to it.

## Key points
- An `<img>` with a `src` starts downloading immediately. Lazy loading means "no `src` until needed".
- Two ways:
  1. **Native**: `<img loading="lazy" ... />`. One attribute, the browser decides the distance. Best default.
  2. **`IntersectionObserver`**: you watch a wrapper and set `src` when `isIntersecting` is true. More control (custom distance, placeholders, fade in, background images).
- `IntersectionObserver` is asynchronous and cheap. It beats a `scroll` listener with `getBoundingClientRect`, which runs on every scroll event and forces layout.
- `rootMargin: "200px"` grows the observed area, so loading starts before the image is visible. The user never sees an empty frame.
- Reserve space with `width` and `height` attributes or CSS `aspect-ratio`, otherwise the page jumps when the image arrives. That jump is **CLS** (Cumulative Layout Shift).
- Observe once, then `disconnect()`. Loaded images stay loaded.
- Clean up the observer in the effect return, or you leak observers.
- **Never lazy-load the LCP image** (the hero). It delays the main content. Give it `fetchpriority="high"` instead.
- Also helpful: `srcset` and `sizes` (right size per screen), modern formats (WebP, AVIF), `decoding="async"`, and a CDN.

## What to say in the interview
"First choice is native `loading=\"lazy\"` with width and height set. When I need more control I wrap the image in a frame with a fixed aspect ratio and observe it with an `IntersectionObserver` using a 200 px root margin. When it intersects I set the `src`, disconnect the observer and fade the image in. I never lazy-load the hero image because it is usually the LCP element."

## Common mistakes
- Lazy-loading above-the-fold images, which makes LCP worse.
- No reserved size, which causes layout shift.
- Forgetting `disconnect()` or the cleanup function.
- Using a scroll event listener and measuring on every event.
- Setting `rootMargin: 0`, so the user scrolls and sees an empty box.
- Not handling browsers or tests without `IntersectionObserver` (fall back to loading immediately).

## Common follow-up questions
- What is the difference between `loading="lazy"` and an IntersectionObserver solution?
- How do you lazy-load background images set in CSS?
- How do `srcset` and `sizes` work, and when do you use `<picture>`?
- How would you lazy-load images inside a virtualised list?
