# Detect cycle in a linked list

**Floyd's tortoise and hare moves one pointer by 1 and another by 2: if there is a cycle they must meet, if not the fast one reaches `null`.** It needs only two pointers, so O(1) space.

## Analogy
Two runners on a **circular track**: the faster runner always laps the slower one. On a straight road the fast one just reaches the finish line.

## Key points
- Simple approach: a `Set` of visited nodes (compare by reference). O(n) time but O(n) space.
- Floyd: `slow = slow.next`, `fast = fast.next.next`. If `slow === fast` there is a cycle.
- Guard the loop with `fast !== null && fast.next !== null`, otherwise `fast.next.next` crashes at the end.
- Start of the cycle: after they meet, put one pointer back on `head`; move both one step at a time. Where they meet again is the cycle start.
- Compare **nodes**, not values: two different nodes can hold the same value.

## What to say in the interview
"I could store visited nodes in a Set, but that is O(n) memory. With two pointers, one moving one step and one moving two, they can only meet if there is a cycle, otherwise the fast pointer hits null. That is O(n) time and O(1) space. To find the entry node I restart one pointer at the head and move both one step until they meet."

## Common mistakes
- Comparing `value`s instead of node references.
- `fast.next.next` without checking `fast.next` first (TypeError at the end of a list).
- Checking `slow === fast` before moving, which is always true at the start.
- Moving both pointers at the same speed (they never catch up and prove nothing).

## Common follow-up questions
- Why does the reset-to-head trick find the start?
- How long is the cycle?
- Remove the cycle (set the last node's next to null)?
