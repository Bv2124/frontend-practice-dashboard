# Closure counter

**A closure is a function that remembers the variables of the place where it was created, even after that place has finished running.**
Here each call of `makeCounter` creates a new private `count`.

## Analogy
A closure is a **backpack** the function carries around. Each counter gets its own backpack containing its own `count`.

## Output
```
1. a: 2
2. b: 1
3. a after detached inc: 4
4. a.count: undefined
5. typeof count: undefined
6. bad: 1 1 1
7. shared: 2
```

## Key points
- Every call to `makeCounter()` creates a new `count` variable and new inner functions that see it.
- Two counters never share state, because each has its own backpack.
- The inner functions keep working when detached from the object (`const inc = a.inc`), because they do not use `this`.
- `count` is not a property of the returned object, so it is private. You can only reach it through the functions.
- Declaring `let n = 0` **inside** the returned function resets it on every call, so it never counts.

## What to say in the interview
"The returned functions close over `count`, so it survives after `makeCounter` returns. Each call creates a separate scope, so counters are independent, and the variable cannot be touched from outside except through the methods."

## Common mistakes
- Putting the state inside the inner function (it resets every time).
- Using one shared variable outside the factory and wondering why all counters move together.
- Assuming that closures copy the value. They keep a live reference to the variable.

## Common follow-up questions
- How would you implement a `reset` method?
- Can closures cause memory leaks? When?
- How does the module pattern use closures for private state?
