# useOnClickOutside

**`useOnClickOutside` runs a callback when the user presses anywhere outside a given element.** It powers dropdowns, popovers, date pickers and modals that close on an outside click.

## Analogy
A **pop-up tent at a market**. As long as you stand under it you are "inside". The moment you step out onto the street (any click outside the tent) the vendor knows you left and packs up the stall.

## Key points
- Listen on `document`, because the click you care about happens **outside** your element and bubbles up to the document.
- Use `ref.current.contains(event.target)` to test "inside". It also covers children.
- Prefer `mousedown` and `touchstart` over `click`: they fire earlier, avoid the "dragged out and released" edge case and work on phones.
- Always remove the listeners in the cleanup, with the same function reference.
- Keep the latest handler in a **ref** so an inline `() => setOpen(false)` does not force a re-subscribe on every render. (The ref is updated in an effect to stay safe with concurrent rendering.)
- Guard against `ref.current === null`.
- Accessibility: also close on Escape and return focus to the trigger button.

## What to say in the interview
"The hook attaches `mousedown` and `touchstart` listeners to `document` in an effect. If the event target is not inside `ref.current` it calls the handler. I keep the latest handler in a ref so the effect only depends on the stable `ref` and does not re-subscribe on every render, and the cleanup removes both listeners. For accessibility I would add Escape and focus handling."

## Common mistakes
- Using `click` with a toggle button: the same click that opens the menu bubbles to `document` and closes it again. (Put the trigger inside the protected ref, or use `mousedown`.)
- Forgetting to remove listeners (leaks, handlers calling stale state).
- Putting `handler` in the dependency array without memoising it: listeners are re-attached on every render.
- Comparing `event.target === ref.current` instead of `contains`: clicks on children count as outside.
- Not checking that `ref.current` exists.

## Common follow-up questions
- How do you support several elements (trigger plus menu)? (Accept an array of refs.)
- Why `mousedown`? (Fires before focus changes and `click`; consistent with how users expect popovers to close.)
- What about portals? (React synthetic events bubble through portals but DOM `contains` does not, so check the portal node too.)
- How do you test it? (`userEvent.click(document.body)` and assert the handler call.)
