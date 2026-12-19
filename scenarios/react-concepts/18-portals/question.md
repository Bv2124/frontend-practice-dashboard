# Portals

A modal placed inside a container with `overflow: hidden` and a CSS `transform` gets clipped (a transform makes `position: fixed` children relative to that container). Fix it with a **portal**.

## Requirements
1. Build `Modal` (props: `open`, `onClose`, `title`, `children`). When `open` is false it renders nothing.
2. Render the modal with `createPortal` into `document.body`, so the container's `overflow: hidden` cannot clip it.
3. Pressing **Escape** calls `onClose`. Clicking the dark overlay calls `onClose`. Clicking inside the dialog does not.
4. `App` shows a small clipped box (`.clip`) containing an **Open modal** button and the `Modal`.
5. Demonstrate React event bubbling: the clipped box has an `onClick` that increments a counter. Clicking **inside the modal** still increments it, because the portal child bubbles to its React parent.

## Expected behaviour
| Action | Result |
|---|---|
| Click **Open modal** | Full screen overlay appears, not clipped |
| Press Escape | Modal closes |
| Click inside the dialog | Modal stays open, the "bubbled clicks" counter goes up |
| Click the dark overlay | Modal closes |

> Think about: where is the DOM node, and where is the React tree position?
