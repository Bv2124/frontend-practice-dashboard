# WeakMap

What does this program print? Write your prediction first, then press **Run**.

```js
const wm = new WeakMap();
const key = { id: 1 };
wm.set(key, "secret");
console.log("1.", wm.get(key));

console.log("2.", wm.has(key), wm.has({ id: 1 }));

try {
  wm.set("str", 1);
} catch (error) {
  console.log("3.", error.constructor.name);
}

console.log("4.", wm.size, typeof wm.keys, typeof wm[Symbol.iterator]);

console.log("5.", wm);

wm.delete(key);
console.log("6.", wm.has(key));

const priv = new WeakMap();
class Counter {
  constructor() {
    priv.set(this, { count: 0 });
  }
  inc() {
    priv.get(this).count++;
    return this;
  }
  get value() {
    return priv.get(this).count;
  }
}
const counter = new Counter();
counter.inc().inc();
console.log("7.", counter.value, Object.keys(counter));
```

Which Map features are missing from WeakMap, and why?
