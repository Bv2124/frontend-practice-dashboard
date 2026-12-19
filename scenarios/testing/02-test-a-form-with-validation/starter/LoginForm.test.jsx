import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import LoginForm from "./LoginForm";

describe("LoginForm", () => {
  it("renders the email field, the password field and the submit button", () => {
    render(<LoginForm onSubmit={vi.fn()} />);
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(screen.getByLabelText("Password")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Log in" })).toBeInTheDocument();
  });

  // TODO: replace each todo with a real test. Start with the empty form.
  it.todo("shows both required errors and does not call onSubmit for an empty form");
  it.todo("shows 'Enter a valid email' for an email without an @");
  it.todo("shows a length error for a password shorter than 8 characters");
  it.todo("calls onSubmit once with the trimmed email and the password when valid");
  it.todo("removes the error messages after the user fixes the values and submits again");

  // Hint: const user = userEvent.setup(); const onSubmit = vi.fn();
  // Hint: await user.type(screen.getByLabelText("Email"), "ada@example.com");
  // Hint: errors have role="alert", so screen.getByRole("alert") or getAllByRole("alert") finds them.
  void userEvent;
});
