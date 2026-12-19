# arguments object

What does this program print? Write your prediction first, then press **Run**.

```js
function show(a, b) {
  console.log(arguments.length, a, b);
}
process.stdout.write("1. ");
show(1);
process.stdout.write("2. ");
show(1, 2, 3);

function sloppy(a) {
  arguments[0] = 99;
  return a;
}
console.log("3.", sloppy(1));

function strict(a) {
  "use strict";
  arguments[0] = 99;
  return a;
}
console.log("4.", strict(1));

function withDefault(a = 0) {
  arguments[0] = 99;
  return a;
}
console.log("5.", withDefault(1));

function inspect() {
  return [Array.isArray(arguments), typeof arguments];
}
console.log("6.", inspect());
function collect() {
  return arguments;
}
console.log("7.", Object.prototype.toString.call(collect(1, 2)));
function sum() {
  return Array.from(arguments).reduce((total, n) => total + n, 0);
}
console.log("8.", sum(1, 2, 3));

function outer() {
  const inner = () => arguments[0];
  return inner("inner arg");
}
console.log("9.", outer("outer arg"));

function rest(...args) {
  return [Array.isArray(args), args.length];
}
console.log("10.", rest(1, 2));
```

Which results depend on sloppy mode versus strict mode?
