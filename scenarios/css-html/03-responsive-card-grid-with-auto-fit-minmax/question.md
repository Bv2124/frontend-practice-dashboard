# Responsive card grid with auto-fit minmax

Turn the 8 cards into a **responsive grid** that adapts to the window width **without a single media query**.

## Visual spec

| Part | Requirement |
|---|---|
| Page | Background `#f3f4f6`, content container `max-width: 1100px`, centred, `24px` padding |
| Grid | CSS Grid, `20px` gap between rows and columns |
| Columns | As many columns as fit, each card **at least `220px`** wide, extra space shared equally |
| Card | White background, `1px solid #e5e7eb` border, `12px` radius, `20px` padding |
| Card content | Emoji at `32px`, title (`h2`) at `18px`, text in grey `#4b5563` |
| Narrow phones | Cards must never overflow the screen horizontally (even under 220px of room) |

Expected column count at common widths: roughly 1 column on a phone (under 520px), 2 on a small tablet, 3 to 4 on a desktop.

## Rules

- Use `grid-template-columns` with `repeat()` and `minmax()`.
- **No `@media` rules.**

## Acceptance checklist

- [ ] Cards sit in a grid with equal gaps
- [ ] Resizing the window changes the number of columns smoothly
- [ ] Cards grow to fill each row (no empty space on the right)
- [ ] Container is centred and limited to 1100px
- [ ] No horizontal scrollbar on a 320px wide screen
