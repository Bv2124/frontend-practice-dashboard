# em vs rem vs px

The page has three demos. Use the correct unit in each so that the result matches the table.

| Demo | Element | Requirement |
|---|---|---|
| 1. Nested list | `.rem-list li` | Every nesting level has the **same** font size: `1.25rem` (20px at the default 16px root). |
| 2. Compounding list | `.em-list li` | Every nesting level is **1.25 times bigger than its parent** (use `em`, so level 1 = 1.25em, level 2 = about 1.56em, level 3 = about 1.95em). |
| 3. Buttons | `.btn` and `.btn-large` | Padding is `0.6em 1.2em` so a bigger font makes a bigger button with the same proportions. `.btn-large` only changes `font-size` to `1.5rem`. |
| 4. Hairline | `.divider` | A `1px` border. Borders and shadows are a good place for `px`. |
| 5. Root | `html` | Leave the root font size at `100%` (respect the user's browser setting). |

Edit `styles.css`. The HTML is done.

Questions to answer in the interview: what size is the third level in each list at a 16px root? What happens if a user sets their browser font size to 24px?
