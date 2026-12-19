import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import Counter from "./Counter";

describe("Counter", () => {
  it("renders with count 0", () => {
    render(<Counter />);
    expect(screen.getByText("Count: 0")).toBeInTheDocument();
  });

  // TODO: write these tests. `it.todo` shows them as pending until you do.
  it.todo("increments when Increment is clicked");
  it.todo("decrements when Decrement is clicked");
  it.todo("resets to 0 when Reset is clicked");

  // Hint: const user = userEvent.setup(); await user.click(screen.getByRole("button", { name: "Increment" }));
  void userEvent;
});
