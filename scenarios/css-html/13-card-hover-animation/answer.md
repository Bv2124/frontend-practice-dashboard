# Card hover animation

**A hover animation is a CSS `transition` between a card's normal state and its `:hover` state, usually on `transform` and `box-shadow`.** It makes the UI feel responsive and tells the user the card is interactive.

## Analogy
A trampoline under the card: when you press (hover) it lifts smoothly and drops back softly, instead of teleporting.

## Key points
- The **`transition` goes on the base state**. If it is only on `:hover`, the card animates in but snaps back instantly.
- `transform: translateY(-6px)` lifts without touching the layout. `margin-top` would move neighbours and re-layout every frame.
- `box-shadow` is the classic depth cue; animating it repaints, so keep the card count modest or fade a pseudo-element's `opacity` instead.
- **Zoom inside a frame**: the wrapper has `overflow: hidden` and `border-radius`; the image scales inside it. `transform: scale()` never changes layout size.
- A slide-up panel starts clipped (translated out of the frame) and returns to `translateY(0)`.
- Keyboard parity: `:focus-within` on the card triggers the same styles when any child (a link) is focused. Pair with an outline on the focused link.
- `@media (hover: hover) and (pointer: fine)` keeps touch screens from showing a stuck hover after a tap.
- `prefers-reduced-motion`: remove transforms, keep a small non-motion cue (shadow or border colour).
- `will-change: transform` is rarely needed; use it only if profiling shows a problem.

## What to say in the interview
"I put a short transition on the base state for `transform` and `box-shadow`, and apply the lift, zoom and slide on `:hover` and `:focus-within`. I only animate transform and opacity-like properties, so no layout work happens. Hover rules are inside `@media (hover: hover)` and motion is removed for `prefers-reduced-motion`."

## Common mistakes
- Transition only declared inside `:hover`.
- Animating `width`, `height`, `margin` or `top` (layout thrash, neighbours jump).
- Forgetting `overflow: hidden`, so the zoomed image spills outside the card.
- No `:focus-within`, so keyboard users get nothing.
- A transition of `all`: surprising side effects and wasted work.
- Long durations (over 400ms) that make the UI feel slow.

## Common follow-up questions
- Why is `transition: all` discouraged? (It animates every property that changes, including ones you did not mean to.)
- How would you stagger the cards on page load? (`animation-delay` with `nth-child`, or a custom property `--i`.)
- How do you test hover on touch? (You do not: provide an alternative, e.g. the panel always visible on small screens.)
