# Write the tests: test a React Native component

`CartRow.jsx` is finished: one row of a shopping cart. Your job is to write the **tests** in `CartRow.test.jsx`.

## What CartRow does

```jsx
<CartRow
  item={{ id: "p1", name: "Mug", price: 12 }}
  quantity={2}
  onIncrement={fn}   // called with the item id
  onDecrement={fn}   // called with the item id
  onRemove={fn}      // called with the item id
  disabled={false}   // true locks every button (for example while checking out)
/>
```

| Element | How to find it |
|---|---|
| the row | `testID="cart-row-p1"` |
| item name | text `Mug` |
| quantity | text `Qty: 2` |
| line total | `testID="line-total"`, text `$24.00` (price x quantity) |
| buttons | role `button`, names `Increase Mug`, `Decrease Mug`, `Remove Mug` |
| rule | `Decrease` is disabled when quantity is 1 (use `Remove` instead) |
| rule | `disabled` locks all three buttons |

## What to test
1. It renders the name, `Qty: 2` and the line total `$24.00`.
2. The row can be found by its `testID`.
3. Pressing **Increase**, **Decrease** and **Remove** calls the matching callback with the item id (`vi.fn()`).
4. With quantity 1 the **Decrease** button is disabled and pressing it does nothing.
5. With `disabled` every button is disabled and no callback is called.
6. Do not use snapshots. Assert on text, roles, attributes and calls.

## How it runs
**Run tests** starts Vitest with jsdom. Your tests need at least 4 passing `it(...)` blocks and each test name should read like a requirement.

> On a real project you would write the same tests with `@testing-library/react-native` and the `jest-expo` preset.
