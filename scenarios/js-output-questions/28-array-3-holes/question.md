# Array(3) holes

What does this program print? Write your prediction first, then press **Run**.

```js
const a = Array(3);
console.log("1.", a);
console.log("2.", a.length);

console.log("3.", a.map((_, i) => i));

console.log("4.", Array.from(a, (_, i) => i));
console.log("5.", [...a].map((_, i) => i));

console.log("6.", Array(3).fill(0));

let visited = 0;
[1, , 3].forEach(() => visited++);
console.log("7. visited:", visited);

console.log("8.", 1 in [1, , 3]);
console.log("9.", Object.keys([1, , 3]));

console.log("10.", Array(3).join("-"));

const grid = Array(2).fill([]);
grid[0].push("x");
console.log("11.", grid);

const safeGrid = Array.from({ length: 2 }, () => []);
safeGrid[0].push("x");
console.log("12.", safeGrid);
```

Which lines show the difference between a **hole** and an **undefined** value?
