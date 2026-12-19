# Compound components

Build a flexible `Tabs` component whose parts work together through shared implicit state, like `<select>` and `<option>`.

## Target API
```jsx
<Tabs defaultValue="account">
  <Tabs.List>
    <Tabs.Tab value="account">Account</Tabs.Tab>
    <Tabs.Tab value="billing">Billing</Tabs.Tab>
  </Tabs.List>
  <Tabs.Panel value="account">Account settings</Tabs.Panel>
  <Tabs.Panel value="billing">Billing settings</Tabs.Panel>
</Tabs>
```

## Requirements
1. `Tabs` keeps the active value in state (initial value from `defaultValue`) and shares it with its sub-components via Context. Optional `onChange(value)` callback.
2. `Tabs.List` renders `role="tablist"`. `Tabs.Tab` renders a button with `role="tab"` and `aria-selected`. Clicking it activates the tab.
3. `Tabs.Panel` renders `role="tabpanel"` and only shows content when its `value` is active.
4. Using `Tabs.Tab` outside `Tabs` throws a helpful error: `Tabs.Tab must be used inside <Tabs>`.
5. The consumer can reorder parts, add extra markup between them, and add as many tabs as they like with no change to `Tabs`.

## Expected behaviour
| Action | Result |
|---|---|
| Open the page | "Account" selected, account panel visible |
| Click **Billing** | Billing panel visible, `aria-selected` moves, `onChange("billing")` fires |
| Render `<Tabs.Tab>` alone | Clear error message |
