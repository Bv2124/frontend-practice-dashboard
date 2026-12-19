# useId

**`useId` generates a unique, stable id for a component instance, identical on the server and the client.** It is meant for linking elements (label to input, input to description) for accessibility.

## Analogy
A seat number on a ticket. Every cinema screen reuses "Seat A1", but the screen number plus seat is unique. `useId` is that unique ticket per component instance, even if the same component is shown many times.

## Key points
- Call it at the top of the component: `const id = useId();`. The result is a string like `:r1:` (the exact format differs between React versions, so never parse it).
- It is **stable across renders** and **consistent between server and client**, which is the reason it exists. `Math.random()` or a counter would produce different ids on the server and the client, causing a **hydration mismatch**.
- Derive related ids from one call: `${id}-hint`, `${id}-error`. One `useId` per component is usually enough.
- Use it for `htmlFor` / `id`, `aria-describedby`, `aria-labelledby`, `aria-controls`, and `name` for radio groups.
- Do **not** use it for **list keys**: keys must come from your data. Ids are per component instance, not per data item.
- Avoid using it in CSS selectors or `querySelector`: the characters in the generated string may need escaping. Use classes or refs instead.
- Not needed when a `<label>` wraps the input (implicit association), but explicit ids are more robust with custom layouts.
- Multiple React roots on one page can collide: pass `identifierPrefix` to `createRoot`.

```jsx
const id = useId();
<label htmlFor={id}>Email</label>
<input id={id} aria-describedby={`${id}-hint`} />
<p id={`${id}-hint`}>We never share it.</p>
```

## What to say in the interview
"useId gives each component instance a unique stable id that matches between server and client, so I can wire labels and aria attributes without collisions when the component is rendered many times. I derive related ids by suffixing one base, I do not use it for keys or CSS selectors, and it avoids the hydration mismatch that random ids would cause."

## Common mistakes
- Hard coding ids in reusable components.
- Using `Math.random()` or `Date.now()` for ids (hydration mismatch and new id every render).
- Using `useId` for list `key`s.
- Calling `useId` inside loops or conditions (it is a hook).
- Parsing or depending on the format of the returned string.

## Common follow-up questions
- How do you generate ids for items in a list?
- What is `identifierPrefix` for?
- How do you make a form field accessible (label, description, error)?
- How would you test the label association with Testing Library?
