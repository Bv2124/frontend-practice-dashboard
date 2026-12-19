// These tests are given. Read the names: each one is a requirement.
import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import NotesFeed from "./NotesFeed";

// A promise we resolve by hand, so we can look at the "loading" state.
function deferred() {
  let resolve;
  const promise = new Promise((r) => (resolve = r));
  return { promise, resolve };
}

const NOTES = [
  { id: "a", text: "First note" },
  { id: "b", text: "Second note" },
];

describe("NotesFeed (header, empty state, refresh)", () => {
  it("shows the header with a count of 0 even when the list is empty", () => {
    render(<NotesFeed loadNotes={vi.fn()} />);
    expect(screen.getByText("Notes (0)")).toBeInTheDocument();
  });

  it("shows the empty state text while there are no notes", () => {
    render(<NotesFeed loadNotes={vi.fn()} />);
    expect(screen.getByText("No notes yet")).toBeInTheDocument();
  });

  it("shows a refreshing indicator while Reload is loading, then hides it", async () => {
    const user = userEvent.setup();
    const d = deferred();
    render(<NotesFeed loadNotes={() => d.promise} />);
    expect(screen.queryByTestId("refreshing-indicator")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Reload" }));
    expect(screen.getByTestId("refreshing-indicator")).toBeInTheDocument();

    await act(async () => d.resolve(NOTES));
    await waitFor(() => expect(screen.queryByTestId("refreshing-indicator")).not.toBeInTheDocument());
  });

  it("lists the loaded notes, updates the header and removes the empty state", async () => {
    const user = userEvent.setup();
    render(<NotesFeed loadNotes={() => Promise.resolve(NOTES)} />);
    await user.click(screen.getByRole("button", { name: "Reload" }));
    expect(await screen.findByText("First note")).toBeInTheDocument();
    expect(screen.getByText("Second note")).toBeInTheDocument();
    expect(screen.getByText("Notes (2)")).toBeInTheDocument();
    expect(screen.queryByText("No notes yet")).not.toBeInTheDocument();
  });

  it("ignores a second Reload while a load is running", async () => {
    const user = userEvent.setup();
    const d = deferred();
    const loadNotes = vi.fn(() => d.promise);
    render(<NotesFeed loadNotes={loadNotes} />);
    await user.click(screen.getByRole("button", { name: "Reload" }));
    await user.click(screen.getByRole("button", { name: "Reload" }));
    expect(loadNotes).toHaveBeenCalledTimes(1);
    await act(async () => d.resolve(NOTES));
  });
});
