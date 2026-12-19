# Reverse linked list

A singly linked list is a chain of `ListNode { value, next }`. Reverse it so that the last node becomes the head.

```js
class ListNode {
  constructor(value, next = null) {
    this.value = value;
    this.next = next;
  }
}
```

## Requirements

1. `reverseList(head)` takes the head of a list (or `null`) and returns the head of the reversed list.
2. Reverse the links **in place**: do not create new nodes or copy the values into an array.
3. Also write `reverseListRecursive(head)` (same result, recursive).
4. Helpers `fromArray(values)` and `toArray(head)` are provided in the file to build and print lists.
5. Expected complexity: **O(n) time, O(1) space** (iterative).

## Examples

| Input list | Result |
|---|---|
| `1 -> 2 -> 3 -> 4` | `4 -> 3 -> 2 -> 1` |
| `1 -> 2` | `2 -> 1` |
| `7` | `7` |
| empty (`null`) | `null` |

Edit `index.js`. The bottom of the file prints labelled results.
