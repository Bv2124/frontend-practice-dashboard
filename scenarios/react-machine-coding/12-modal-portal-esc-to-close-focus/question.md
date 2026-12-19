# Modal (portal, Esc to close, focus)

Build a reusable accessible `Modal` and use it on the page: an **Open modal** button opens a dialog that contains a small form.

## Requirements
1. `Modal` takes `open`, `onClose`, `title` and `children`. When `open` is false it renders nothing.
2. It is rendered through a **portal** into `document.body`.
3. **Escape** closes it. Clicking the dark overlay closes it, but clicking inside the dialog does not.
4. Accessibility: `role="dialog"`, `aria-modal="true"`, `aria-labelledby` pointing at the title.
5. **Focus management**: when it opens, focus moves into the dialog. While open, **Tab** and **Shift+Tab** cycle inside the dialog (focus trap). When it closes, focus returns to the button that opened it.
6. The page behind does not scroll while the modal is open (lock `document.body` scrolling), and is restored on close.
7. Remove the keydown listener and restore the scroll lock when the modal closes or unmounts.
8. The page shows `Last action: ...` (saved or cancelled) so you can see the callbacks working.

## Acceptance checklist
- [ ] Click **Open modal**: the dialog appears (inspect the DOM: it is a child of `<body>`, outside `#root`)
- [ ] Press Escape: it closes and focus is back on **Open modal**
- [ ] Click the dark overlay: it closes. Click inside the dialog: it stays open
- [ ] Tab through the fields and buttons repeatedly: focus never leaves the dialog; Shift+Tab wraps backwards
- [ ] While open the page background cannot scroll; after closing it can again
- [ ] Typing in the dialog's input and re-opening works; the modal does not steal focus while you type
