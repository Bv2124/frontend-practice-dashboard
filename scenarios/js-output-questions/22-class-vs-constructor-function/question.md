# class vs constructor function

What does this program print? Write your prediction first, then press **Run**.

```js
function PersonFn(name) {
  this.name = name;
}
PersonFn.prototype.hello = function () {
  return "hi " + this.name;
};

class PersonClass {
  #secret = "hidden";
  constructor(name) {
    this.name = name;
  }
  hello() {
    return "hi " + this.name;
  }
  reveal() {
    return this.#secret;
  }
}

console.log("1. typeof:", typeof PersonFn, typeof PersonClass);
console.log("2. same result:", new PersonFn("Ada").hello(), "|", new PersonClass("Ada").hello());

const result = PersonFn("Leak");
console.log("3. function without new:", result, "| leaked:", globalThis.name);
delete globalThis.name;
try {
  PersonClass("Ada");
} catch (e) {
  console.log("4.", e.name + ":", e.message);
}

console.log("5. hoisted function:", typeof LaterFn);
try {
  new LaterClass();
} catch (e) {
  console.log("6.", e.name + ":", e.message);
}
function LaterFn() {}
class LaterClass {}

const fnKeys = [];
for (const key in new PersonFn("x")) fnKeys.push(key);
const classKeys = [];
for (const key in new PersonClass("x")) classKeys.push(key);
console.log("7. for...in:", fnKeys.join(","), "|", classKeys.join(","));

const extracted = new PersonClass("Ada").hello;
try {
  extracted();
} catch (e) {
  console.log("8.", e.name + ":", e.message);
}

const person = new PersonClass("Ada");
console.log("9. private:", person.secret, person.reveal());
```

Predict each line, and note every place where a `class` behaves differently from a constructor function.
