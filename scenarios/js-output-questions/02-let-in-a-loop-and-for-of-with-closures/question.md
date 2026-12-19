# let in a loop (and for...of) with closures

What does this program print? Write your prediction first, then press **Run**.

```js
const letFns = [];
for (let i = 0; i < 3; i++) {
  letFns.push(() => i);
}
console.log("1. let closures:", letFns.map((f) => f()).join(","));

const varFns = [];
for (var k = 0; k < 3; k++) {
  varFns.push(() => k);
}
console.log("2. var closures:", varFns.map((f) => f()).join(","));

const bumped = [];
for (let i = 0; i < 3; i++) {
  bumped.push(() => i);
  i++;
}
console.log("3. let with i++ in body:", bumped.map((f) => f()).join(","));

const names = ["ann", "bob", "cy"];
const getters = [];
for (const name of names) {
  getters.push(() => name);
}
console.log("4. for...of const:", getters.map((f) => f()).join(","));

const counters = [];
for (let n = 0; n < 2; n++) {
  counters.push(() => ++n);
}
console.log("5. private state:", counters[0](), counters[0](), counters[1]());

try {
  for (const c = 0; c < 2; c++) {
    console.log("6. first lap runs, c is", c);
  }
} catch (e) {
  console.log("7.", e.name + ":", e.message);
}
```

Explain **why** line 3 prints `1,3` and not `0,2`.
