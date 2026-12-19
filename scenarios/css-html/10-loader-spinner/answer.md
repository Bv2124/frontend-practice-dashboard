# Loader spinner

**A CSS loader is an element with an infinitely repeating `@keyframes` animation, typically rotating or moving a shape with `transform`.** It gives instant, dependency-free feedback while data loads.

## Analogy
A hamster wheel: the wheel (element) turns at a steady speed forever; the only choices are the size of the wheel, its speed and how many hamsters (dots) follow each other.

## Key points
- `@keyframes name { from {} to {} }` defines the motion. `animation: name 0.8s linear infinite` plays it.
- **`linear`** keeps rotation even. The default `ease` would pulse the speed on every turn.
- **Ring spinner**: a circle with a visible border on one side only (`border-top-color`). Rotating it makes the coloured side travel around.
- **Staggered dots**: same animation, different `animation-delay`. Wave effects are just delays.
- **Indeterminate bar**: the moving child is clipped by `overflow: hidden` on the parent.
- Animate `transform` and `opacity` only: they run on the GPU compositor and do not force layout or paint. Avoid animating `width`, `height`, `top`, `left`.
- Use `@media (prefers-reduced-motion: reduce)` to slow or stop motion.
- Accessibility: `role="status"` (a polite live region) plus a text such as "Loading" in a `.sr-only` element, because the circle itself has no meaning for a screen reader. Add `aria-busy="true"` to the region that is loading.
- Skip the spinner for loads under about 300ms. A flash of spinner feels slower than nothing.

## What to say in the interview
"I build the ring with a bordered circle where only one side is coloured and rotate it with a `linear infinite` keyframe animation. I only animate `transform` and `opacity` so it stays smooth even when the main thread is busy. I add `role=status` with visually hidden text, and a reduced-motion fallback."

## Common mistakes
- Using `ease` timing (the spinner pulses).
- Animating `left` or `width` (layout thrash, janky).
- Forgetting `box-sizing: border-box`, so the ring is bigger than expected.
- No accessible text, so screen reader users hear nothing.
- Ignoring reduced motion.
- Spinner that never gets removed because it relies on a state the app forgot to clear.

## Common follow-up questions
- Why does a transform animation stay smooth even when JavaScript is busy? (The compositor thread handles it independently.)
- How would you show a skeleton instead? (See the skeleton shimmer scenario: better for content shaped loading.)
- How do you pause the animation? (`animation-play-state: paused`.)
