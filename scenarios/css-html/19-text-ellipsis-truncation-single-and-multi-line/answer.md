# Text ellipsis truncation (single and multi line)

**Truncating text with an ellipsis means clipping overflowing text and replacing the cut part with `...`.** Single line uses `text-overflow`; multi line uses `line-clamp`.

## Analogy
A name tag that is too small: you write as much as fits and finish with "..." so people know there is more.

## Key points
- **Single line**: three properties, all needed:
  ```css
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  ```
  The element also needs a **constrained width** (`width`, `max-width` or a grid/flex parent that limits it).
- **Multi line**:
  ```css
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  overflow: hidden;
  ```
  Works in all modern browsers (the `-webkit-` form is still the one that is implemented).
- **Flex child**: flex items have `min-width: auto`, so they cannot shrink below their content. Add `min-width: 0` (and `flex: 1`) to the text item.
- **Grid child**: same trap, use `minmax(0, 1fr)` or `min-width: 0`.
- The full text stays in the DOM, so screen readers read all of it. Add `title` or an expand control for sighted users.
- `text-overflow` only affects overflow in the inline direction and needs `overflow` other than `visible`.

## What to say in the interview
"For one line I use overflow hidden, nowrap and text-overflow ellipsis on an element with a limited width. For several lines I use `line-clamp` with `-webkit-box`. If it sits inside a flex row I give the text `min-width: 0`, otherwise it never shrinks and the ellipsis does not show. I keep the full text in the DOM and expose it with a `title` or an expand button."

## Common mistakes
- Forgetting `white-space: nowrap`, so the text just wraps.
- No width limit, so there is no overflow to cut.
- Missing `min-width: 0` on a flex or grid child.
- Using JavaScript to slice strings (breaks translations and accessibility).
- `line-clamp` without `display: -webkit-box` and `overflow: hidden`.

## Common follow-up questions
- How do you truncate with a "Read more" button?
- How do you detect that text is actually truncated (`scrollHeight > clientHeight`)?
- How do you cut a file name in the middle and keep the extension?
