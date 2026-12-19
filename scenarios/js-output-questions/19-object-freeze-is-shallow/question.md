# Object.freeze is shallow

What does this program print? Write your prediction first, then press **Run**.

```js
const config = Object.freeze({
  port: 80,
  db: { host: "localhost" },
  list: [1],
});

config.port = 99;
config.extra = true;
delete config.port;
console.log("1. top level:", config.port, config.extra);

config.db.host = "remote";
config.list.push(2);
console.log("2. nested:", config.db.host, config.list.join(","));
console.log("3. frozen?", Object.isFrozen(config), Object.isFrozen(config.db));

function strictWrite() {
  "use strict";
  config.port = 1;
}
try {
  strictWrite();
} catch (e) {
  console.log("4.", e.name + ":", e.message);
}

try {
  Object.freeze([1]).push(2);
} catch (e) {
  console.log("5.", e.name + ":", e.message);
}

function deepFreeze(value) {
  Object.values(value).forEach((child) => {
    if (typeof child === "object" && child !== null) deepFreeze(child);
  });
  return Object.freeze(value);
}
const safe = deepFreeze({ db: { host: "localhost" } });
safe.db.host = "remote";
console.log("6. deep frozen host:", safe.db.host);
```

Predict each line. Which assignments are ignored, which succeed anyway, and which throw?
