# Accordion (single and multi open)

`data.js` exports `ITEMS` (`{ id, title, content }`). Build a reusable `Accordion` component and a page that shows it, with a switch between **single open** and **multi open** behaviour.

## Requirements
1. Each item shows its title as a header. Clicking the header opens or closes that item's panel.
2. **Single mode** (default): opening an item closes the one that was open. Clicking the open item closes it (all can be closed).
3. **Multi mode** (checkbox `Allow multiple open`): any number of items can be open at once.
4. Switching from multi to single while several are open keeps **only the first** open item.
5. The header is a `<button type="button">` with `aria-expanded` and `aria-controls`. Panels have `role="region"`, an `id`, `aria-labelledby` and use the `hidden` attribute when closed.
6. Show a +/− (or similar) indicator that matches the state. It must be hidden from screen readers (`aria-hidden`).
7. The `Accordion` component takes `items` and `allowMultiple` as props and holds its own state.

## Acceptance checklist
- [ ] Single mode: open item 1, then item 2: item 1 closes
- [ ] Clicking an open item closes it (nothing open is allowed)
- [ ] Multi mode: open items 1 and 3: both stay open
- [ ] With 1 and 3 open, untick the checkbox: only item 1 remains open
- [ ] Tab to a header and press Enter or Space: it toggles (it is a real button)
- [ ] Inspect the DOM: `aria-expanded` is `true` only on open headers
