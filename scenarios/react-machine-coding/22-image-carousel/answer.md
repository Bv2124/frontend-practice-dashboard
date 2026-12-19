# Image carousel

**A carousel is one `index` in state; the slides sit side by side in a track that is shifted with CSS `translateX`.** Autoplay is an effect with a timeout that is cleaned up and restarted whenever the index changes.

## Analogy
Think of a **film strip behind a window**. All frames exist in a row; you only move the strip so a different frame lines up with the window. The autoplay is a bored cinema operator who winds the strip every 3 seconds, unless you are holding it (hover) or told him to stop (pause).

## Key points
- State: `index`, `playing`, `hovered`. Everything else is derived from `slides.length`.
- Wrap-around with modulo: next `(i + 1) % n`, prev `(i - 1 + n) % n` (the `+ n` avoids negative results).
- Rendering all slides and translating the track gives a free CSS transition; conditional rendering of one slide cannot animate.
- Autoplay with **`setTimeout` in an effect depending on `[index, playing, hovered]`**: every index change cleans up the old timer and starts a new one, so manual clicks restart the countdown and a double jump is impossible.
- The cleanup `clearTimeout` is mandatory (StrictMode runs effects twice in dev).
- Use functional updates `setIndex((i) => ...)` inside the timer to avoid stale values.
- Accessibility: `role="region"`, `aria-roledescription="carousel"`, labelled controls, `aria-current` on the active dot, `aria-hidden` for off-screen slides, keyboard arrows, a real pause button (WCAG requires a way to stop moving content).
- Respect `prefers-reduced-motion` in CSS.

## What to say in the interview
"The state is just the current index. I render every slide in a flex track and translate it by index times 100 percent, so the animation is pure CSS. Next and previous use modulo to wrap. Autoplay is a timeout in an effect that depends on the index, playing and hover, with a cleanup, so any navigation restarts the timer and nothing leaks. I add pause, keyboard arrows and the carousel ARIA attributes. For lots of images I would lazy load only the neighbours."

## Common mistakes
- `setInterval` with a stale `index` closure, so autoplay is stuck on slide 2.
- No cleanup: after a few clicks several timers advance the slide at once.
- Negative modulo (`(0 - 1) % 5 === -1`).
- Rendering only the current slide, which makes a slide animation impossible.
- Autoplay with no way to pause it.

## Common follow-up questions
- How would you add swipe gestures?
- How would you lazy load the images?
- How would you build a seamless infinite loop?
