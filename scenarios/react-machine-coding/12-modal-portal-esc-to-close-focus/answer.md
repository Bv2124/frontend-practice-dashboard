# Modal (portal, Esc to close, focus)

**A modal is a dialog rendered above the page that takes over the keyboard and the screen reader until it is closed.** The visual part is easy; focus management and keyboard handling are what interviewers actually test.

## Analogy
A meeting room with the door locked from the inside: nobody wanders out while the meeting runs (focus trap), and when it ends you are walked back to the exact desk you left (focus restore).

## Key points
- **Portal**: `createPortal(node, document.body)` renders into a different DOM node while staying in the React tree (context and events still work). It avoids clipping by `overflow: hidden` and stacking-context bugs.
- `role="dialog"`, `aria-modal="true"`, `aria-labelledby` (use `useId` for a unique id).
- **Escape**: a `keydown` listener on `document`, added in an effect only while `open`, removed in the cleanup.
- **Overlay click**: close only if `event.target === event.currentTarget` (the click began on the overlay, not on the dialog). `onMouseDown` is safer than `onClick` for drag selections.
- **Focus**: save `document.activeElement` when opening, focus the dialog (`tabIndex={-1}`), and restore the saved element in the cleanup. This is what keyboard and screen reader users notice most.
- **Focus trap**: on Tab, wrap between the first and last focusable elements. Modern alternative: the `inert` attribute on the rest of the page (or the native `<dialog>` element with `showModal()`).
- **Scroll lock**: set `document.body.style.overflow = "hidden"`, restore the previous value in the cleanup.
- **Stale callback trap**: if `onClose` is an inline function it changes on every parent render. Listing it in the dependency array would re-run the effect (re-focusing and re-locking). Store the latest `onClose` in a ref, or require `useCallback`.
- StrictMode runs the effect twice in development, so the cleanup must fully undo the setup (listener, scroll lock, focus).

## What to say in the interview
"I render the modal with a portal into body, with role dialog, aria-modal and a labelled title. An effect, active only while open, locks body scroll, saves the previously focused element, focuses the dialog, and listens for Escape and Tab to trap the focus. The cleanup removes the listener, restores scrolling and gives the focus back. The overlay closes on mouse down only when the target is the overlay itself. Today I might use the native `<dialog>` element or `inert` to get the trap for free."

## Common mistakes
- Rendering inside the component tree with `position: fixed` and getting clipped by a transformed or `overflow: hidden` parent.
- Never restoring focus, leaving keyboard users at the top of the page.
- Closing when the user clicks inside the dialog (no target check or no `stopPropagation`).
- Listeners added in render or never removed (leaks and duplicates).
- Locking scroll but forgetting to unlock on unmount.
- `onClose` in the dependency array with an inline function: focus jumps on every keystroke.

## Common follow-up questions
- `<dialog>` element versus a custom modal?
- What does `inert` do?
- How do you handle nested modals?
- How do you test focus restore and Escape?
