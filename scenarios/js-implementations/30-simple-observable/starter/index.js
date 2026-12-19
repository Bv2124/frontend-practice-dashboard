// Implement Observable, then run and read the labelled output.

class Observable {
  constructor(subscribeFn) {
    // TODO: store subscribeFn (do NOT run it yet: observables are lazy)
  }

  subscribe(observerOrFn) {
    // TODO: normalise a function into { next }
    // TODO: build a safe observer that ignores values after complete / error / unsubscribe
    // TODO: run subscribeFn, keep its teardown, return { unsubscribe }
    return { unsubscribe() {} };
  }

  map(fn) {
    // TODO: return a new Observable that forwards fn(value)
    return undefined;
  }
}

// ---- demo (do not change) ----
const source = new Observable((observer) => {
  observer.next(1);
  observer.next(2);
  observer.complete();
  observer.next(3); // must be ignored
});
const values = [];
source.subscribe({ next: (v) => values.push(v), complete: () => values.push("done") });
console.log("1. values:", values.join(","));
const mapped = source.map ? source.map((x) => x * 10) : undefined;
const mappedValues = [];
mapped && mapped.subscribe((v) => mappedValues.push(v));
console.log("2. mapped:", mappedValues.join(","));
