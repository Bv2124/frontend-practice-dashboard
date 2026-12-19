# CSS-only modal

**A CSS-only modal uses the page state that CSS can already read, either the URL fragment (`:target`) or a checkbox (`:checked`), to show and hide a fixed overlay.** It needs no JavaScript, but it also gets none of the behaviour JavaScript gives you.

## Analogy
A hotel "Do not disturb" sign: the sign (the `:target` or the checkbox) is the only switch, and the room (the modal) simply reacts to what the sign says.

## Key points
- **`:target`**: `<a href="#modal-terms">` sets the URL fragment, so the element with `id="modal-terms"` matches `:target`. Closing is a link to a fragment that matches nothing (`#close`), which also avoids the jump to the top that `href="#"` causes.
- **Checkbox hack**: `<input type="checkbox">` plus `<label for>`. The input must come before the modal as a sibling so `input:checked ~ .modal` works.
- **Hidden state**: `opacity: 0; visibility: hidden;`. Opacity gives the fade. Visibility removes the element from hit testing and the tab order. `visibility` is animatable (it flips at the end of a fade out), `display` is not.
- **Overlay**: `position: fixed; inset: 0` and `display: grid; place-items: center` centres the dialog with no maths.
- **Backdrop click**: an absolutely positioned link/label that fills the overlay, sitting under the dialog.
- **Scroll lock**: `body:has(.modal:target) { overflow: hidden; }`.
- **Accessibility**: use `role="dialog"`, `aria-modal="true"` and `aria-labelledby`. The checkbox is visually hidden but not `display: none`, so keyboard users can reach it.
- **Limits**: no Escape key, no focus trap, no focus restore, and `:target` adds a history entry per open. For real products use the native `<dialog>` element with `showModal()`.

## What to say in the interview
"For a simple info overlay I can do it with `:target` or a checkbox: fixed full screen overlay, hidden with opacity and visibility, shown by the state selector. I would not ship it for anything important because it has no focus trap, no Escape handling and no focus restore. For production I use `<dialog>` and `showModal()`, which gives me the backdrop, focus trap and Escape for free."

## Common mistakes
- `display: none` on the checkbox, which makes it unreachable by keyboard.
- Putting the checkbox AFTER the modal, so the `~` sibling selector cannot match.
- Using only `opacity: 0`, leaving an invisible overlay that still swallows clicks.
- `href="#"` for Close, which scrolls the page to the top.
- Forgetting `position: relative` on the dialog so the backdrop link covers it.

## Common follow-up questions
- What can a CSS-only modal not do that a JavaScript modal can?
- What does `<dialog>` give you for free?
- Why `visibility` together with `opacity`?
- How do you stop the background from scrolling?
