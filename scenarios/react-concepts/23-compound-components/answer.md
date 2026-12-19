# Compound components

**Compound components are a set of components that share implicit state through a common parent, so the consumer composes them freely.** Think `<select>` with `<option>`, or `Tabs`, `Accordion`, `Menu` in UI libraries.

## Analogy
LEGO bricks that come with a baseplate. The baseplate (parent) knows the grid and keeps track of what is placed. You pick and arrange the bricks (children) however you want.

## Key points
- Parent owns state and exposes it with **Context**. Children read it with a hook.
- The API is declarative and flexible: no giant `tabs=[{...}]` prop, no `renderTab` props, consumers can insert their own markup.
- Attach children as statics (`Tabs.Tab`) so the relationship is obvious and imports stay short.
- Provide a **hook with a guard** (`useTabs`) that throws if there is no provider, so misuse fails loudly.
- Alternative implementations: `React.Children.map` + `cloneElement` (works only for direct children, fragile) or Context (works at any depth). Context is the modern choice.
- **Accessibility** comes built in: `role="tablist"`, `role="tab"`, `aria-selected`, `role="tabpanel"`, and arrow key navigation with roving `tabIndex`.
- Support controlled and uncontrolled use: `value` + `onChange`, or `defaultValue`.
- Memoize the context value (`useMemo`) when the parent can re-render often.
- Real world examples: Radix UI, Reach UI, Headless UI, Material UI `Tabs/Tab`.

## What to say in the interview
"I put the state in the parent, expose it through Context, and write small sub-components that read it. A useTabs hook throws if it is used outside the parent. This gives the consumer full layout control and keeps accessibility attributes inside the library. I would also support controlled and uncontrolled modes and add arrow-key navigation."

## Common mistakes
- Using `cloneElement` on `children`, which breaks as soon as someone wraps a tab in a div.
- Forgetting the guard, so a missing provider gives a confusing "cannot destructure null".
- Rendering all panels and hiding them with CSS when they are expensive (mount only the active one, or use `hidden`).
- Missing ARIA roles and keyboard support.
- Creating the context value inline and re-rendering every consumer on any parent render.

## Common follow-up questions
- Compound components vs render props vs a config prop: when each?
- How do you add keyboard navigation?
- How do you make an `Accordion` where several items can be open?
- How would you type it in TypeScript?
