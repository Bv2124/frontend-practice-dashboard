// Implement once(fn), then run the file and read the labelled output.

function once(fn) {
  // TODO: keep `called` and `result` in a closure
  // TODO: return a function that runs fn only on the first call
  return undefined;
}

// ---- demo (do not change) ----
let count = 0;
const init = once(() => {
  count++;
  return 42;
});
console.log("1. first call:", init && init());
console.log("2. second call:", init && init());
console.log("3. fn ran times:", count);
