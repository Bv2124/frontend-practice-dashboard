// TODO: write your prediction first. Add it here as comments, then press Run.
// Prediction:

function greet(greeting, punctuation) {
  return greeting + ", " + this.name + punctuation;
}

const ada = { name: "Ada" };
const bob = { name: "Bob" };

console.log("1. call:", greet.call(ada, "Hi", "!"));

console.log("2. apply:", greet.apply(bob, ["Hello", "?"]));

const greetAda = greet.bind(ada, "Hey");
console.log("3. bound:", greetAda("."));

console.log("4. call on bound:", greetAda.call(bob, "!"));

console.log("5. names:", greet.name, "|", greetAda.name);
console.log("6. lengths:", greet.length, "|", greetAda.length);

const numbers = [4, 9, 2];
console.log("7. max:", Math.max.apply(null, numbers));

const lost = greet;
console.log("8. plain call:", lost("Yo", "!"));
