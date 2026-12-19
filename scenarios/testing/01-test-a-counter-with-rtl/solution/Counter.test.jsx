/**
 * WHAT:  Tests for the Counter component with React Testing Library + Vitest.
 * WHY:   Interviewers want to see that you test behaviour (what the user sees), not internals.
 * HOW:
 *   1. render() the component.
 *   2. Find elements by their accessible role or text.
 *   3. Interact with userEvent (async).
 *   4. Assert on the visible result.
 * EDGE CASES: decrementing below zero is allowed in this component, so it is not tested.
 */
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import Counter from "./Counter";

describe("Counter", () => {
  // STEP 1: the starting state.
  it("renders with count 0", () => {
    render(<Counter />);
    expect(screen.getByText("Count: 0")).toBeInTheDocument();
  });

  // STEP 2: one click.
  // INTERVIEW TIP: prefer getByRole("button", { name }) because it also proves the button is accessible.
  it("increments when Increment is clicked", async () => {
    const user = userEvent.setup();
    render(<Counter />);

    // COMMON MISTAKE: forgetting `await`. The assertion would run before React updates.
    await user.click(screen.getByRole("button", { name: "Increment" }));

    expect(screen.getByText("Count: 1")).toBeInTheDocument();
  });

  // STEP 3: a sequence of clicks.
  it("decrements when Decrement is clicked", async () => {
    const user = userEvent.setup();
    render(<Counter />);

    await user.click(screen.getByRole("button", { name: "Increment" }));
    await user.click(screen.getByRole("button", { name: "Decrement" }));

    expect(screen.getByText("Count: 0")).toBeInTheDocument();
  });

  // STEP 4: reset after several clicks.
  it("resets to 0 when Reset is clicked", async () => {
    const user = userEvent.setup();
    render(<Counter />);

    const increment = screen.getByRole("button", { name: "Increment" });
    await user.click(increment);
    await user.click(increment);
    await user.click(increment);
    expect(screen.getByText("Count: 3")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Reset" }));
    expect(screen.getByText("Count: 0")).toBeInTheDocument();
  });
});
