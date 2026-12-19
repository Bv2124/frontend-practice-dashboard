# Lifting state up

A shop page has two sibling components: `ProductList` (Add buttons) and `CartSummary` (what is in the cart). They need the **same data**, so the state must live in their parent `Shop`. Finish `Shop` in `Shop.jsx`. The two child components are already written; the tests in `Shop.test.jsx` are given.

| Action | Result |
|---|---|
| first render | `Items in cart: 0` and no "Last added" line |
| click `Add Apple` | `Items in cart: 1` and `Last added: Apple` |
| then click `Add Pear` | `Items in cart: 2` and `Last added: Pear` |
| click `Clear cart` | back to `Items in cart: 0` |

Rules: `Shop` owns the state (one `useState`). The children get data and callbacks **only through props**.

## Syntax you need

The parent owns the state and passes a value plus a setter-like callback to each child:

```jsx
function Parent() {
  const [color, setColor] = useState("red");
  return (
    <>
      <Picker onPick={(c) => setColor(c)} />   {/* child -> parent: callback prop */}
      <Preview color={color} />                {/* parent -> child: data prop */}
    </>
  );
}
```

The child just calls the callback: `<button onClick={() => onPick("blue")}>`.

Add to an array without mutating: `setList((l) => [...l, newItem])`. Empty it: `setList([])`.

## How it is checked

- the cart starts empty
- clicking Add in one child updates the other child's text
- the last added product is shown
- `Clear cart` (in `CartSummary`) empties the cart in the parent
- the file contains exactly one state declaration (the siblings own none)
