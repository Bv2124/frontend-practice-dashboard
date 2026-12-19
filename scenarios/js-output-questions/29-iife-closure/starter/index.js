// TODO: write your prediction first, as comments, before you press Run.
// Prediction:

var funcs = [];
for (var i = 0; i < 3; i++) {
  funcs.push(function () {
    return i;
  });
}
console.log("1.", funcs.map((f) => f()));

var fixed = [];
for (var k = 0; k < 3; k++) {
  fixed.push(
    (function (n) {
      return function () {
        return n;
      };
    })(k)
  );
}
console.log("2.", fixed.map((f) => f()));

const counter = (function () {
  let count = 0;
  return {
    inc: () => ++count,
    get: () => count,
  };
})();
counter.inc();
counter.inc();
console.log("3.", counter.get(), typeof count);

var x = "outer";
(function () {
  console.log("4.", x);
  var x = "inner";
})();

const result = (() => 6 * 7)();
console.log("5.", result);
