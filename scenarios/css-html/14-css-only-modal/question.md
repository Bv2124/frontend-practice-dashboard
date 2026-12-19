# CSS-only modal

Build a modal dialog with **no JavaScript**. The HTML is finished and contains two modals:

* **Modal A** is opened with a link (`href="#modal-terms"`), so it works with the `:target` pseudo-class.
* **Modal B** (bonus) is opened with a hidden checkbox and `<label>`s (the "checkbox hack").

Edit `styles.css` only.

## Requirements

| # | Requirement |
|---|---|
| 1 | Both modals are **hidden** on page load (they must not take part in layout or be clickable). |
| 2 | When open, the modal covers the whole viewport with a dark translucent backdrop and the white dialog is centred horizontally and vertically. |
| 3 | Opening and closing **fades** (about 200ms). |
| 4 | Clicking the backdrop or the Close link closes the modal. |
| 5 | While a modal is open the page behind it does not scroll. |
| 6 | The checkbox for Modal B stays **keyboard reachable**: Tab reaches it, Space toggles it, and a visible focus ring appears on its "Open settings" label. |

## Acceptance checklist

- [ ] No `<script>` and no `display: none` on the checkbox.
- [ ] Modal A opens from the first button and closes from the backdrop and from Close.
- [ ] Modal B opens from the second button and closes the same two ways.
- [ ] The dialog stays centred when you resize the window.
- [ ] Closed modals cannot be clicked or tabbed into (`visibility: hidden`).
