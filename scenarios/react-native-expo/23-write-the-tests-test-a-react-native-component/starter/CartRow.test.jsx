import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import CartRow from "./CartRow";

const ITEM = { id: "p1", name: "Mug", price: 12 };

describe("CartRow", () => {
  it("renders the item name", () => {
    render(<CartRow item={ITEM} quantity={2} onIncrement={vi.fn()} onDecrement={vi.fn()} onRemove={vi.fn()} />);
    expect(screen.getByText("Mug")).toBeInTheDocument();
  });

  // TODO: write these tests. `it.todo` shows them as pending until you do.
  it.todo("shows the quantity and the line total (price x quantity)");
  it.todo("can be found by its testID");
  it.todo("Increase, Decrease and Remove call their callback with the item id");
  it.todo("disables Decrease when the quantity is 1 and pressing it does nothing");
  it.todo("disables every button when `disabled` is true and no callback is called");

  // Hint: const user = userEvent.setup(); await user.click(screen.getByRole("button", { name: "Increase Mug" }));
  // Hint: expect(onIncrement).toHaveBeenCalledWith("p1");
  void userEvent;
});
