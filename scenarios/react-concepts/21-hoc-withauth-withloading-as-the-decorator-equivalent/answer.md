# HOC (withAuth, withLoading) as the decorator equivalent

**A higher-order component (HOC) is a function that takes a component and returns a new component with extra behaviour.** It wraps the original the way a decorator wraps a function or class.

## Analogy
A phone case with a built-in battery. The phone (component) is unchanged, but the case adds a capability. You can stack cases, but too many make a brick (wrapper hell).

## Key points
- Signature: `const withX = (Wrapped) => (props) => ...`. It is a pure function, not a hook.
- **Forward props** (`{...props}`) so the wrapper is transparent, and inject new props deliberately.
- Typical HOCs: auth guards, loading and error wrappers, analytics, feature flags, `connect` from old Redux, `withRouter` from old React Router.
- Set `displayName` for readable DevTools and error messages.
- **Never create a HOC inside a component or render.** A new component type each render means a remount and lost state.
- Static methods are not copied automatically (use `hoist-non-react-statics`). Refs are not forwarded unless you use `forwardRef`.
- Compose: `compose(withAuth, withLoading)(Dashboard)`, outer first.
- **Today**: custom hooks (`useAuth()`, `useLoading`) are preferred for sharing logic because there is no extra wrapper and no prop collisions. HOCs still make sense for wrapping rendering (guards, layouts), and for class components.
- Compared with Angular or Python decorators: same intention (wrap and enhance without modifying), different mechanism (functions over components).

```jsx
function withLoading(Wrapped) {
  function WithLoading({ isLoading, ...rest }) {
    return isLoading ? <p>Loading...</p> : <Wrapped {...rest} />;
  }
  WithLoading.displayName = `withLoading(${Wrapped.displayName || Wrapped.name})`;
  return WithLoading;
}
```

## What to say in the interview
"A HOC is a function from component to component, the React equivalent of a decorator. I forward props, inject only what is needed, set displayName, and create the wrapped component once at module level. For new code I usually reach for a custom hook, but a HOC is still a good fit for guards like withAuth, where the wrapper decides whether to render at all."

## Common mistakes
- Defining the HOC call inside `render`, which remounts the child every update.
- Forgetting `{...props}`, so the wrapped component loses its props.
- Mutating the wrapped component (`Wrapped.prototype.x = ...`) instead of wrapping.
- Leaking HOC-only props (`isLoading`) into DOM elements.
- Losing the `ref` and the static methods.

## Common follow-up questions
- How do you type a HOC in TypeScript?
- How would you test a component wrapped in withAuth?
- Compare HOC, render props and hooks.
- How does `React.memo` relate to a HOC?
