# JSX basics: expressions, className, fragments

**JSX is JavaScript that looks like HTML.** Curly braces drop any JavaScript expression into the markup, and a few attributes are renamed because they clash with JavaScript words.

## Analogy
JSX is a **mail merge template**: the letter is fixed, and `{ }` are the slots where real values are filled in. A fragment is the **envelope-less stack of pages**: you hand over several pages without wrapping them in a box.

## Key points
- `{ }` takes an **expression** (a value): `{user.name}`, `{a + b}`, `{items.length}`. Statements such as `if` or `for` do not fit.
- `class` is written `className`, `for` is written `htmlFor`.
- Every tag must be closed: `<img />`, `<input />`, `<br />`.
- A component returns a single root. Use a fragment `<>...</>` to return siblings without an extra DOM node.
- Attributes take strings in quotes (`alt="x"`) or expressions in braces (`alt={user.name}`).

## What to say in the interview
"JSX is syntactic sugar for `React.createElement`. Braces hold any JavaScript expression. I use `className` instead of `class`, I self close empty tags, and I use a fragment when I need to return siblings without adding a wrapper div that could break layout like a flex or grid parent."

## Common mistakes
- Writing `class="card"` (it may seem to work, but it is not valid JSX style and linters flag it).
- Forgetting to close `<img>` or `<input>`.
- Putting an `if` statement inside braces (use a ternary or `&&` instead).
- Wrapping siblings in a needless `<div>`.

## Syntax cheat sheet
```jsx
<h2>{user.name}</h2>                         // expression in braces
<img src={user.avatar} alt={user.name} />    // self closing tag
<header className="profile-card">...</header> // className, not class
<>  <header /> <p /> </>                     // fragment, no extra DOM node
```
Why: braces are the bridge from JSX back to JavaScript, `className` avoids the reserved word, and a fragment keeps the DOM clean.

## Common follow-up questions
- When do you need `<Fragment key={id}>` instead of `<>`? (inside a list, a fragment needs a key)
- What does JSX compile to?
- How do you write inline styles? (`style={{ color: "red" }}`, an object, camelCase)
