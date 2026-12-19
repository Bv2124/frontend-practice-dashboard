# Sequential dependent calls

You must build an "order summary" for a user. The calls depend on each other, so some of them **must** run in order. A small **fake API** (local, offline) is provided.

| Call | Needs | Delay |
|---|---|---|
| `api.getUser(userId)` | a user id | 30 ms |
| `api.getOrders(user.id)` | the user from the previous call | 30 ms |
| `api.getOrderDetails(order.id)` | one order id, one call per order | 30 ms each |

## Tasks
Implement `loadOrderSummary(api, userId)` that resolves to:

```js
{ user, orders: [{ id, total, items }, ...], grandTotal }
```

1. `getUser` first, then `getOrders` with the user's id (these two are a real dependency chain).
2. The order details are independent of each other, so fetch them **in parallel** (not one by one).
3. If `getOrders` fails, reject with that error and never call `getOrderDetails`.
4. A user with no orders returns `orders: []` and `grandTotal: 0`.

## Expected behaviour
| Situation | Result |
|---|---|
| User 1 has 3 orders | about 90 ms total (30 + 30 + 30), not 150 ms |
| `getOrders` fails | rejects with `orders failed`, zero detail calls |
| User 2 has no orders | `{ user, orders: [], grandTotal: 0 }` |

The solution file prints a labelled call log and throws if the order of calls is wrong.
