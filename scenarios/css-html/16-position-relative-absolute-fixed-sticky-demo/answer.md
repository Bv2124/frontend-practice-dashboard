# position: relative / absolute / fixed / sticky

**`position` decides how an element is placed relative to the normal document flow.** `static` is the default; the other four values change what the element is measured from.

## Analogy
A noticeboard in an office: **relative** = a note nudged slightly from its slot (the slot stays reserved), **absolute** = a pin placed by measuring from the board's corner, **fixed** = a sticker on your monitor that never moves when you scroll, **sticky** = a sticky tab that follows you until its section ends.

## Key points
| Value | In the flow? | Measured from | Typical use |
|---|---|---|---|
| `static` | yes | n/a (top/left ignored) | default |
| `relative` | yes (space reserved) | its own normal position | nudges, anchor for absolute children |
| `absolute` | no | nearest **positioned** ancestor, else the initial containing block | badges, tooltips, overlays |
| `fixed` | no | the viewport | back to top button, cookie banner |
| `sticky` | yes | its scroll container, between normal and fixed | section headers, table headers |

- `top/right/bottom/left` (or `inset`) only do something when `position` is not `static`.
- `sticky` needs at least one threshold (`top: 0`) and sticks only **inside its parent**.
- `overflow: hidden/auto/scroll` on an ancestor changes which box sticky refers to and often breaks it.
- `fixed` is relative to the viewport, except when an ancestor has `transform`, `filter` or `perspective`: then that ancestor becomes the containing block.
- `z-index` only works on positioned elements (and flex/grid items). Each stacking context traps its children's z-index.

## What to say in the interview
"I use `relative` mostly as an anchor for absolutely positioned children, `absolute` for badges and overlays, `fixed` for things tied to the viewport, and `sticky` for headers that should follow the scroll inside their section. If sticky does not work I check for a missing `top` and for `overflow` on an ancestor."

## Common mistakes
- Forgetting `position: relative` on the parent, so the absolute child jumps to the page corner.
- Using `sticky` with no `top`.
- Putting `overflow: hidden` on the parent of a sticky element.
- Fighting z-index wars instead of understanding stacking contexts.
- Using `absolute` for whole page layout instead of flex or grid.

## Common follow-up questions
- Why does `position: sticky` sometimes do nothing?
- What creates a stacking context?
- Why does `fixed` stop working relative to the viewport inside a transformed parent?
