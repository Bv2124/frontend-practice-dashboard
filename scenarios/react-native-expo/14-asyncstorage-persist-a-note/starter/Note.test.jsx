// These tests are given. Read the names: each one is a requirement.
// The in-memory AsyncStorage stand-in is shared by every test in this file, so clear it first.
import AsyncStorage from "@react-native-async-storage/async-storage";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import Note, { NOTE_KEY } from "./Note";

describe("Note (AsyncStorage)", () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  it("shows a spinner and no input until the stored value has been read", async () => {
    render(<Note />);
    expect(screen.getByTestId("loading")).toBeInTheDocument();
    expect(screen.queryByPlaceholderText("Write a note")).not.toBeInTheDocument();
    expect(await screen.findByPlaceholderText("Write a note")).toBeInTheDocument();
    expect(screen.queryByTestId("loading")).not.toBeInTheDocument();
  });

  it("shows an empty input when nothing was saved", async () => {
    render(<Note />);
    expect(await screen.findByPlaceholderText("Write a note")).toHaveValue("");
  });

  it("loads a previously saved note on mount", async () => {
    await AsyncStorage.setItem(NOTE_KEY, "buy milk");
    render(<Note />);
    expect(await screen.findByDisplayValue("buy milk")).toBeInTheDocument();
  });

  it("Save writes the text to AsyncStorage under NOTE_KEY and shows 'Saved'", async () => {
    const user = userEvent.setup();
    render(<Note />);
    await user.type(await screen.findByPlaceholderText("Write a note"), "call mum");
    await user.click(screen.getByRole("button", { name: "Save" }));
    expect(await screen.findByText("Saved")).toBeInTheDocument();
    expect(await AsyncStorage.getItem(NOTE_KEY)).toBe("call mum");
  });

  it("Clear removes the key and empties the input", async () => {
    const user = userEvent.setup();
    await AsyncStorage.setItem(NOTE_KEY, "temporary");
    render(<Note />);
    expect(await screen.findByDisplayValue("temporary")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Clear" }));
    await waitFor(() => expect(screen.getByPlaceholderText("Write a note")).toHaveValue(""));
    expect(await AsyncStorage.getItem(NOTE_KEY)).toBeNull();
  });

  it("a fresh mount (an app restart) shows the note that was saved", async () => {
    const user = userEvent.setup();
    const first = render(<Note />);
    await user.type(await screen.findByPlaceholderText("Write a note"), "survives restart");
    await user.click(screen.getByRole("button", { name: "Save" }));
    await screen.findByText("Saved");
    first.unmount();

    render(<Note />);
    expect(await screen.findByDisplayValue("survives restart")).toBeInTheDocument();
  });
});
