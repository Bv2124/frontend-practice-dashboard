# Props and children

Finish the `Card` component in `Card.jsx`. The tests in `Card.test.jsx` are given: press **Run tests** and make them go green.

Usage:

```jsx
<Card title="Tip" tone="warning">
  <p>Drink water</p>
</Card>
```

| Input | Output |
|---|---|
| `title="Tip"` | an `<h3>` that says `Tip` |
| content between the tags | rendered inside a `<div className="card-body">` |
| `tone="warning"` | the outer `<section>` gets the classes `card card-warning` |
| no `tone` given | defaults to `"info"` so the classes are `card card-info` |

Read the props by **destructuring in the parameter list** (not `props.title`).

## Syntax you need

Destructure the props object, and give a default value with `=`:

```jsx
function Badge({ label, color = "gray", children }) {
  return <span className={`badge badge-${color}`}>{label}{children}</span>;
}
```

`children` is the content between the tags:

```jsx
<Badge label="New"><b>!</b></Badge>   // children = <b>!</b>
```

A template string inside braces builds a class name from a variable: `` className={`a-${x}`} ``.

## How it is checked

- the title shows in an `h3`
- children are rendered inside `.card-body`
- the default tone is `info`
- a passed `tone` replaces the default
- the source destructures its props and never writes `props.`
