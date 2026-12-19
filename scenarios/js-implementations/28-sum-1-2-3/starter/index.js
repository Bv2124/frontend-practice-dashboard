// Implement sum so that sum(1)(2)(3)() returns 6, then run and read the labelled output.

function sum(...values) {
  // TODO: return a function that remembers the total (closure)
  // TODO: an empty call returns the total, a call with numbers returns a new function
  return undefined;
}

// ---- demo (do not change) ----
console.log("1. chain:", typeof sum(1) === "function" && sum(1)(2)(3)());
console.log("2. single:", typeof sum(5) === "function" && sum(5)());
console.log("3. nothing:", sum());
console.log("4. several per call:", typeof sum(1, 2) === "function" && sum(1, 2)(3, 4)());
