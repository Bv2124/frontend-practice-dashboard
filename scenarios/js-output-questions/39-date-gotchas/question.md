# Date gotchas

What does this program print? Write your prediction first, then press **Run**.

```js
const d = new Date(Date.UTC(2024, 0, 31, 12, 0, 0));
console.log("1.", d.toISOString());
console.log("2.", d.getUTCMonth());
console.log("3.", d.getUTCDay(), d.getUTCFullYear(), d.getUTCDate());

const e = new Date(d);
e.setUTCMonth(1);
console.log("4.", e.toISOString());

console.log("5.", new Date(Date.UTC(2023, 12, 1)).toISOString());
console.log("6.", new Date(Date.UTC(2024, 2, 0)).getUTCDate());

const a = new Date(Date.UTC(2020, 0, 1));
const b = a;
b.setUTCFullYear(2021);
console.log("7.", a.toISOString());

const x = new Date(0);
const y = new Date(0);
console.log("8.", x === y, x == y, +x === +y, x.getTime() === y.getTime());

console.log("9.", new Date(5000) - new Date(2000));

const bad = new Date("not a date");
console.log("10.", bad.getTime(), String(bad), isNaN(bad));

console.log("11.", new Date(Date.UTC(99, 0, 1)).getUTCFullYear());

console.log("12.", new Date("2024-03-10").toISOString());
```

Every date here is built from fixed UTC components, so the output is the same on every machine. Which lines would change in another time zone if you used the local getters?
