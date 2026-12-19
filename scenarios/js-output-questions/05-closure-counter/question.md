# Closure counter

What does this program print? Write your prediction first, then press **Run**.

```js
function makeCounter() {
  let count = 0;
  return {
    inc() {
      return ++count;
    },
    dec() {
      return --count;
    },
    get() {
      return count;
    },
  };
}

const a = makeCounter();
const b = makeCounter();
a.inc();
a.inc();
b.inc();
console.log("1. a:", a.get());
console.log("2. b:", b.get());

const inc = a.inc;
inc();
inc();
console.log("3. a after detached inc:", a.get());

console.log("4. a.count:", a.count);
console.log("5. typeof count:", typeof count);

const bad = () => {
  let n = 0;
  return ++n;
};
console.log("6. bad:", bad(), bad(), bad());

let shared = 0;
const x = () => ++shared;
const y = () => ++shared;
x();
console.log("7. shared:", y());
```

Explain **where** the count lives and who can change it.
