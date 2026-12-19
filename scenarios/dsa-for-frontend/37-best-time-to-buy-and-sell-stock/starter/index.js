/**
 * Implement maxProfit(prices) and bestTrade(prices).
 * Read question.md for the rules. The demo at the bottom prints results.
 */

function maxProfit(prices) {
  // TODO: keep minPrice (cheapest so far) and best (best profit so far, start at 0).
  // TODO: for each price: best = Math.max(best, price - minPrice), then update minPrice.
  // TODO: empty array or falling prices -> 0.
  return undefined;
}

function bestTrade(prices) {
  // TODO: same idea, but also remember the index of the cheapest day and the best buy / sell days.
  // TODO: return { buyDay, sellDay, profit } or null when no profit is possible.
  return undefined;
}

// ---------- demo (do not change) ----------
const show = (label, value) => console.log(label, JSON.stringify(value));
show("1. [7,1,5,3,6,4] (expect 5):", maxProfit([7, 1, 5, 3, 6, 4]));
show("2. [7,6,4,3,1] (expect 0):", maxProfit([7, 6, 4, 3, 1]));
show("3. [2,4,1] (expect 2):", maxProfit([2, 4, 1]));
show("4. [3] (expect 0):", maxProfit([3]));
show("5. [] (expect 0):", maxProfit([]));
show("6. bestTrade [7,1,5,3,6,4] (expect {buyDay:1,sellDay:4,profit:5}):", bestTrade([7, 1, 5, 3, 6, 4]));
show("7. bestTrade [7,6,4,3,1] (expect null):", bestTrade([7, 6, 4, 3, 1]));
