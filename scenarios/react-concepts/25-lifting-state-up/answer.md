# Lifting state up

**Lifting state up means moving shared state to the closest common ancestor of the components that need it, and passing it down as props.** The children become controlled components that report changes through callbacks.

## Analogy
Two clocks on different walls that must always agree. Instead of syncing them by hand, you remove one battery each and wire both to a single master clock in the hallway.

## Key points
- Data flows **down** (props), events flow **up** (callbacks). This is React's one-way data flow.
- Find the **closest common parent** of all components that read or write the data, and put the state there.
- Keep a **single source of truth**. Store the minimal state (`value` + `scale`), and **derive** everything else during render. Two copies of the same fact will drift apart.
- The child turns into a **controlled component**: `value` and `onChange` come from props.
- Do not over-lift. State that only one component uses should stay local, because lifting causes more components to re-render.
- When many levels sit between owner and consumer, lifting turns into **prop drilling**. At that point consider composition (children), Context or a store.
- Derived values like "is boiling" are plain variables, not state and not an effect.

```jsx
const celsius = scale === "f" ? convert(value, "f", "c") : value;
const fahrenheit = scale === "c" ? convert(value, "c", "f") : value;
```

## What to say in the interview
"When two components must stay in sync, I lift the state to their nearest common parent and pass value and onChange down. I store only the minimal source of truth, here the typed text and its scale, and derive the other temperature during render. That avoids syncing bugs and effects. If the tree gets deep I would move to composition or Context."

## Common mistakes
- Keeping separate state in each input and syncing with `useEffect` (extra renders, out-of-sync flicker).
- Storing both temperatures in state, or storing derived values.
- Converting while typing and writing the rounded result back into the field the user is editing (it fights the cursor). Keep the typed text for the active input.
- Forgetting to guard `NaN` for empty or invalid text.
- Lifting too high, so unrelated components re-render.

## Common follow-up questions
- What changes if there are 10 inputs (Celsius, Fahrenheit, Kelvin, ...)?
- How would you validate and show an error message?
- Compare lifting state up, Context and Redux for this problem.
- How does `key` interact with lifted state?
