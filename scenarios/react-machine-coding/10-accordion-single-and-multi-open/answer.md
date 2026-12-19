# Accordion (single and multi open)

**An accordion is a list of headers that each show or hide a panel.** The only real state is *which ids are open*; single versus multi is just a rule about that list.

## Analogy
A filing cabinet with drawers. In single mode a safety lock lets only one drawer open at a time. In multi mode you can pull out as many as you like.

## Key points
- State: `openIds` (array of ids). Not one boolean per item. This scales and makes "single mode" a trivial rule.
- Toggle: `isOpen ? prev.filter(x => x !== id) : allowMultiple ? [...prev, id] : [id]`.
- When `allowMultiple` turns off, normalise: `useEffect` is not needed. Do it **in the event handler** that flips the mode (or derive: in single mode only the first id counts). The solution derives, so the state can never be invalid.
- ARIA pattern (WAI-ARIA accordion): heading containing a `<button aria-expanded aria-controls>`, panel with `role="region"` and `aria-labelledby`, closed panels `hidden`.
- Use a real `<button>`: Enter and Space work, it is focusable, and screen readers announce it. A `div onClick` needs all of that re-built by hand.
- Decorative icons get `aria-hidden="true"`.
- A reusable component receives data and options as props (`items`, `allowMultiple`) and keeps its own open state (uncontrolled). To let the parent control it, lift `openIds` up.

## What to say in the interview
"The state is a list of open ids. Toggling removes or adds the id, and in single mode the list is replaced with just that id. The header is a real button with aria-expanded and aria-controls and the panel is a labelled region that gets `hidden` when closed. I keep the component reusable by passing items and allowMultiple as props, and I would add arrow key navigation as the next step."

## Common mistakes
- One `useState(false)` per item (does not scale) or state inside each item (the parent cannot enforce single mode).
- Using the array index as the `id`/key when items can be reordered.
- Mutating the array with `push` / `splice`.
- Making the header a `div` with `onClick` (not keyboard accessible).
- Hiding closed content with only CSS `height: 0` while it is still focusable and read by screen readers.

## Common follow-up questions
- How do you add arrow key navigation?
- How do you animate the height accessibly?
- Controlled versus uncontrolled component?
- How would you test the single mode rule?
