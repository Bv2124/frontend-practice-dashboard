# Stable keys

**A `key` tells React which list item is which between renders.** It must be stable (same item, same key every render) and unique among siblings. With a good key, React moves existing DOM and state along with the item.

## Analogy
**Name tags at a conference.** If you hand out tags by seat number (index), then when people swap seats the tags stay on the chairs and everyone is called by the wrong name. A tag with the person's own name (an id) follows them wherever they sit.

## Key points
- During reconciliation React matches old and new children by `key` (then by type). Same key means "same component instance, keep its state and DOM". New key means "mount". Missing key means "unmount".
- `key={index}` is only safe for lists that are **static**: never reordered, filtered, or inserted into. Otherwise state sticks to the position, not the item (uncontrolled inputs, focus, `useState` inside rows, animations).
- Best key: the id from your data (database id). If none exists, create one **when the item is created** (counter, `crypto.randomUUID()`), never in render.
- `key={Math.random()}` is the worst choice: the key changes on every render, so every row unmounts and remounts (slow, loses focus, loses state).
- Keys only need to be unique among **siblings**, not globally.
- `key` is not passed as a prop. If the child needs the id, pass it as another prop.
- Useful trick: change a component's key on purpose to reset its state (`<Form key={userId} />`).
- Performance: with stable keys, reordering is cheap (React moves DOM nodes). With bad keys React may rewrite text and state of every row.

## What to say in the interview
"React uses keys to match items across renders. If I use the index, the identity belongs to the position, so when I insert at the top the component state, like an uncontrolled input, stays in place while the data shifts. I use a stable unique id from the data, created when the item is created, never generated during render. Index is fine only for static lists. Changing the key deliberately is also my way to reset a component."

## Common mistakes
- `key={index}` on a list that can be sorted, filtered or have items inserted.
- `key={Math.random()}` or `key={crypto.randomUUID()}` inside `map`.
- Using non-unique keys such as the item name (two items with the same name collide).
- Putting the key on the wrong element (it must be on the outermost element returned inside `map`, for example the `<Fragment key>`).
- Expecting `props.key` to exist inside the child.

## Common follow-up questions
- What warning does React show for missing keys and what does it mean?
- How would you reset a form when the selected user changes, without an effect?
- Can two lists in the same parent reuse the same keys?
- What does React do with duplicate keys?
