# Default sort() is lexicographic

What does this program print? Write your prediction first, then press **Run**.

```js
console.log("1.", [10, 9, 1, 100, 25].sort());

console.log("2.", [10, 9, 1, 100, 25].sort((a, b) => a - b));

console.log("3.", ["b", "a", "C", "B"].sort());

console.log("4.", [undefined, 3, 1, undefined, 2].sort());

const original = [3, 1, 2];
const sorted = original.sort();
console.log("5.", sorted === original, original);

const nums = [3, 1, 2];
const copy = [...nums].sort((a, b) => b - a);
console.log("6.", nums, copy);

console.log("7.", [-1, -2, 0, 3].sort());
```

Why are the numbers not in numeric order on the first line?
