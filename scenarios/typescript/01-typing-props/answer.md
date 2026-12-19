# Typing props

**Props typing** tells TypeScript which inputs a component accepts. The compiler then catches wrong or missing props before the app runs.

## Analogy
A prop type is the **order form** of a restaurant: you must tick the required boxes, optional extras are allowed, and you cannot order something that is not on the menu.

## Key points
- `interface ButtonProps { label: string; onClick: () => void; variant?: "primary" | "danger" }`.
- `?` makes a prop optional; its type becomes `T | undefined`.
- A **union of string literals** is stricter than `string` and gives autocomplete.
- `children` is `React.ReactNode` (strings, numbers, elements, arrays, `null`).
- Do not use `React.FC` just to get `children`. Plain function components are fine.
- Defaults live in the destructuring: `({ variant = "primary" })`.

## What to say in the interview
"I define an interface for the props, mark optional ones with `?`, use literal unions for variants, and type `children` as `ReactNode`. For wrapper components I extend native attributes with `React.ComponentProps<'button'>`."

## Common mistakes
- Using `any` or `object`, which switches the safety off.
- Typing `onClick` as `Function`.
- Making every prop optional "to be safe".

## Common follow-up questions
- `interface` vs `type`?
- How do you type a generic component such as `List<T>`?
- How do you forward a `ref`?
