# Write the tests: test a React Native component

**Test a React Native component the way a user uses it: render it with props, find things by role, label or testID, press them, and assert on what is visible or what a callback received.** Do not test implementation details or snapshots.

## Analogy
A component test is a **crash-test dummy that sits in the seat and presses the buttons**. It does not open the engine (state, hooks) to check the gears; it checks the dashboard (text) and whether the horn (callback) sounded when the button was pressed.

## Key points
- **Arrange / Act / Assert**: render with props, press, then assert.
- Callbacks are spies: `const onRemove = vi.fn();` (`jest.fn()` on a jest-expo project) and `expect(onRemove).toHaveBeenCalledWith("p1")`.
- Query priority: `getByRole("button", { name })` and `getByText` first (they prove accessibility), `getByTestId` for things without text or role (RN `testID`, the web `data-testid`).
- Use `queryBy*` to assert that something is absent, `findBy*` / `waitFor` for async changes.
- Disabled state: RN `accessibilityState={{ disabled: true }}` or `disabled` on `Pressable`; assert `toHaveAttribute("aria-disabled", "true")` here, `toBeDisabled()` in RN Testing Library, and that the handler was not called.
- Prefer behaviour assertions over snapshots: snapshots break on harmless style changes and nobody reads the diff.
- **On a real Expo project**: `npx expo install jest-expo jest @testing-library/react-native`, preset `"jest-expo"` in `package.json`. Tests look like this:

```jsx
import { render, screen, userEvent } from "@testing-library/react-native";

it("calls onRemove", async () => {
  const user = userEvent.setup();
  const onRemove = jest.fn();
  render(<CartRow item={ITEM} quantity={2} onRemove={onRemove} ... />);
  await user.press(screen.getByRole("button", { name: "Remove Mug" }));
  expect(onRemove).toHaveBeenCalledWith("p1");
});
```
- Native modules (expo-camera, expo-location) are mocked with `jest.mock("expo-camera", ...)`; this repo's react-native is aliased to react-native-web so the same tests run in the browser DOM.

## What to say in the interview
"I render the component with props, find elements the way a user would (role and accessible name first, `testID` as the fallback), press them with user-event and assert on visible text and on the arguments my `jest.fn()` callbacks received. I test the edge rules too, like a disabled button doing nothing. I avoid snapshots and I never test state directly. On a device project I use `@testing-library/react-native` with the `jest-expo` preset."

## Common mistakes
- Testing implementation (hook state, internal functions) instead of output.
- Snapshot tests as the only test.
- Querying by `testID` everywhere (does not prove the button is accessible).
- Forgetting `await` on `user.click` / `user.press`.
- A fresh `vi.fn()` shared across tests without clearing (calls leak); create them inside each test or `vi.clearAllMocks()`.
- Asserting a disabled button "works" by only checking it is rendered, without pressing it.
- Floating point surprises in totals (`$24.00` is formatted with `toFixed(2)` in the component).

## Syntax cheat sheet
```jsx
const onRemove = vi.fn();
render(<CartRow item={ITEM} quantity={2} onRemove={onRemove} />);

screen.getByText("Qty: 2");
screen.getByTestId("line-total");
screen.getByRole("button", { name: "Remove Mug" });
screen.queryByText("Gone");                      // null when absent

const user = userEvent.setup();
await user.click(button);                        // RN Testing Library: await user.press(button)
expect(onRemove).toHaveBeenCalledWith("p1");
expect(onRemove).toHaveBeenCalledTimes(1);
expect(button).toHaveAttribute("aria-disabled", "true");
expect(totalEl).toHaveTextContent("$24.00");
expect(rowEl).toHaveStyle("flex-direction: row");
```

## Common follow-up questions
- getByRole vs getByTestId: which one and why?
- How do you test a screen that uses navigation or a context provider?
- How do you mock a native module such as expo-camera in jest-expo?
- When is a snapshot test acceptable?
