# Typing props

You get a small `Button` and `Badge` component written with `any`.
Give both of them **proper prop types**.

## Requirements
1. `Button` takes `label` (required string), `variant` (optional, only `"primary"` or `"danger"`), `disabled` (optional boolean) and `onClick` (required function with no arguments).
2. `Badge` takes `children` (anything React can render) and `count` (optional number).
3. Using `<Button variant="blue" />` must be a **type error**.
4. Keep the app working: it should render two buttons and a badge.

> Sandpack does not type-check, so the editor will not show red squiggles for every error. Hover over props to see the types you wrote, or switch to the Node scenarios (Check types) to practise compile errors.
