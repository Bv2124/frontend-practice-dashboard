# Getters and setters

What does this program print? Write your prediction first, then press **Run**.

```js
const user = {
  first: "Ada",
  last: "Lovelace",
  get fullName() {
    return this.first + " " + this.last;
  },
  set fullName(value) {
    const [first, last] = value.split(" ");
    this.first = first;
    this.last = last;
  },
};

console.log("1. get:", user.fullName);
user.fullName = "Grace Hopper";
console.log("2. after set:", user.first, "|", user.last);

console.log("3. keys:", Object.keys(user).join(","));
console.log("4. JSON:", JSON.stringify(user));

console.log("5. descriptor:", Object.keys(Object.getOwnPropertyDescriptor(user, "fullName")).join(","));

const readOnly = {
  get id() {
    return 42;
  },
};
readOnly.id = 7;
console.log("6. getter only:", readOnly.id);

class Temperature {
  #celsius = 0;
  get fahrenheit() {
    return (this.#celsius * 9) / 5 + 32;
  }
  set fahrenheit(value) {
    if (typeof value !== "number") throw new TypeError("number expected");
    this.#celsius = ((value - 32) * 5) / 9;
  }
  get celsius() {
    return this.#celsius;
  }
  forceCelsius(value) {
    this.celsius = value;
  }
}

const temp = new Temperature();
temp.fahrenheit = 212;
console.log("7. celsius:", temp.celsius, "| fahrenheit:", temp.fahrenheit);
console.log("8. own keys:", Object.keys(temp).length, "| on prototype:", "fahrenheit" in temp);

try {
  temp.fahrenheit = "hot";
} catch (e) {
  console.log("9.", e.name + ":", e.message);
}
try {
  temp.forceCelsius(5);
} catch (e) {
  console.log("10.", e.name + ":", e.message);
}
```

Predict each line, then explain how accessor properties differ from data properties (including `Object.keys` and `JSON.stringify`).
