# Composition with children

**Composition means building components by combining smaller ones, passing content in through `children` and slot props rather than through ever-growing configuration props.** React favours composition over inheritance.

## Analogy
A picture frame. The frame (component) provides the border and hanging hook; you choose the picture (children). A frame that only holds "a photo of a cat" needs a new frame for every picture.

## Key points
- `children` is just a prop. It can be text, elements, arrays or even a function (render prop).
- **Slots**: any prop can hold JSX (`header`, `footer`, `icon`). This replaces lots of boolean and string props.
- Composition also **removes prop drilling**: the parent that owns the data renders the deep component directly and passes it down as `children`, so the middle layers never see the data.
- **Performance bonus**: elements passed as `children` are created by the *outer* component. When the wrapper re-renders from its own state, `props.children` is the same object, so React skips re-rendering them (the same bail-out rule as identical element references).
- That trick fails if the wrapper receives children that depend on its state, or if the parent itself re-renders (then new elements are created).
- Use `React.memo` when the props change rarely but the parent renders often. Use children composition when the state lives in a wrapper.
- No inheritance: reuse comes from composition and hooks.

```jsx
function ColorScope({ children }) {
  const [color, setColor] = useState("white");
  return <div style={{ background: color }}>{children}</div>; // children do not re-render
}
// <ColorScope><SlowTree /></ColorScope>
```

## What to say in the interview
"I prefer composition to configuration. Instead of a Card with ten props I give it slots and children. It also helps performance: when state lives in a wrapper and the expensive part is passed as children, the elements come from the parent, so a state change in the wrapper does not re-render them. If the parent re-renders I would reach for memo."

## Common mistakes
- Adding a prop for every variation (`showFooter`, `footerText`, `footerButton`...).
- Moving state UP to a parent that then re-renders a big subtree, when the state could live in a small wrapper that takes `children`.
- Expecting the trick to work when the children are created inside the wrapper itself.
- Passing `children` and also reading `props.children.map` as an array when it might be a single element (use `Children.toArray`).
- Using `cloneElement` where Context or a render prop would be clearer.

## Common follow-up questions
- How does this relate to the "move state down" optimisation?
- How would you restrict the type of children (TypeScript)?
- When is `Children.map` or `cloneElement` appropriate?
- Composition vs Context for sharing data deeply?
