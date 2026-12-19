// Implement the EventEmitter class, then run this file and read the labelled output.

class EventEmitter {
  on(event, fn) {
    // TODO: store fn in a Map<string, Function[]> and return this
    return undefined;
  }

  off(event, fn) {
    // TODO: remove that exact listener (also the ones added with once)
    return undefined;
  }

  once(event, fn) {
    // TODO: wrap fn so it removes itself, then calls fn
    return undefined;
  }

  emit(event, ...args) {
    // TODO: call every listener with args, return true if any ran
    return undefined;
  }
}

// ---- demo (do not change) ----
const e = new EventEmitter();
const calls = [];
const a = (...args) => calls.push(["a", ...args]);
console.log("1. on returns this:", e.on("x", a) === e);
console.log("2. emit result:", e.emit("x", 1, 2), JSON.stringify(calls));
console.log("3. emit without listeners:", e.emit("nobody"));
e.once("y", a);
e.emit("y", "first");
e.emit("y", "second");
console.log("4. once ran once:", JSON.stringify(calls));
