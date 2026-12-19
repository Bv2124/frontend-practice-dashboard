// These tests are given. Read the names: each one is a requirement.
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import Shop from "./Shop";
// ?raw gives us the component file as text, so we can check the syntax you typed.
import source from "./Shop.jsx?raw";

describe("Shop (lifting state up)", () => {
  it("starts with an empty cart", () => {
    render(<Shop />);
    expect(screen.getByText("Items in cart: 0")).toBeInTheDocument();
    expect(screen.queryByText(/Last added/)).not.toBeInTheDocument();
  });

  it("adding in ProductList updates the sibling CartSummary", async () => {
    const user = userEvent.setup();
    render(<Shop />);
    await user.click(screen.getByRole("button", { name: "Add Apple" }));
    expect(screen.getByText("Items in cart: 1")).toBeInTheDocument();
    expect(screen.getByText("Last added: Apple")).toBeInTheDocument();
  });

  it("shows the most recent product and counts every add", async () => {
    const user = userEvent.setup();
    render(<Shop />);
    await user.click(screen.getByRole("button", { name: "Add Apple" }));
    await user.click(screen.getByRole("button", { name: "Add Pear" }));
    await user.click(screen.getByRole("button", { name: "Add Pear" }));
    expect(screen.getByText("Items in cart: 3")).toBeInTheDocument();
    expect(screen.getByText("Last added: Pear")).toBeInTheDocument();
  });

  it("Clear cart (a button in the child) empties the parent's state", async () => {
    const user = userEvent.setup();
    render(<Shop />);
    await user.click(screen.getByRole("button", { name: "Add Plum" }));
    await user.click(screen.getByRole("button", { name: "Clear cart" }));
    expect(screen.getByText("Items in cart: 0")).toBeInTheDocument();
    expect(screen.queryByText(/Last added/)).not.toBeInTheDocument();
  });

  it("keeps the state in ONE place (the parent), not in the children", () => {
    const code = source.replace(/\/\*[\s\S]*?\*\/|\/\/.*/g, ""); // ignore comments
    const declarations = code.match(/\buseState\(/g) ?? [];
    expect(declarations).toHaveLength(1);
  });
});
