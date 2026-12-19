# Detect cycle in a linked list

A linked list has a **cycle** if some node's `next` points back to an earlier node, so walking forward never reaches `null`.

```js
class ListNode {
  constructor(value, next = null) {
    this.value = value;
    this.next = next;
  }
}
```

## Requirements

1. `hasCycle(head)` returns `true` if the list contains a cycle, otherwise `false`.
2. Use Floyd's **tortoise and hare** (two pointers) so it needs **O(1) extra space**.
3. Write `findCycleStart(head)` that returns the **node** where the cycle begins, or `null` if there is no cycle.
4. Helpers `fromArray(values)` and `fromArrayWithCycle(values, pos)` are provided. `pos` is the index the last node links back to.
5. Expected complexity: **O(n) time, O(1) space**.

## Examples

| List | `hasCycle` | `findCycleStart` |
|---|---|---|
| `3 -> 2 -> 0 -> -4`, last links to index 1 | `true` | node with value `2` |
| `1 -> 2`, last links to index 0 | `true` | node with value `1` |
| `1`, links to itself | `true` | node with value `1` |
| `1 -> 2 -> 3` (no cycle) | `false` | `null` |
| empty (`null`) | `false` | `null` |

Edit `index.js`. The bottom of the file prints labelled results.
