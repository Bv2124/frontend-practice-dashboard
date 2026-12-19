# Skeleton shimmer

**A skeleton screen is a grey placeholder in the shape of the final content, often with a moving highlight (shimmer), shown while data loads.** It tells the user what is coming and reduces perceived waiting time compared with a spinner.

## Analogy
The chalk outline of a layout before the furniture arrives: you can already see where the sofa and table will go.

## Key points
- One reusable class (`.skeleton`) plus modifiers for shape (`-avatar`, `-line`) keeps the CSS tiny.
- Shimmer is a **gradient wider than the element** (`background-size: 200% 100%`) whose `background-position` is animated, so the highlight slides across.
- Because every block shares the same animation and gradient size, they sweep roughly in sync. For perfect sync across different widths use `background-attachment: fixed` or one overlay.
- **Match dimensions** of the real content to avoid layout shift (CLS). A skeleton that is 20px shorter causes a visible jump when data arrives.
- Colours in variables: `--sk-base`, `--sk-highlight`. Dark mode just changes two values.
- `background-position` animation triggers repaints (not layout). A cheaper variant animates `transform: translateX` on a `::after` overlay clipped by `overflow: hidden`.
- Accessibility: `aria-busy="true"` on the container, `aria-hidden="true"` on decorative blocks, and a polite live region (or visually hidden "Loading") if needed.
- Skeletons suit content shaped loads (lists, cards, articles). Spinners suit short, unknown shaped actions (button submit).

## What to say in the interview
"I make a `.skeleton` class with a three stop linear gradient at `background-size: 200%` and animate `background-position` with a linear infinite keyframe. I size the blocks like the real content to prevent layout shift, keep colours in CSS variables, add `aria-busy`, and turn the animation off for reduced motion. If performance matters I would move the shimmer to a transformed overlay."

## Common mistakes
- Skeleton sizes that differ from the real content, causing layout shift.
- Animating `background-position` with `ease` (the shimmer pauses at each end). Use `linear`.
- Forgetting `background-size` bigger than 100%, so there is nothing to slide.
- Skeletons for everything including tiny actions.
- Leaving them for ever: always give an error state and an empty state.
- Announcing 20 "loading" blocks to screen readers.

## Common follow-up questions
- Skeleton or spinner? (Skeleton for page or list loads, spinner for short unknown waits.)
- How do you show the skeleton only if loading takes longer than ~200ms? (Delay rendering it, so quick loads show no flash.)
- How would you implement it in React? (A `Skeleton` component, show it while `isLoading`, keep identical wrapper dimensions.)
