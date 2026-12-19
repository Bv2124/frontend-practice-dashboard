// These tests are given. Read the names: each one is a requirement.
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Inbox from "./Inbox";

const sam = { name: "Sam", isAdmin: false };
const admin = { name: "Sam", isAdmin: true };

describe("Inbox (conditional rendering)", () => {
  it("signed out: shows only 'Please sign in'", () => {
    render(<Inbox user={null} unread={5} />);
    expect(screen.getByText("Please sign in")).toBeInTheDocument();
    expect(screen.queryByRole("heading")).not.toBeInTheDocument();
    expect(screen.queryByText(/unread/)).not.toBeInTheDocument();
  });

  it("signed in: greets the user in an h2", () => {
    render(<Inbox user={sam} unread={0} />);
    expect(screen.getByRole("heading", { level: 2, name: "Welcome, Sam" })).toBeInTheDocument();
    expect(screen.queryByText("Please sign in")).not.toBeInTheDocument();
  });

  it("shows the unread message and a badge when unread > 0", () => {
    const { container } = render(<Inbox user={sam} unread={3} />);
    expect(screen.getByText("You have 3 unread messages")).toBeInTheDocument();
    expect(container.querySelector(".badge")).toHaveTextContent("3");
    expect(screen.queryByText("No new messages")).not.toBeInTheDocument();
  });

  it("shows 'No new messages' and no badge when unread is 0", () => {
    const { container } = render(<Inbox user={sam} unread={0} />);
    expect(screen.getByText("No new messages")).toBeInTheDocument();
    expect(container.querySelector(".badge")).toBeNull();
  });

  it("does not print a stray 0 (the `0 &&` trap)", () => {
    const { container } = render(<Inbox user={sam} unread={0} />);
    expect(container).not.toHaveTextContent("0");
  });

  it("shows the Admin panel link only for admins", () => {
    const { rerender } = render(<Inbox user={sam} unread={1} />);
    expect(screen.queryByRole("link", { name: "Admin panel" })).not.toBeInTheDocument();
    rerender(<Inbox user={admin} unread={1} />);
    expect(screen.getByRole("link", { name: "Admin panel" })).toHaveAttribute("href", "/admin");
  });
});
