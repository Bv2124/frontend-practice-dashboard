# Lifting state up

**When two components need the same changing data, move that state to their closest common parent and pass it down as props.** Children ask the parent to change it by calling callback props.

## Analogy
Two roommates need the same shopping list. Instead of each keeping a copy that drifts apart, they stick **one list on the fridge** (the parent). Either one can add to it, and both read from it.

## Key points
- State lives in the **closest common ancestor** of every component that reads or writes it.
- Data flows **down** (props), events flow **up** (callback props). This is "one way data flow".
- Children stay simple: no state, just props and handlers.
- Update arrays and objects immutably: `[...list, item]`, never `list.push(item)`.
- If the common parent is far away and you pass props through many levels, consider context or composition.

## What to say in the interview
"I keep one source of truth. If two siblings need the same state I lift it to the parent, pass the value down as props and pass a callback down so the children can request a change. That avoids two copies going out of sync. If the prop chain gets long I would move to context or a store."

## Common mistakes
- Keeping a copy of the same state in both children (they drift apart).
- Copying a prop into state and then never updating it.
- Mutating the array in state (`push`) so React does not see a change.
- Lifting state higher than needed, causing wide re-renders.

## Syntax cheat sheet
```jsx
function Shop() {
  const [items, setItems] = useState([]);                       // state lives in the parent
  return (
    <>
      <ProductList onAdd={(name) => setItems((list) => [...list, name])} />    // up: callback
      <CartSummary count={items.length} last={items.at(-1)} onClear={() => setItems([])} /> // down: data
    </>
  );
}
```
Why: one state, owned by the parent, keeps both siblings in sync automatically because they re-render with the same data.

## Common follow-up questions
- What is the difference between lifting state up and prop drilling?
- How would `useContext` or Zustand change this design?
- How do you prevent `ProductList` from re-rendering when only the cart changes? (`React.memo`, stable callbacks)
