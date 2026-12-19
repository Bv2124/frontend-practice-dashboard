# Render props

**A render prop is a prop whose value is a function that a component calls to decide what to render.** The component supplies the data and behaviour, the caller supplies the markup.

## Analogy
A photo booth with a template slot. The booth takes the picture (logic), and you decide the frame that goes around it (rendering).

## Key points
- Two spellings, same idea: `<Mouse render={({x, y}) => ...} />` and `<Mouse>{({x, y}) => ...}</Mouse>` (children as a function).
- The component is **headless**: no opinion about UI, so it is reusable by many different views.
- Compared with a HOC: no wrapper component injecting props with possible name clashes, and the data flow is visible in the JSX.
- Compared with a custom hook: hooks do the same job with less nesting (`const {x, y} = useMouse()`). Render props nest deeper ("callback hell" in JSX).
- Still useful when the logic must **render something around the children** (a list virtualiser, a `<Formik>` form, a `<Downshift>` dropdown) or when you are in class components.
- Performance: an inline arrow function is a new function every render. It only matters if the component is wrapped in `React.memo`, because the changed prop defeats it.
- Name the function props clearly (`render`, `children`, `renderItem`, `renderEmpty`).

```jsx
// the same logic as a hook
function useMouse() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const onMouseMove = (e) => setPos({ x: e.nativeEvent.offsetX, y: e.nativeEvent.offsetY });
  return [pos, onMouseMove];
}
```

## What to say in the interview
"A render prop is inversion of control: the component owns state and behaviour and calls a function I pass to render it. It lets many UIs share one piece of logic. Today I prefer custom hooks for plain logic sharing because they avoid nesting, but I still use render props for things like renderItem in lists or when a component must wrap the output."

## Common mistakes
- Defining a new component inside the render function, which remounts it each time. Calling a function is fine, declaring a component inline is not.
- Forgetting that `render` might be missing: handle it or document it as required.
- Deeply nested render props that nobody can read. Extract components or use hooks.
- Reading the mouse position from `clientX` and forgetting to offset it by the box position.
- Passing an inline function to a memoized child and wondering why `memo` does nothing.

## Common follow-up questions
- Convert this render prop to a hook. What do you gain?
- How do you pass multiple render props (`renderHeader`, `renderRow`)?
- How would you type a render prop in TypeScript?
- How does `children` as a function differ from a `render` prop?
