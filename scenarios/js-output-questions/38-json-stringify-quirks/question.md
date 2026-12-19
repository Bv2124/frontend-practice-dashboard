# JSON.stringify quirks

What does this program print? Write your prediction first, then press **Run**.

```js
const data = {
  a: undefined,
  b: () => 1,
  c: Symbol("s"),
  d: NaN,
  e: Infinity,
  f: null,
  g: new Date(Date.UTC(2020, 0, 2, 3, 4, 5)),
  h: [undefined, () => 1, Symbol("x")],
  i: new Map([[1, 2]]),
  j: new Set([1]),
  k: -0,
};
console.log("1.", JSON.stringify(data));

console.log("2.", JSON.stringify(undefined), JSON.stringify(() => 1));

console.log("3.", JSON.stringify("hi"), JSON.stringify(null), JSON.stringify(42));

const circular = {};
circular.self = circular;
try {
  JSON.stringify(circular);
} catch (error) {
  console.log("4.", error.constructor.name);
}

try {
  JSON.stringify({ n: 1n });
} catch (error) {
  console.log("5.", error.constructor.name);
}

console.log("6.", JSON.stringify({ toJSON: () => ({ custom: true }) }));

console.log("7.", JSON.stringify({ a: 1, b: [1, 2] }, null, 2));

console.log("8.", JSON.stringify({ a: 1, b: 2, c: 3 }, ["a", "c"]));

console.log("9.", JSON.parse(JSON.stringify({ d: new Date(0) })).d.constructor.name);

console.log("10.", JSON.stringify({ b: 1, a: 2, 1: "x" }));
```

Which values are lost or changed on the way to a JSON string?
