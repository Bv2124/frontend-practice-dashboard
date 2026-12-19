# Props and children

**Props are the arguments of a component:** React passes one object, the caller fills it with attributes, and the component only reads it. **`children`** is a special prop holding whatever JSX sits between the opening and closing tags.

## Analogy
A component is a **coffee machine**. Props are the buttons you press before it starts (size, milk). `children` is the cup you slide under it: the machine does not care what the cup is, it just puts it in the right place.

## Key points
- Props flow **down** (parent to child) and are **read only**.
- Destructure in the parameter list: `function Card({ title, tone = "info", children })`.
- A default value (`tone = "info"`) applies when the prop is `undefined` (missing). `null` does NOT trigger the default.
- `children` can be text, one element, an array or nothing.
- Pass strings with quotes (`title="Tip"`), everything else in braces (`count={3}`, `onClick={fn}`).

## What to say in the interview
"Props are the read only inputs of a component. I destructure them in the signature, give optional ones a default value, and use `children` when the parent should decide what goes inside, like a layout or a card. Data goes down through props, events go up through callback props."

## Common mistakes
- Mutating props (`props.title = "x"`); props are read only.
- Forgetting `{children}` so the content never shows.
- Writing `title=3` instead of `title={3}`, or `count="3"` and then doing math on a string.
- Expecting `tone = "info"` to apply when the caller passes `tone={null}`.

## Syntax cheat sheet
```jsx
function Card({ title, tone = "info", children }) {   // destructure + default
  return (
    <section className={`card card-${tone}`}>         // template string in braces
      <h3>{title}</h3>
      <div className="card-body">{children}</div>     // children slot
    </section>
  );
}
```
Why: destructuring documents the inputs at a glance, the default removes `undefined` checks, and `{children}` is the slot where the caller's JSX lands.

## Common follow-up questions
- How would you type these props in TypeScript? (`React.ReactNode` for children)
- What is prop drilling and how do you avoid it? (context, composition)
- What does the spread `{...rest}` do in a props list?
