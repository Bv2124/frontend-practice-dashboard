# Pure CSS accordion with details

**`<details>` and `<summary>` are native HTML elements that give you a collapsible section with built in keyboard support and accessibility.** CSS only has to make them pretty, so you write no JavaScript and no ARIA.

## Analogy
A drawer with a handle: the `summary` is the handle you always see, the rest is the drawer that slides open when you pull.

## Key points
- Native behaviour: click, Enter and Space toggle it, the state is exposed to screen readers (expanded / collapsed), and the open state is the boolean `open` attribute.
- Style the open state with `details[open]` (and `details[open] summary`).
- The default marker is a `list-style` on `summary` (standard) plus `::-webkit-details-marker` (older Safari / Chrome). Hide both, then draw your own with `::after`.
- **Exclusive accordion**: give related `<details>` the same `name` attribute and the browser closes the others for you.
- Animation: height from `0` to `auto` is not animatable with classic CSS. Modern options are `interpolate-size: allow-keywords` with `::details-content`, or a grid trick (`grid-template-rows: 0fr` to `1fr`). A simple fade of the content is the safe fallback.
- Searchable content: `hidden="until-found"` and `::details-content` make closed content findable by Ctrl+F in current browsers.
- Do not nest block elements like `<h3>` inside `summary` unless you need to. `summary` content is "phrasing", and headings inside are allowed but can be announced strangely.

## What to say in the interview
"I use native `details` and `summary` because I get toggling, keyboard support and accessibility semantics for free. I hide the default marker and draw an icon with `::after`, style the open state with `details[open]`, and use the shared `name` attribute for single open behaviour. I would only reach for JavaScript for coordinated animations."

## Common mistakes
- Building the accordion from `div`s and click handlers and then forgetting `aria-expanded`, focus and keyboard support.
- Removing the outline on the summary, so keyboard users get lost.
- Using `display: none` on the content (the browser already manages it, and it cannot animate).
- Putting buttons or links as the only child of `summary`: interactive content inside it conflicts with the toggle.
- Forgetting `cursor: pointer`, which signals clickability.

## Common follow-up questions
- How do you animate the height smoothly? (`interpolate-size` plus `::details-content` with `block-size` transition, or a grid rows trick.)
- How do you open an item from a URL fragment? (Browsers open the details that contain the fragment target; otherwise a few lines of JS.)
- When would you pick a JS accordion with `aria-expanded` and `aria-controls`? (Complex widgets, animations with measurements, custom keyboard navigation between headers.)
