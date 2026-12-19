// These tests are given. Read the names: each one is a requirement.
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import TodoList from "./TodoList";

const todos = [
  { id: 1, text: "Buy milk" },
  { id: 2, text: "Walk dog" },
  { id: 3, text: "Read docs" },
];

describe("TodoList (map and key)", () => {
  // Keep this one FIRST: React logs a missing-key warning only once per component.
  it("gives every item a key (React logs no 'unique key' warning)", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    render(<TodoList todos={todos} />);
    const logged = spy.mock.calls.flat().join(" ");
    expect(logged).not.toContain('unique "key" prop');
    spy.mockRestore();
  });

  it("renders a ul with one li per todo", () => {
    render(<TodoList todos={todos} />);
    expect(screen.getByRole("list")).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
  });

  it("shows the text of each todo", () => {
    render(<TodoList todos={todos} />);
    expect(screen.getByText("Buy milk")).toBeInTheDocument();
    expect(screen.getByText("Walk dog")).toBeInTheDocument();
    expect(screen.getByText("Read docs")).toBeInTheDocument();
  });

  it("renders an empty list for no todos", () => {
    render(<TodoList todos={[]} />);
    expect(screen.queryAllByRole("listitem")).toHaveLength(0);
  });

  it("uses the id as key: reordering moves DOM nodes instead of rewriting them", () => {
    const { rerender } = render(<TodoList todos={todos} />);
    const milk = screen.getByText("Buy milk"); // the real <li> element
    rerender(<TodoList todos={[...todos].reverse()} />);
    // With key={id} it is the SAME element, just moved. With key={index} it would be a different one.
    expect(screen.getByText("Buy milk")).toBe(milk);
    expect(screen.getAllByRole("listitem")[2]).toBe(milk);
  });
});
