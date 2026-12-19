# Render a list with map and key

Finish `TodoList` in `TodoList.jsx`. It receives a `todos` prop and renders them. The tests in `TodoList.test.jsx` are given.

```jsx
<TodoList todos={[{ id: 1, text: "Buy milk" }, { id: 2, text: "Walk dog" }]} />
```

| Input | Output |
|---|---|
| `todos` with 2 items | a `<ul>` with 2 `<li>` items, one per todo |
| `{ id: 1, text: "Buy milk" }` | an `<li>` whose text is `Buy milk` |
| every `<li>` | has a `key` that is the todo's `id` (not the index) |
| list is reordered | React MOVES the existing `<li>` elements instead of rewriting them |

## Syntax you need

`.map` turns an array into an array of elements, and JSX can render arrays:

```jsx
const fruits = [{ code: "a", name: "Apple" }, { code: "p", name: "Pear" }];
<ul>
  {fruits.map((fruit) => (
    <li key={fruit.code}>{fruit.name}</li>
  ))}
</ul>
```

`key` goes on the element returned by `map`. It must be unique among siblings and stable for the same item (an id from your data).

## How it is checked

- no React `unique "key" prop` warning is logged
- a `<ul>` with one `<li>` per todo
- each `<li>` shows its todo text
- after the list is reversed, each DOM node still belongs to the same todo (a real stable key)
