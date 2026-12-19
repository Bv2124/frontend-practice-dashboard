/**
 * WHAT:  Tests for the CartRow component (React Native, run through react-native-web + jsdom).
 * WHY:   Interviewers want to see that you test behaviour: render with props, find things the
 *        way a user would, press them, and assert on text and on callbacks. No snapshots.
 * HOW:
 *   1. A small helper renders CartRow with vi.fn() callbacks (arrange).
 *   2. Find elements by text, testID and role + accessible name (the name is the accessibilityLabel).
 *   3. Press with user-event (RN Testing Library: userEvent.press) (act).
 *   4. Assert on text, attributes and what the callbacks received (assert).
 * EDGE CASES: quantity 1 (Decrease disabled) and the global `disabled` prop.
 * REAL APP: on a device project use @testing-library/react-native with the jest-expo preset
 *           and jest.fn() instead of vi.fn(). The queries and assertions stay the same.
 */
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import CartRow from "./CartRow";

const ITEM = { id: "p1", name: "Mug", price: 12 };

// STEP 1: one helper = less repetition. Each test gets its OWN fresh spies, so calls never leak.
function setup(props = {}) {
  const onIncrement = vi.fn();
  const onDecrement = vi.fn();
  const onRemove = vi.fn();
  render(
    <CartRow
      item={ITEM}
      quantity={2}
      onIncrement={onIncrement}
      onDecrement={onDecrement}
      onRemove={onRemove}
      {...props}
    />,
  );
  return { user: userEvent.setup(), onIncrement, onDecrement, onRemove };
}

describe("CartRow", () => {
  // STEP 2: render with props and read the visible text.
  it("renders the item name", () => {
    setup();
    expect(screen.getByText("Mug")).toBeInTheDocument();
  });

  it("shows the quantity and the line total (price x quantity)", () => {
    setup({ quantity: 2 });
    expect(screen.getByText("Qty: 2")).toBeInTheDocument();
    // INTERVIEW TIP: testID is for elements with no role or label of their own, like a total.
    expect(screen.getByTestId("line-total")).toHaveTextContent("$24.00");
  });

  it("can be found by its testID", () => {
    setup();
    expect(screen.getByTestId("cart-row-p1")).toBeInTheDocument();
    // queryBy* returns null when the element is absent: that is how you assert "not there".
    expect(screen.queryByTestId("cart-row-p2")).not.toBeInTheDocument();
  });

  // STEP 3: press buttons and check the callbacks.
  // INTERVIEW TIP: getByRole("button", { name }) proves the button is accessible, not only present.
  it("Increase, Decrease and Remove call their callback with the item id", async () => {
    const { user, onIncrement, onDecrement, onRemove } = setup({ quantity: 3 });

    // COMMON MISTAKE: forgetting `await` on a press. The assertion would run too early.
    await user.click(screen.getByRole("button", { name: "Increase Mug" }));
    expect(onIncrement).toHaveBeenCalledWith("p1");

    await user.click(screen.getByRole("button", { name: "Decrease Mug" }));
    expect(onDecrement).toHaveBeenCalledWith("p1");

    await user.click(screen.getByRole("button", { name: "Remove Mug" }));
    expect(onRemove).toHaveBeenCalledWith("p1");
    expect(onRemove).toHaveBeenCalledTimes(1);
  });

  // STEP 4: the edge rules. A disabled control must do nothing.
  it("disables Decrease when the quantity is 1 and pressing it does nothing", () => {
    const { onDecrement } = setup({ quantity: 1 });
    const decrease = screen.getByRole("button", { name: "Decrease Mug" });

    expect(decrease).toHaveAttribute("aria-disabled", "true");
    // fireEvent skips user-event's pointer-events check, so we can still "press" a disabled button.
    fireEvent.click(decrease);
    expect(onDecrement).not.toHaveBeenCalled();
    // The other buttons still work.
    expect(screen.getByRole("button", { name: "Increase Mug" })).not.toHaveAttribute("aria-disabled", "true");
  });

  it("disables every button when `disabled` is true and no callback is called", () => {
    const { onIncrement, onDecrement, onRemove } = setup({ quantity: 5, disabled: true });

    for (const name of ["Increase Mug", "Decrease Mug", "Remove Mug"]) {
      const button = screen.getByRole("button", { name });
      expect(button).toHaveAttribute("aria-disabled", "true");
      fireEvent.click(button);
    }

    expect(onIncrement).not.toHaveBeenCalled();
    expect(onDecrement).not.toHaveBeenCalled();
    expect(onRemove).not.toHaveBeenCalled();
  });

  it("recomputes the line total from the props (no snapshot needed)", () => {
    setup({ item: { id: "p2", name: "Plate", price: 4.5 }, quantity: 3 });
    expect(screen.getByTestId("line-total")).toHaveTextContent("$13.50");
    expect(screen.getByTestId("cart-row-p2")).toHaveStyle("flex-direction: row");
  });
});
