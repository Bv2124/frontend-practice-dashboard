// These tests are given. Read the names: each one is a requirement.
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import KeyCounter from "./KeyCounter";

// Count only the calls for "keydown" (React adds its own listeners elsewhere).
const keydownCalls = (spy) => spy.mock.calls.filter(([type]) => type === "keydown");

describe("KeyCounter (useEffect with cleanup)", () => {
  beforeEach(() => {
    document.title = "";
  });
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("sets the document title to 'Keys: 0' on mount", () => {
    render(<KeyCounter />);
    expect(document.title).toBe("Keys: 0");
  });

  it("counts key presses in the text and in the title", async () => {
    const user = userEvent.setup();
    render(<KeyCounter />);
    await user.keyboard("ab");
    expect(screen.getByText("Keys pressed: 2")).toBeInTheDocument();
    expect(document.title).toBe("Keys: 2");
  });

  it("adds exactly one keydown listener, even after re-renders", async () => {
    const add = vi.spyOn(window, "addEventListener");
    const user = userEvent.setup();
    render(<KeyCounter />);
    await user.keyboard("abc"); // three re-renders
    expect(keydownCalls(add)).toHaveLength(1);
  });

  it("removes the same listener when the component unmounts", () => {
    const add = vi.spyOn(window, "addEventListener");
    const remove = vi.spyOn(window, "removeEventListener");
    const { unmount } = render(<KeyCounter />);
    const handler = keydownCalls(add)[0][1];
    unmount();
    expect(keydownCalls(remove)).toHaveLength(1);
    expect(keydownCalls(remove)[0][1]).toBe(handler);
  });
});
