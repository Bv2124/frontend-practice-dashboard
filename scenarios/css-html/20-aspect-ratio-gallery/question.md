# aspect-ratio gallery

Build a responsive photo gallery in CSS. There are no real photos: each tile is a coloured `div` (or an inline SVG image) so everything works offline.

| Requirement | Detail |
|---|---|
| Layout | Grid with as many columns as fit, each at least `160px` wide and growing equally (`auto-fill` + `minmax`), `12px` gap |
| Default tile | Ratio **4 / 3**, whatever the column width is |
| `.square` tile | Ratio **1 / 1** |
| `.wide` tile | Ratio **16 / 9** and spans **2 columns** |
| `.tall` tile | Ratio **3 / 4** |
| Content | The inline SVG inside a tile fills it and is cropped, not stretched (`object-fit: cover`) |
| Rounded | Tiles have `8px` radius and hide anything that overflows |

Rules:
* Edit `styles.css` only. Do not use fixed heights (no `height: 120px`).
* No padding-bottom hack.
* Resize the preview: tile heights must follow their widths.
