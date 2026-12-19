/**
 * Add myMap, myFilter and myReduce to Array.prototype.
 * Do not use the native map / filter / reduce / forEach inside. Read question.md for the rules.
 */

Array.prototype.myMap = function (callback, thisArg) {
  // TODO: throw a TypeError if callback is not a function.
  // TODO: loop by index, skip holes (i in this), call callback.call(thisArg, value, index, this).
};

Array.prototype.myFilter = function (callback, thisArg) {
  // TODO: same loop, keep the items for which the callback returns a truthy value.
};

Array.prototype.myReduce = function (callback, ...rest) {
  // TODO: `rest.length > 0` tells you whether an initial value was given (it can be undefined!).
  // TODO: without one, start with the first existing element. Empty array: throw a TypeError.
};

// ---------- demo (do not change) ----------
function main() {
  console.log("1. myMap (expect [2,4,6]):", [1, 2, 3].myMap((n) => n * 2));
  console.log("2. myFilter (expect [2,4]):", [1, 2, 3, 4].myFilter((n) => n % 2 === 0));
  console.log("3. myReduce with initial (expect 6):", [1, 2, 3].myReduce((sum, n) => sum + n, 0));
  console.log("4. myReduce without initial (expect 6):", [1, 2, 3].myReduce((sum, n) => sum + n));
  console.log("5. index and array args (expect [0,1],[1,2]):", [10, 20].myMap((v, i, arr) => [i, arr.length]));

  try {
    [].myReduce((a, b) => a + b);
    console.log("6. no error thrown (expect a TypeError)");
  } catch (error) {
    console.log("6. empty reduce (expect TypeError):", error.name);
  }
}

try {
  main();
} catch (error) {
  console.log("Not working yet:", error.message);
}
