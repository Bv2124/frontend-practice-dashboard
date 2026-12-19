# Best time to buy and sell stock

**Walk the prices once, remember the cheapest price so far, and for each day ask "what if I sold today?".** The answer is the best of `price - cheapestSoFar`, which gives O(n) time and O(1) space.

## Analogy
Hiking and looking for the biggest climb. You remember the lowest valley you have passed (cheapest price). At every new point you ask "how high am I above that lowest valley?" and keep the best answer.

## Key points
- The rule "buy before sell" is what makes it tricky: the global minimum and global maximum might be in the wrong order (`[2, 4, 1]`).
- Brute force (every pair) is O(n^2). Greedy one pass is O(n).
- Update order matters: compute the profit with the **old** minimum, then update the minimum. (Using the same day as buy and sell only gives profit 0, so either order is safe for the number, but it matters when you also track days.)
- Start `maxProfit` at `0`, which also covers "do nothing" for falling prices.
- It is Kadane's algorithm in disguise: the max subarray sum of the day to day differences `prices[i] - prices[i - 1]`.
- Variations: unlimited transactions (add every positive difference), at most two transactions (dynamic programming with four states), with a cooldown or a fee.

## What to say in the interview
"The brute force checks every buy and sell pair, O(n squared). Instead I scan once and keep the lowest price seen so far. For each day, the best I can do selling today is today's price minus that minimum, so I keep the maximum of that. Starting the best profit at zero handles falling prices. It is O(n) time and O(1) space, and it is Kadane's algorithm on the daily differences."

## Common mistakes
- Taking `Math.max(...prices) - Math.min(...prices)`: ignores the order of days.
- Starting `minPrice` at `0` instead of `Infinity` or `prices[0]`.
- Returning a negative number when prices fall.
- Spreading a huge array into `Math.min(...prices)` (can blow the call stack).
- Crashing on an empty array because `prices[0]` is `undefined`.

## Common follow-up questions
- Unlimited transactions?
- At most two transactions?
- What if there is a transaction fee?
