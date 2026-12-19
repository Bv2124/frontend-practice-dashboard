// These tests are given. Read the names: each one is a requirement.
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import PrimaryButton from "./PrimaryButton";

describe("PrimaryButton (Pressable)", () => {
  it("is a button named by its title", () => {
    render(<PrimaryButton title="Save" onPress={() => {}} />);
    expect(screen.getByRole("button", { name: "Save" })).toBeInTheDocument();
  });

  it("calls onPress once per tap", async () => {
    const user = userEvent.setup();
    const onPress = vi.fn();
    render(<PrimaryButton title="Save" onPress={onPress} />);
    await user.click(screen.getByRole("button", { name: "Save" }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it("does not call onPress when disabled, and announces it as disabled", () => {
    const onPress = vi.fn();
    render(<PrimaryButton title="Save" onPress={onPress} disabled />);
    const button = screen.getByRole("button", { name: "Save" });
    // fireEvent, because userEvent refuses to click an element with pointer-events: none (a disabled Pressable).
    fireEvent.click(button);
    expect(onPress).not.toHaveBeenCalled();
    expect(button).toBeDisabled();
  });

  it("is drawn faded (opacity 0.4) when disabled and fully opaque otherwise", () => {
    const { rerender } = render(<PrimaryButton title="Save" onPress={() => {}} disabled />);
    expect(screen.getByRole("button", { name: "Save" })).toHaveStyle("opacity: 0.4");
    rerender(<PrimaryButton title="Save" onPress={() => {}} />);
    expect(screen.getByRole("button", { name: "Save" })).not.toHaveStyle("opacity: 0.4");
  });

  it("turns darker blue while pressed and goes back when released (style as a function of pressed)", () => {
    render(<PrimaryButton title="Save" onPress={() => {}} />);
    const button = screen.getByRole("button", { name: "Save" });
    expect(button).toHaveStyle("background-color: rgb(37, 99, 235)");
    // react-native-web starts a press on a key down (Space), exactly like a finger down on a device.
    fireEvent.keyDown(button, { key: " " });
    expect(button).toHaveStyle("background-color: rgb(29, 78, 216)");
    fireEvent.keyUp(button, { key: " " });
    expect(button).toHaveStyle("background-color: rgb(37, 99, 235)");
  });
});
