# Render a list with map and key

**To render a list, map an array to elements inside braces and give each element a stable, unique `key`.** React uses the key to know which item is which between renders.

## Analogy
Keys are **name tags at a party**. If you re-seat everyone, name tags let you say "Priya moved to table 3". With only seat numbers (index), you would think the person in seat 1 simply changed into someone else.

## Key points
- `.map` returns a new array of elements; JSX renders arrays directly.
- `key` goes on the outermost element inside the map (a fragment needs `<Fragment key=...>`).
- Use a stable id from the data. Index is only fine for a static list that is never reordered, filtered or inserted into.
- `key` is not a prop: the child can not read it. Pass the id separately if needed.
- Keys only need to be unique among **siblings**, not globally.

## What to say in the interview
"I map the data to elements and key each one by its database id. Keys let React match old and new items, so reordering moves DOM nodes and keeps state like input text. With index keys React matches by position, which causes wrong state and wasted re-renders when the list changes."

## Common mistakes
- Using the index as the key for a list that can change.
- Using `Math.random()` as the key (a new key every render remounts everything).
- Putting the key on an inner element instead of the one returned by `map`.
- Forgetting `return` when using braces in the arrow function.

## Syntax cheat sheet
```jsx
<ul>
  {todos.map((todo) => (
    <li key={todo.id}>{todo.text}</li>
  ))}
</ul>
```
Why: `map` produces one element per item, and `key={todo.id}` gives React a stable identity for each of them.

## Common follow-up questions
- What happens to an input's typed text if the list uses index keys and you delete the first row?
- How do you render a list with a fragment per item? (`<Fragment key={id}>`)
- How would you render an empty state? (`todos.length === 0 ? ... : ...`)
