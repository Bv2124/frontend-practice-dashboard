/**
 * WHAT:  maxProfit(prices) is the best profit from one buy and one later sell.
 *        bestTrade(prices) also reports which days to buy and sell.
 * WHY:   A classic greedy / one pass question. It checks that you can replace an
 *        O(n^2) pair search with a running minimum, and respect the order of days.
 * HOW:
 *   1. Walk the array once from left to right.
 *   2. Keep the cheapest price seen so far (the best day to have bought).
 *   3. For every day, profit if sold today = price - cheapest so far.
 *   4. Keep the biggest profit. Start it at 0 so falling prices mean "no trade".
 * EDGE CASES: empty array, one price, only falling prices, minimum at the end,
 *             equal prices, several trades with the same profit.
 * COMPLEXITY: O(n) time, O(1) space.
 */
import assert from "node:assert";

function maxProfit(prices) {
  // STEP 1: empty input has nothing to trade. Starting minPrice at Infinity means
  // the very first price always becomes the minimum.
  let minPrice = Infinity;
  let best = 0;

  for (const price of prices) {
    // STEP 2: "what if I sold today?" uses the cheapest price BEFORE today.
    // COMMON MISTAKE: Math.max(...prices) - Math.min(...prices) ignores the order of days.
    best = Math.max(best, price - minPrice);

    // STEP 3: today may be the new cheapest day to buy.
    // Analogy: the lowest valley you have walked through so far.
    minPrice = Math.min(minPrice, price);
  }
  // INTERVIEW TIP: best starts at 0, so a falling market returns 0 and never a loss.
  return best;
}

function bestTrade(prices) {
  // STEP 4: same scan, but remember indexes too.
  let minIndex = 0; // index of the cheapest day so far
  let result = null;
  let best = 0;

  for (let day = 1; day < prices.length; day++) {
    // A strictly lower price moves the buy day. Equal prices keep the earliest day.
    if (prices[day] < prices[minIndex]) minIndex = day;

    const profit = prices[day] - prices[minIndex];
    // Strict > keeps the earliest sell day when profits tie.
    if (profit > best) {
      best = profit;
      result = { buyDay: minIndex, sellDay: day, profit };
    }
  }
  return result; // stays null when no profitable trade exists
}

// The slow version, only used to double check the fast one.
function maxProfitBruteForce(prices) {
  let best = 0;
  for (let i = 0; i < prices.length; i++) {
    for (let j = i + 1; j < prices.length; j++) {
      best = Math.max(best, prices[j] - prices[i]);
    }
  }
  return best;
}

// ---------- demo and checks ----------
const show = (label, value) => console.log(label, JSON.stringify(value));
show("1. [7,1,5,3,6,4]:", maxProfit([7, 1, 5, 3, 6, 4]));
show("2. [7,6,4,3,1]:", maxProfit([7, 6, 4, 3, 1]));
show("3. [2,4,1]:", maxProfit([2, 4, 1]));
show("4. [3]:", maxProfit([3]));
show("5. []:", maxProfit([]));
show("6. bestTrade [7,1,5,3,6,4]:", bestTrade([7, 1, 5, 3, 6, 4]));
show("7. bestTrade [7,6,4,3,1]:", bestTrade([7, 6, 4, 3, 1]));

assert.strictEqual(maxProfit([7, 1, 5, 3, 6, 4]), 5);
assert.strictEqual(maxProfit([7, 6, 4, 3, 1]), 0);
assert.strictEqual(maxProfit([2, 4, 1]), 2);
assert.strictEqual(maxProfit([3]), 0);
assert.strictEqual(maxProfit([]), 0);
assert.strictEqual(maxProfit([5, 5, 5]), 0);
assert.strictEqual(maxProfit([1, 2, 3, 4, 5]), 4);
assert.strictEqual(maxProfit([3, 3, 5, 0, 0, 3, 1, 4]), 4);
assert.strictEqual(maxProfit([10, 1, 2]), 1);

assert.deepStrictEqual(bestTrade([7, 1, 5, 3, 6, 4]), { buyDay: 1, sellDay: 4, profit: 5 });
assert.strictEqual(bestTrade([7, 6, 4, 3, 1]), null);
assert.strictEqual(bestTrade([]), null);
assert.strictEqual(bestTrade([4]), null);
assert.strictEqual(bestTrade([5, 5, 5]), null);
assert.deepStrictEqual(bestTrade([2, 4, 1]), { buyDay: 0, sellDay: 1, profit: 2 });
// Tie: profit 2 is possible on day 1 (buy 1) and day 3 (buy 1 again). Earliest sell wins.
assert.deepStrictEqual(bestTrade([1, 3, 1, 3]), { buyDay: 0, sellDay: 1, profit: 2 });
// Equal cheapest prices: the earlier buy day is kept.
assert.deepStrictEqual(bestTrade([2, 2, 5]), { buyDay: 0, sellDay: 2, profit: 3 });

// The input is never changed.
const input = [7, 1, 5, 3, 6, 4];
maxProfit(input);
bestTrade(input);
assert.deepStrictEqual(input, [7, 1, 5, 3, 6, 4]);

// Fast and brute force agree on pseudo random data.
let seed = 99;
const random = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
for (let run = 0; run < 300; run++) {
  const arr = Array.from({ length: Math.floor(random() * 15) }, () => Math.floor(random() * 20));
  assert.strictEqual(maxProfit(arr), maxProfitBruteForce(arr), JSON.stringify(arr));
  const trade = bestTrade(arr);
  assert.strictEqual(trade === null ? 0 : trade.profit, maxProfit(arr));
}

console.log("8. all checks passed");
