/**
 * WHAT:  A counter factory that keeps private state in a closure.
 * WHY:   The standard closure question: it shows what a closure really remembers.
 * HOW:
 *   1. makeCounter creates a local count variable.
 *   2. It returns functions that read and change that variable.
 *   3. Every call to makeCounter gets its own count.
 * EDGE CASES: detached methods, and state declared in the wrong scope.
 */

// STEP 1: the factory. count lives in this call's scope and survives after return.
// Analogy: a backpack that goes wherever the returned functions go.
function makeCounter() {
  let count = 0;
  return {
    inc() {
      return ++count;
    },
    dec() {
      return --count;
    },
    get() {
      return count;
    },
  };
}

// STEP 2: two counters, two backpacks.
const a = makeCounter();
const b = makeCounter();
a.inc();
a.inc();
b.inc();
console.log("1. a:", a.get());
console.log("2. b:", b.get());

// STEP 3: detaching a method is fine. It uses the closure, not this.
// INTERVIEW TIP: contrast this with a method that relies on this (it would break).
const inc = a.inc;
inc();
inc();
console.log("3. a after detached inc:", a.get());

// STEP 4: count is private. Only the functions can reach it.
console.log("4. a.count:", a.count);
console.log("5. typeof count:", typeof count);

// STEP 5: state declared inside the inner function is recreated every call.
// COMMON MISTAKE: putting "let n = 0" inside the function that should remember it.
const bad = () => {
  let n = 0;
  return ++n;
};
console.log("6. bad:", bad(), bad(), bad());

// STEP 6: a shared outer variable is shared by everyone.
let shared = 0;
const x = () => ++shared;
const y = () => ++shared;
x();
console.log("7. shared:", y());
