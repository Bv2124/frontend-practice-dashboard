/**
 * WHAT:  Tests for a login form with validation, written with React Testing Library.
 * WHY:   Forms are the most common thing frontend teams test. Interviewers want to see that you
 *        drive the form like a user (type, click) and assert on messages and callbacks.
 * HOW:
 *   1. A small `setup()` helper renders the form and returns the user and the mock callback.
 *   2. Type into fields found by their label (this also proves the labels are wired up).
 *   3. Click the submit button.
 *   4. Assert on visible error messages (role "alert") and on the onSubmit mock.
 * EDGE CASES: empty form, bad email format, short password, whitespace around the email,
 *             errors disappearing after a fix.
 */
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import LoginForm from "./LoginForm";

// STEP 1: a helper so every test starts the same way (less copy and paste).
// INTERVIEW TIP: say "I keep setup in a helper, not in shared mutable variables", so tests stay independent.
function setup() {
  const user = userEvent.setup();
  const onSubmit = vi.fn(); // a spy: records every call so we can assert on it
  render(<LoginForm onSubmit={onSubmit} />);
  return {
    user,
    onSubmit,
    email: screen.getByLabelText("Email"),
    password: screen.getByLabelText("Password"),
    submit: screen.getByRole("button", { name: "Log in" }),
  };
}

describe("LoginForm", () => {
  // STEP 2: the first render shows the fields and no errors.
  it("renders the fields and no errors at first", () => {
    setup();
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(screen.getByLabelText("Password")).toBeInTheDocument();
    // COMMON MISTAKE: using getByRole("alert") to assert "nothing there". getBy throws; use queryBy.
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  // STEP 3: the empty form. Both fields are required.
  it("shows both required errors and does not call onSubmit for an empty form", async () => {
    const { user, onSubmit, submit } = setup();

    await user.click(submit);

    expect(screen.getByText("Email is required")).toBeInTheDocument();
    expect(screen.getByText("Password is required")).toBeInTheDocument();
    expect(screen.getAllByRole("alert")).toHaveLength(2);
    expect(onSubmit).not.toHaveBeenCalled();
  });

  // STEP 4: format rules.
  it("shows 'Enter a valid email' for an email without an @", async () => {
    const { user, onSubmit, email, password, submit } = setup();

    await user.type(email, "not-an-email");
    await user.type(password, "longenough1");
    await user.click(submit);

    expect(screen.getByText("Enter a valid email")).toBeInTheDocument();
    // The field should also tell assistive tech that it is invalid.
    expect(email).toHaveAttribute("aria-invalid", "true");
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("shows a length error for a password shorter than 8 characters", async () => {
    const { user, onSubmit, email, password, submit } = setup();

    await user.type(email, "ada@example.com");
    await user.type(password, "short");
    await user.click(submit);

    expect(screen.getByText("Password must be at least 8 characters")).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  // STEP 5: the happy path.
  it("calls onSubmit once with the trimmed email and the password when valid", async () => {
    const { user, onSubmit, email, password, submit } = setup();

    await user.type(email, "  ada@example.com  ");
    await user.type(password, "correct-horse");
    await user.click(submit);

    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit).toHaveBeenCalledWith({ email: "ada@example.com", password: "correct-horse" });
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  // STEP 6: errors must go away once the user fixes the input.
  it("removes the error messages after the user fixes the values and submits again", async () => {
    const { user, onSubmit, email, password, submit } = setup();

    await user.click(submit);
    expect(screen.getAllByRole("alert")).toHaveLength(2);

    await user.type(email, "ada@example.com");
    await user.type(password, "correct-horse");
    await user.click(submit);

    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });
});
