// These tests are given. Read the names: each one is a requirement.
import { Profiler } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import SearchBox from "./SearchBox";

describe("SearchBox (useRef)", () => {
  it("focuses the input when it mounts", () => {
    render(<SearchBox />);
    expect(screen.getByLabelText("Search")).toHaveFocus();
  });

  it("'Focus search' puts the focus back into the input", async () => {
    const user = userEvent.setup();
    render(<SearchBox />);
    await user.click(screen.getByRole("button", { name: "Show count" })); // moves focus away
    expect(screen.getByLabelText("Search")).not.toHaveFocus();
    await user.click(screen.getByRole("button", { name: "Focus search" }));
    expect(screen.getByLabelText("Search")).toHaveFocus();
  });

  it("counting clicks in a ref does not re-render the component", async () => {
    const user = userEvent.setup();
    const onRender = vi.fn(); // Profiler calls this on every commit
    render(
      <Profiler id="box" onRender={onRender}>
        <SearchBox />
      </Profiler>,
    );
    const commitsBefore = onRender.mock.calls.length;
    const button = screen.getByRole("button", { name: "Focus search" });
    await user.click(button);
    await user.click(button);
    await user.click(button);
    expect(onRender.mock.calls.length).toBe(commitsBefore);
  });

  it("'Show count' displays the number of focus clicks kept in the ref", async () => {
    const user = userEvent.setup();
    render(<SearchBox />);
    expect(screen.getByText("Focus clicks: 0")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Focus search" }));
    await user.click(screen.getByRole("button", { name: "Focus search" }));
    expect(screen.getByText("Focus clicks: 0")).toBeInTheDocument(); // not shown yet
    await user.click(screen.getByRole("button", { name: "Show count" }));
    expect(screen.getByText("Focus clicks: 2")).toBeInTheDocument();
  });
});
