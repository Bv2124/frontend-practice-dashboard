# Two Sum

**Two Sum asks for two positions whose values add up to a target.**
The trick is to look up the missing partner (target minus current value) in a hash map instead of searching the array again.

## Analogy
At a party you need a dance partner whose age plus yours is exactly 50. Instead of asking everyone, you keep a list of ages already seen and glance at it.

## Key points
- Brute force with two loops is O(n squared) time and O(1) space.
- Hash map solution: one pass, for each `x` look for `target - x` in the map of values seen so far.
- Check the map BEFORE inserting the current number, so an element never pairs with itself.
- Duplicates work: [3, 3] with target 6 finds index 0 when reaching index 1.
- Returns indices, so sorting the array would lose the positions.

## What to say in the interview
The brute force checks every pair in O(n squared). Instead I scan once, and for each number I look up target minus the number in a Map of values I have already seen. If it is there, I return both indices, otherwise I store the current value with its index. That is O(n) time and O(n) space, and checking before inserting stops an element from pairing with itself.

## Common mistakes
- Inserting the current number into the Map before checking, so `[3]` with target 6 wrongly matches itself.
- Returning values instead of indices.
- Using an object and a falsy check: index 0 is falsy, so use `map.has()`.
- Sorting first and losing the original indices.

## Common follow-up questions
- What if the array is sorted? Can you do it with O(1) extra space? (two pointers)
- How would you return ALL pairs that add up to the target without duplicates?
- How does Three Sum build on this idea?
- What is the space trade off of the hash map solution versus the brute force one?
