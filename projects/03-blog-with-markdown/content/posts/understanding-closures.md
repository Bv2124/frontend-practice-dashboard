---
title: Understanding closures without the jargon
date: 2025-03-02
tags: javascript, fundamentals
summary: A closure is a function that remembers the variables around it. Here is why that matters.
---
A **closure** is a function that keeps access to the variables from the place where it was created, even after that place has finished running.

## A tiny example

```js
function makeCounter() {
  let count = 0;
  return () => ++count;
}

const next = makeCounter();
next(); // 1
next(); // 2
```

The inner function carries `count` around like a backpack. Nobody else can touch it.

## Why interviewers ask

- It shows you understand scope.
- It explains stale values in `useEffect` and event handlers.
- It is the basis of `debounce`, `once` and `memoize`.

> If a callback shows an old value, ask yourself which render it was created in.

Read more on [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures).
