// These tests are given. Read the names: each one is a requirement.
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import SignInForm from "./SignInForm";

describe("SignInForm (TextInput)", () => {
  it("has a Username field with a placeholder that starts empty", () => {
    render(<SignInForm onSubmit={() => {}} />);
    expect(screen.getByPlaceholderText("Username")).toHaveValue("");
  });

  it("is controlled: typing shows up in the field", async () => {
    const user = userEvent.setup();
    render(<SignInForm onSubmit={() => {}} />);
    await user.type(screen.getByPlaceholderText("Username"), "alice");
    expect(screen.getByPlaceholderText("Username")).toHaveValue("alice");
  });

  it("shows a character counter that follows the text (0/12, then 5/12)", async () => {
    const user = userEvent.setup();
    render(<SignInForm onSubmit={() => {}} />);
    expect(screen.getByText("0/12")).toBeInTheDocument();
    await user.type(screen.getByPlaceholderText("Username"), "alice");
    expect(screen.getByText("5/12")).toBeInTheDocument();
  });

  it("stops at 12 characters (maxLength)", async () => {
    const user = userEvent.setup();
    render(<SignInForm onSubmit={() => {}} />);
    await user.type(screen.getByPlaceholderText("Username"), "abcdefghijklmnop");
    expect(screen.getByPlaceholderText("Username")).toHaveValue("abcdefghijkl");
    expect(screen.getByText("12/12")).toBeInTheDocument();
  });

  it("masks the PIN (secureTextEntry) and asks for the number keyboard (keyboardType numeric)", () => {
    render(<SignInForm onSubmit={() => {}} />);
    const pin = screen.getByPlaceholderText("PIN");
    expect(pin).toHaveAttribute("type", "password");
    expect(pin).toHaveAttribute("inputmode", "numeric");
  });

  it("calls onSubmit with the username when return is pressed (onSubmitEditing)", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<SignInForm onSubmit={onSubmit} />);
    await user.type(screen.getByPlaceholderText("Username"), "alice{Enter}");
    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit).toHaveBeenCalledWith("alice");
  });
});
