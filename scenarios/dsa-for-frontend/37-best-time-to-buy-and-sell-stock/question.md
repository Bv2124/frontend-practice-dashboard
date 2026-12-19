# Best time to buy and sell stock

You get an array `prices` where `prices[i]` is the price of a stock on day `i`. You may complete **one transaction**: buy on one day and sell on a **later** day.

## Requirements

1. `maxProfit(prices)` returns the largest possible profit. If no profit is possible (prices never rise after the buy day), return `0`.
2. `bestTrade(prices)` returns `{ buyDay, sellDay, profit }` for the best trade (indexes of the days), or `null` when no profitable trade exists. If several trades give the same profit, use the one that **sells earliest**, and among those the earliest buy day.
3. You cannot sell before you buy, and you cannot sell on the same day you buy (that is profit `0`, which means "no trade").
4. An empty array or a single price returns `0` (`null` for `bestTrade`).
5. Do not change the input.
6. Expected complexity: **O(n) time, O(1) space**.

## Examples

| Call | Result | Why |
|---|---|---|
| `maxProfit([7, 1, 5, 3, 6, 4])` | `5` | buy at 1 (day 1), sell at 6 (day 4) |
| `maxProfit([7, 6, 4, 3, 1])` | `0` | only goes down |
| `maxProfit([2, 4, 1])` | `2` | buy 2, sell 4. Buying at 1 leaves no later day |
| `maxProfit([3])` | `0` | one price |
| `maxProfit([])` | `0` | no prices |
| `bestTrade([7, 1, 5, 3, 6, 4])` | `{ buyDay: 1, sellDay: 4, profit: 5 }` | |
| `bestTrade([7, 6, 4, 3, 1])` | `null` | |

Edit `index.js`. The bottom of the file prints labelled results.
