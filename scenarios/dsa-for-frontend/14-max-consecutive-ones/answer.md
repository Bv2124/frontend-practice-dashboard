# Max consecutive ones

**The longest streak of ones is found by counting the current run and remembering the biggest run seen.**
A zero ends the run, so the counter resets.

## Analogy
Counting your longest winning streak in a game: a win adds one, a loss resets the streak, and you keep a record of your best streak.

## Key points
- Two variables: `run` (current streak) and `best` (record).
- `1`: `run++` and `best = Math.max(best, run)`.
- `0`: `run = 0`.
- Updating `best` inside the loop covers a streak that touches the end of the array.
- Same pattern as longest streak problems and a simple cousin of Kadane.

## What to say in the interview
I keep a counter for the current run of ones and a variable for the best run. A one increases the counter and updates the best, a zero resets the counter. One pass, O(n) time, O(1) space, and a run at the end of the array is covered because I update the best inside the loop.

## Common mistakes
- Updating the maximum only when a zero appears, which misses a run at the end.
- Forgetting to reset the counter on a zero.
- Joining the array into a string and splitting on zeros: works but allocates extra memory.
- Returning the count of all ones instead of the longest run.

## Common follow-up questions
- What if you may flip at most one 0 into a 1? (sliding window)
- What if you may flip at most k zeros?
- How would you return the start index of the longest run?
- How does this relate to Kadane's algorithm?
