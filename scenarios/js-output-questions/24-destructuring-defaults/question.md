# Destructuring defaults

What does this program print? Write your prediction first, then press **Run**.

```js
const { a = 1, b = 2, c = 3, d = 4 } = { a: undefined, b: null, c: 0 };

console.log("1. a:", a);
console.log("2. b:", b);
console.log("3. c:", c);
console.log("4. d:", d);

const [x = 10, y = 20, z = 30] = [undefined, null];
console.log("5.", x, y, z);

function greet({ name = "guest", age } = {}) {
  return `${name} (${age})`;
}
console.log("6.", greet());
console.log("7.", greet({ name: undefined, age: 5 }));

let calls = 0;
const next = () => ++calls;
const { p = next(), q = next(), r = next() } = { p: 1 };
console.log("8. lazy defaults:", calls, p, q, r);
```

For each line, explain **when** a default value kicks in and when it does not.
