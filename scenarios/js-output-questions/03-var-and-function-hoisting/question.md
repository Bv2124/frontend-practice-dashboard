# var and function hoisting

What does this program print? Write your prediction first, then press **Run**.

```js
console.log("1. typeof a:", typeof a);
console.log("2. a:", a);
var a = 5;
console.log("3. a after assignment:", a);

console.log("4. hoisted():", hoisted());
function hoisted() {
  return "I am hoisted";
}

console.log("5. typeof expr:", typeof expr);
try {
  expr();
} catch (e) {
  console.log("6.", e.name + ":", e.message);
}
var expr = function () {
  return "never reached above";
};

console.log("7. typeof dup before:", typeof dup);
var dup = 1;
function dup() {}
console.log("8. typeof dup after:", typeof dup);
```

Explain what is **hoisted** in each case and what exactly is moved up (the declaration, the value, or both).
