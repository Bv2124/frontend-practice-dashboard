# this in an object method, arrow function and extracted method

What does this program print? Write your prediction first, then press **Run**.

```js
const user = {
  name: "Ada",

  regular() {
    return this.name;
  },

  arrow: () => this.name,

  viaArrow() {
    return [1].map(() => this.name)[0];
  },

  viaFunction() {
    return [1].map(function () {
      return this.name;
    })[0];
  },
};

console.log("1. user.regular():", user.regular());
console.log("2. user.arrow():", user.arrow());
console.log("3. viaArrow:", user.viaArrow());
console.log("4. viaFunction:", user.viaFunction());

const extracted = user.regular;
console.log("5. extracted():", extracted());

const bound = user.regular.bind(user);
console.log("6. bound():", bound());

function strictThis() {
  "use strict";
  return this;
}
console.log("7. strict this:", strictThis());
console.log("8. sloppy this is global:", (function () { return this === globalThis; })());
```

For each line say what `this` is and why. Assume this file runs as a normal CommonJS script (Node's default).
