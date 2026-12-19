# Reverse linked list

**Walk the list once and flip each `next` pointer to point at the previous node.** Three references (`prev`, `curr`, `next`) make it O(n) time and O(1) space.

## Analogy
A line of people each holding the **shoulder of the person in front**. To reverse the line, everyone lets go and grabs the person who was behind them, one at a time, making sure nobody drops the rest of the line.

## Key points
- Before you overwrite `curr.next`, save it: otherwise you lose the rest of the list.
- Start with `prev = null`: the old head becomes the new tail and must point to `null`.
- When `curr` becomes `null`, `prev` is the new head.
- Recursive version: reverse the rest, then make `head.next.next = head` and `head.next = null`. It uses O(n) call stack.
- The empty list and the one node list need no special code in the iterative version.

## What to say in the interview
"I keep prev, curr and next. For each node I save next, point curr.next at prev, then advance prev and curr. When curr is null, prev is the new head. It is a single pass: O(n) time and O(1) space, and I reuse the existing nodes."

## Common mistakes
- Overwriting `curr.next` before saving it (losing the rest of the list).
- Returning `head` instead of `prev`.
- Forgetting to set the old head's `next` to `null` (creates a cycle in the recursive version).
- Building a new array and re-linking (works but breaks the "in place" requirement).

## Common follow-up questions
- Reverse between positions m and n?
- Reverse in groups of k?
- Detect a palindrome list?
