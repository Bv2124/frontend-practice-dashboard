// These tests are given. Read the names: each one is a requirement.
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import TaskList from "./TaskList";

const titles = () => screen.getAllByTestId("task-title").map((el) => el.textContent);

describe("TaskList (FlatList basics)", () => {
  it("renders one row per task", () => {
    render(<TaskList />);
    expect(titles()).toEqual(["Buy milk", "Call mum", "Fix bug 42", "Water plants", "Plan trip"]);
  });

  it("puts a separator between rows (5 rows give 4 separators)", () => {
    render(<TaskList />);
    expect(screen.getAllByTestId("separator")).toHaveLength(4);
  });

  it("Reverse order flips the list", async () => {
    const user = userEvent.setup();
    render(<TaskList />);
    await user.click(screen.getByRole("button", { name: "Reverse order" }));
    expect(titles()).toEqual(["Plan trip", "Water plants", "Fix bug 42", "Call mum", "Buy milk"]);
  });

  it("a row can be marked done by pressing it", async () => {
    const user = userEvent.setup();
    render(<TaskList />);
    await user.click(screen.getByRole("button", { name: "Toggle Buy milk" }));
    expect(screen.getAllByTestId("done-mark")).toHaveLength(1);
  });

  it("keeps the done mark on the same task after reversing (keyExtractor uses the uid, not the index)", async () => {
    const user = userEvent.setup();
    render(<TaskList />);
    await user.click(screen.getByRole("button", { name: "Toggle Buy milk" }));
    await user.click(screen.getByRole("button", { name: "Reverse order" }));
    const row = screen.getByRole("button", { name: "Toggle Buy milk" });
    expect(within(row).getByTestId("done-mark")).toBeInTheDocument();
    expect(screen.getAllByTestId("done-mark")).toHaveLength(1);
  });
});
