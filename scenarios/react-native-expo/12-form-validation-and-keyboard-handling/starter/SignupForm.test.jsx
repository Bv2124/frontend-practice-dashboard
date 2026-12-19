// These tests are given. Read the names: each one is a requirement.
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Keyboard, Platform } from "react-native";
import { afterEach, describe, expect, it, vi } from "vitest";
import SignupForm from "./SignupForm";

// KeyboardAvoidingView is a plain View on web. Wrap it so we can read the `behavior` prop.
const kav = vi.hoisted(() => ({ props: null }));
vi.mock("react-native", async (importOriginal) => {
  const rn = await importOriginal();
  const React = await import("react");
  return {
    ...rn,
    KeyboardAvoidingView: (props) => {
      kav.props = props;
      return React.createElement(rn.KeyboardAvoidingView, props);
    },
  };
});

const realOS = Platform.OS;
afterEach(() => {
  Platform.OS = realOS; // restore, so tests do not leak into each other
  vi.restoreAllMocks();
});

const nameInput = () => screen.getByPlaceholderText("Name");
const emailInput = () => screen.getByPlaceholderText("Email");
const submitButton = () => screen.getByRole("button", { name: "Sign up" });

describe("SignupForm (validation and keyboard)", () => {
  it("the Sign up button is disabled until both fields are valid", async () => {
    const user = userEvent.setup();
    render(<SignupForm />);
    expect(submitButton()).toHaveAttribute("aria-disabled", "true");
    await user.type(nameInput(), "Ann");
    expect(submitButton()).toHaveAttribute("aria-disabled", "true");
    await user.type(emailInput(), "ann@example.com");
    expect(submitButton()).not.toHaveAttribute("aria-disabled", "true");
  });

  it("shows inline errors after leaving an invalid field and hides them when fixed", async () => {
    const user = userEvent.setup();
    render(<SignupForm />);
    expect(screen.queryByText("Name must be at least 2 characters")).not.toBeInTheDocument();

    await user.type(nameInput(), "A");
    await user.tab();
    expect(screen.getByText("Name must be at least 2 characters")).toBeInTheDocument();

    await user.type(emailInput(), "nope");
    await user.tab();
    expect(screen.getByText("Enter a valid email")).toBeInTheDocument();

    await user.type(nameInput(), "nn");
    await user.type(emailInput(), "@x.io");
    expect(screen.queryByText("Name must be at least 2 characters")).not.toBeInTheDocument();
    expect(screen.queryByText("Enter a valid email")).not.toBeInTheDocument();
  });

  it("the return key in Name moves focus to Email (onSubmitEditing + ref)", async () => {
    const user = userEvent.setup();
    render(<SignupForm />);
    await user.type(nameInput(), "Ann{Enter}");
    expect(emailInput()).toHaveFocus();
  });

  it("submitting dismisses the keyboard and calls onSubmit with trimmed values", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    const dismiss = vi.spyOn(Keyboard, "dismiss").mockImplementation(() => {});
    render(<SignupForm onSubmit={onSubmit} />);
    await user.type(nameInput(), "  Ann  ");
    await user.type(emailInput(), " ann@example.com ");
    await user.click(submitButton());
    expect(dismiss).toHaveBeenCalledTimes(1);
    expect(onSubmit).toHaveBeenCalledWith({ name: "Ann", email: "ann@example.com" });
  });

  it("the return key in Email submits a valid form, but never an invalid one", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<SignupForm onSubmit={onSubmit} />);
    await user.type(emailInput(), "bad{Enter}");
    expect(onSubmit).not.toHaveBeenCalled();

    await user.type(nameInput(), "Ann");
    await user.clear(emailInput());
    await user.type(emailInput(), "ann@example.com{Enter}");
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });

  it("KeyboardAvoidingView uses behavior padding on iOS and height on Android", () => {
    Platform.OS = "ios";
    const first = render(<SignupForm />);
    expect(kav.props.behavior).toBe("padding");
    first.unmount();

    Platform.OS = "android";
    render(<SignupForm />);
    expect(kav.props.behavior).toBe("height");
  });
});
