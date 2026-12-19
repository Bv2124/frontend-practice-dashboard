// These tests are given. Read the names: each one is a requirement.
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import AuthApp from "./AuthApp";
import { signIn } from "./auth";

vi.mock("./auth", () => ({ signIn: vi.fn() }));

async function fillAndSubmit(user, email = "ada@example.com", password = "secret") {
  await user.type(screen.getByPlaceholderText("Email"), email);
  await user.type(screen.getByPlaceholderText("Password"), password);
  await user.click(screen.getByRole("button", { name: "Sign in" }));
}

describe("AuthApp (conditional screens)", () => {
  beforeEach(() => {
    signIn.mockReset();
  });

  it("when signed out only the Login screen exists (no tabs, no Home, no Profile)", () => {
    render(<AuthApp />);
    expect(screen.getByPlaceholderText("Email")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Password")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Sign in" })).toBeInTheDocument();
    expect(screen.queryByRole("tab")).not.toBeInTheDocument();
    expect(screen.queryByText(/Welcome/)).not.toBeInTheDocument();
  });

  it("a successful sign in calls signIn and shows the tab layout with Home first", async () => {
    const user = userEvent.setup();
    signIn.mockResolvedValue({ token: "t-1", email: "ada@example.com" });
    render(<AuthApp />);
    await fillAndSubmit(user);
    expect(await screen.findByText("Welcome, ada@example.com")).toBeInTheDocument();
    expect(signIn).toHaveBeenCalledWith("ada@example.com", "secret");
    expect(screen.getAllByRole("tab").map((t) => t.textContent)).toEqual(["Home", "Profile"]);
    expect(screen.queryByPlaceholderText("Email")).not.toBeInTheDocument();
  });

  it("a failed sign in shows 'Invalid credentials' and stays on Login", async () => {
    const user = userEvent.setup();
    signIn.mockRejectedValue(new Error("nope"));
    render(<AuthApp />);
    await fillAndSubmit(user, "ada@example.com", "wrong");
    expect(await screen.findByText("Invalid credentials")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Email")).toBeInTheDocument();
    expect(screen.queryByRole("tab")).not.toBeInTheDocument();
  });

  it("the button reads 'Signing in...' while the request is pending", async () => {
    const user = userEvent.setup();
    signIn.mockReturnValue(new Promise(() => {}));
    render(<AuthApp />);
    await fillAndSubmit(user);
    expect(await screen.findByRole("button", { name: "Signing in..." })).toBeInTheDocument();
  });

  it("the Profile tab shows the user's email and a Sign out button", async () => {
    const user = userEvent.setup();
    signIn.mockResolvedValue({ token: "t-1", email: "ada@example.com" });
    render(<AuthApp />);
    await fillAndSubmit(user);
    await screen.findByText("Welcome, ada@example.com");
    await user.click(screen.getByRole("tab", { name: "Profile" }));
    expect(screen.getByText("Profile: ada@example.com")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Sign out" })).toBeInTheDocument();
    expect(screen.queryByText("Welcome, ada@example.com")).not.toBeInTheDocument();
  });

  it("Sign out returns to Login and the next sign in starts on Home again", async () => {
    const user = userEvent.setup();
    signIn.mockResolvedValue({ token: "t-1", email: "ada@example.com" });
    render(<AuthApp />);
    await fillAndSubmit(user);
    await user.click(await screen.findByRole("tab", { name: "Profile" }));
    await user.click(screen.getByRole("button", { name: "Sign out" }));

    expect(screen.getByPlaceholderText("Email")).toBeInTheDocument();
    expect(screen.queryByRole("tab")).not.toBeInTheDocument();

    signIn.mockResolvedValue({ token: "t-2", email: "grace@example.com" });
    await fillAndSubmit(user, "grace@example.com");
    expect(await screen.findByText("Welcome, grace@example.com")).toBeInTheDocument();
  });
});
