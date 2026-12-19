# Star rating with hover

Build a reusable `StarRating` component and use it on the page.

## Requirements
1. Shows `max` stars (default `5`). Filled stars are gold, empty ones are grey (use `★` characters).
2. **Hover preview**: moving the mouse over star `n` fills stars `1..n`. Leaving the component restores the saved rating.
3. **Click** saves the rating. Clicking the star that is already the saved rating clears it back to `0`.
4. It is a **controlled** component: props `value`, `onChange(newValue)`, `max` and `readOnly`. The parent owns the saved value. Only the hover preview lives inside the component.
5. `readOnly` shows the value but ignores hover and clicks (buttons are disabled).
6. Accessibility: every star is a `<button type="button">` with an `aria-label` like `3 stars` (`1 star` for one). Keyboard focus shows the same preview as hover. A text line `Rating: 3 out of 5` is announced politely (`aria-live`).
7. The page shows one interactive rating, a read only rating of 4, and the text of the chosen value.

## Expected behaviour
| Action | Result |
|---|---|
| Hover star 4 (saved rating is 2) | 4 stars are gold while hovering |
| Mouse leaves the stars | back to 2 stars |
| Click star 4 | saved rating is 4 |
| Click star 4 again | saved rating is 0 |

## Acceptance checklist
- [ ] Hovering star 3 fills stars 1 to 3, and leaving restores the previous rating
- [ ] Click saves; the text below the stars updates (`Rating: 4 out of 5`)
- [ ] Clicking the saved star again clears it to `Rating: 0 out of 5`
- [ ] The read only rating does not react to hover or click
- [ ] Tab to a star and press Enter or Space: it selects; focusing a star previews like hover
