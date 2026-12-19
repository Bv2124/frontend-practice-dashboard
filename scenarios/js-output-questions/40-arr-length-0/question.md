# arr.length = 0

What does this program print? Write your prediction first, then press **Run**.

```js
const a = [1, 2, 3, 4];
const ref = a;
a.length = 2;
console.log("1.", a);

a.length = 4;
console.log("2.", a);

a.length = 0;
console.log("3.", a, ref === a, ref);

let b = [1, 2, 3];
const alias = b;
b = [];
console.log("4.", alias, b);

const c = [1, 2, 3];
const alias2 = c;
c.length = 0;
console.log("5.", alias2);

const d = [1, 2, 3];
d[5] = 6;
console.log("6.", d.length, d);

try {
  [].length = -1;
} catch (error) {
  console.log("7.", error.constructor.name);
}

const e = [1, 2, 3];
const removed = e.splice(0);
console.log("8.", e, removed);
```

Why do `alias` and `b` end up different in lines 4 and 5?
