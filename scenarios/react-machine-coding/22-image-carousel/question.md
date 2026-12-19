# Image carousel

Build an auto-playing carousel. The "images" are five colourful gradient slides defined in code (no external image URLs).

## Requirements
1. Show **one** slide at a time with its title (`Slide 1 of 5: Sunrise` and so on).
2. **Previous** and **Next** buttons. Next on the last slide wraps to the first; Previous on the first wraps to the last.
3. A row of dot buttons, one per slide. Clicking a dot jumps to that slide. The active dot is visually different and has `aria-current="true"`.
4. **Autoplay**: advance automatically every 3 seconds. A **Pause / Play** button toggles it. Autoplay is also paused while the mouse is over the carousel.
5. Any manual navigation restarts the 3 second countdown.
6. Left and Right arrow keys navigate when the carousel has focus.
7. Smooth sliding animation (CSS transition). Timers are cleaned up on unmount.
8. Accessible: `role="region"`, `aria-roledescription="carousel"`, a label, and hidden slides are `aria-hidden`.

## Acceptance checklist
- [ ] Slide 1 is shown first and the first dot is active.
- [ ] **Next** x5 returns to slide 1 (wraps). **Previous** from slide 1 goes to slide 5.
- [ ] Clicking dot 3 shows slide 3.
- [ ] Without touching anything, the slide changes after about 3 seconds.
- [ ] **Pause** stops it; the button changes to **Play**.
- [ ] Hovering the carousel stops autoplay; moving the mouse away resumes it.
- [ ] Clicking **Next** just before the timer fires does not cause a double jump.
- [ ] Focus the carousel (Tab) and press ArrowRight / ArrowLeft to move.
