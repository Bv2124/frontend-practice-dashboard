# Valid parentheses

**Valid parentheses checks that brackets are balanced and properly nested.**
A stack is the natural tool because the last bracket opened must be the first one closed.

## Analogy
Stacking plates: you can only remove the plate on top. A closing bracket can only close the most recently opened one.

## Key points
- Push opening brackets onto a stack.
- On a closing bracket, pop the top and compare it with the expected opener (use a lookup object).
- An empty stack when you need to pop means an unmatched closer: return false.
- A non-empty stack at the end means unclosed brackets: return false.
- A quick pre check: an odd length can never be valid (if the string only has brackets).

## What to say in the interview
I use a stack. Each opening bracket is pushed. For a closing bracket I pop the top and compare it with the matching opener through a small map; if the stack is empty or they differ, it is invalid. At the end the stack must be empty. That is O(n) time and O(n) space.

## Common mistakes
- Only counting brackets of each type: `"([)]"` has balanced counts but is invalid.
- Forgetting to check for an empty stack before popping.
- Returning true when the stack is not empty at the end (e.g. `"(("`).
- Not handling the empty string.

## Common follow-up questions
- How would you return the index of the first mismatch?
- Can you solve it with only one type of bracket and O(1) space? (a counter)
- How would you add angle brackets and quotes?
- Where does this show up in real frontend work? (JSX, JSON, HTML tag matching)
