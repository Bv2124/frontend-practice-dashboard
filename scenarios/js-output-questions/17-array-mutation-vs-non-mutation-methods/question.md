# Array mutation vs non-mutation methods

What does this program print? Write your prediction first, then press **Run**.

```js
const nums = [3, 1, 2];

const sorted = nums.sort((a, b) => a - b);
console.log("1. sorted:", sorted.join(","), "| same array?", sorted === nums);

const firstTwo = nums.slice(0, 2);
console.log("2. slice:", firstTwo.join(","), "| nums:", nums.join(","));

const removed = nums.splice(1, 1);
console.log("3. splice removed:", removed.join(","), "| nums:", nums.join(","));

const length = nums.push(9);
console.log("4. push returned:", length, "| nums:", nums.join(","));

console.log("5. reverse:", nums.reverse().join(","), "| nums:", nums.join(","));

const doubled = nums.map((n) => n * 2);
const joined = nums.concat([100]);
const ascending = nums.toSorted((a, b) => a - b);
console.log("6. map:", doubled.join(","), "| concat:", joined.join(","));
console.log("7. toSorted:", ascending.join(","), "| nums:", nums.join(","));

console.log("8. forEach returns:", nums.forEach(() => {}));

const list = [];
list.push("still allowed");
console.log("9. const list:", list.join(","));
```

Predict each line, including the state of `nums` after the mutating calls. Which methods change the original array?
