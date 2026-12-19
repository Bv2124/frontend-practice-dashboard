# Currying output

What does this program print? Write your prediction first, then press **Run**.

```js
const add = (a) => (b) => (c) => a + b + c;
console.log("1.", add(1)(2)(3));

const add1 = add(1);
console.log("2.", typeof add1, add1.length);
console.log("3.", add1(2)(3));

function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) return fn(...args);
    return (...more) => curried(...args, ...more);
  };
}
const sum3 = (a, b, c) => a + b + c;
const curriedSum = curry(sum3);
console.log("4.", curriedSum(1, 2, 3), curriedSum(1)(2, 3), curriedSum(1, 2)(3), curriedSum(1)(2)(3));

console.log("5.", ((a, b = 2, c) => {}).length, ((...rest) => {}).length);

const logged = (a) => {
  console.log("6. outer runs, a =", a);
  return (b) => {
    console.log("8. inner runs, b =", b);
    return a + b;
  };
};
const waiting = logged(1);
console.log("7. between the two calls");
console.log("9. result:", waiting(2));
```

Pay attention to the **order** of the numbered lines.
