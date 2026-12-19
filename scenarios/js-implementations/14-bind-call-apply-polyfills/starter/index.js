/**
 * Add myCall, myApply and myBind to Function.prototype.
 * Do not use the native call / apply / bind inside. Read question.md for the rules.
 */

Function.prototype.myCall = function (context, ...args) {
  // TODO: `this` is the function. Put it on the context under a unique Symbol key,
  // call it as a method, delete the key, return the result.
};

Function.prototype.myApply = function (context, argsArray) {
  // TODO: same as myCall, but the arguments come as an array (null / undefined means none).
};

Function.prototype.myBind = function (context, ...boundArgs) {
  // TODO: return a new function that calls the original with context and [...boundArgs, ...laterArgs].
  // TODO: when called with `new` (new.target), ignore the bound context.
};

// ---------- demo (do not change) ----------
function main() {
  function greet(greeting, punctuation) {
    return `${greeting}, ${this.name}${punctuation}`;
  }
  const user = { name: "Ana" };

  console.log("1. myCall (expect Hi, Ana!):", greet.myCall(user, "Hi", "!"));
  console.log("2. myApply (expect Hello, Ana?):", greet.myApply(user, ["Hello", "?"]));

  const hey = greet.myBind(user, "Hey");
  console.log("3. myBind (expect Hey, Ana...):", hey("..."));
  console.log("4. no leftover keys (expect []):", Object.getOwnPropertySymbols(user));

  function Point(x, y) {
    this.x = x;
    this.y = y;
  }
  const BoundPoint = Point.myBind({ ignored: true }, 1);
  const point = new BoundPoint(2);
  console.log("5. new with bound function (expect x=1, y=2, Point):", point?.x, point?.y, point instanceof Point);
}

try {
  main();
} catch (error) {
  console.log("Not working yet:", error.message);
}
