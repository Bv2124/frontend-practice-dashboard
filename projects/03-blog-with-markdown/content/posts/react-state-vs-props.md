---
title: React state versus props
date: 2025-02-10
tags: react, fundamentals
summary: Props come from the parent and are read only. State belongs to the component and can change.
---
**Props** are the inputs a component receives. **State** is the memory a component owns.

## Rules of thumb

1. If a value never changes, make it a constant.
2. If the parent knows it, pass it down as a prop.
3. If it changes over time and only this component cares, keep it in state.
4. If two siblings need it, lift the state up to their parent.

## Never mutate state

```js
// wrong: React cannot see this change
todos.push(newTodo);

// right: a new array
setTodos([...todos, newTodo]);
```

Remember: *derive* values during render instead of copying them into state.
