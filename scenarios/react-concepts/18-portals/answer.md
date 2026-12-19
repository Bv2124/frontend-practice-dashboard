# Portals

**A portal renders a component's output into a different DOM node while keeping it in the same place in the React tree.** It is created with `ReactDOM.createPortal(children, domNode)`.

## Analogy
A call-forwarding phone line. The phone number (React parent) is the same and the billing (context, events) stays with it, but the call rings on a different physical phone (DOM node).

## Key points
- Typical uses: modals, tooltips, dropdowns, toasts, anything that must escape `overflow: hidden`, `transform`, or a low `z-index` stacking context.
- **DOM position** changes (child of `document.body`), **React position** does not.
- Because of that, **context** values still reach the portal content.
- **Synthetic events bubble through the React tree**, not the DOM tree. A click in the modal reaches `onClick` of a React ancestor even though the DOM nodes are far apart.
- Stop that with `event.stopPropagation()` in the dialog when you do not want it.
- Clean up side effects (key listeners) in `useEffect` cleanup.
- Accessibility is still your job: `role="dialog"`, `aria-modal="true"`, focus trap, return focus on close.
- On the server, `document` does not exist. Render the portal only after mount (`useEffect` flag) or into a node that exists on the client.

## What to say in the interview
"I use createPortal to render the overlay into document.body so no ancestor with overflow hidden or a transform can clip it. React still treats it as a child, so context works and events bubble to React ancestors. I add an Escape listener in an effect with cleanup, close on overlay click only, and add dialog semantics for accessibility."

## Common mistakes
- Assuming DOM bubbling and being surprised by React-tree bubbling (or the reverse).
- Closing the modal when clicking inside, because the overlay handler also fires for children. Check `event.target === event.currentTarget`.
- Forgetting to remove the `keydown` listener.
- Using `position: fixed` inside a parent with `transform`: fixed then becomes relative to that parent, which is exactly why portals exist.
- Rendering a portal during SSR.

## Common follow-up questions
- How do you trap focus inside the modal?
- How do you prevent background scrolling?
- How do you test a component that uses a portal with Testing Library?
- How is a portal different from just using `position: fixed`?
