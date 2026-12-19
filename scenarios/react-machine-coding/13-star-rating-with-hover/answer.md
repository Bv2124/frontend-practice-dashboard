# Star rating with hover

**A star rating is a controlled component with a temporary "preview" state layered on top of the saved value.** The stars shown are `hovered || value`.

## Analogy
Trying on a jacket in a shop: while you look in the mirror you see the preview (hover), but the jacket on the rack (the saved value) does not change until you buy it (click).

## Key points
- Two kinds of state: the **saved value** (owned by the parent through `value` / `onChange`) and the **hover preview** (local to the component, because no parent cares about it).
- Derived: `shown = hovered || value`. A star is filled when `n <= shown`.
- `onMouseEnter` on each star sets the preview; `onMouseLeave` on the **container** clears it (not on each star, which would flicker between stars).
- Toggle off: clicking the saved value again calls `onChange(0)`.
- Controlled pattern: the component never stores the saved value itself, so the parent can reset, validate or persist it.
- Accessibility: real buttons (focusable, Enter and Space work), `aria-label` per star, `onFocus`/`onBlur` mirror hover for keyboard users, an `aria-live` text states the value. The fancier pattern is a `radiogroup` with arrow keys.
- `readOnly`: disable the buttons and skip handlers so the same component can display averages.

## What to say in the interview
"The component is controlled: the parent passes `value` and `onChange`. Inside I keep only a `hovered` preview. The stars shown are hovered or value, and each star is filled when its number is less than or equal to that. Mouse leave on the container clears the preview. I use buttons with labels so keyboard and screen reader users can use it, and I mirror focus to hover. Reusing it with `readOnly` displays an average."

## Common mistakes
- Storing the saved value inside the component, so the parent cannot control it.
- Attaching `onMouseLeave` to each star, which resets the preview between stars.
- Using `div`/`span` with `onClick` (no keyboard access).
- Mutating an array of star objects in state instead of deriving the fill from numbers.
- Off by one errors: mixing the 0 based map index and the 1 based star number.
- Storing `shown` in state (it is derived).

## Common follow-up questions
- Half stars and decimals?
- Radio group semantics and arrow keys?
- Optimistic update when saving the rating to a server?
- How would you test hover with React Testing Library?
