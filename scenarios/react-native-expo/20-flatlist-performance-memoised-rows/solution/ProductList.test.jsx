// These tests are given. Read the names: each one is a requirement.
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import ProductList, { ROW_HEIGHT, getItemLayout, keyExtractor } from "./ProductList";

const ITEMS = Array.from({ length: 6 }, (_, i) => ({ id: `p${i + 1}`, title: `Product ${i + 1}` }));

describe("ProductList (FlatList performance)", () => {
  it("renders one row per product and each row rendered once", () => {
    const onRender = vi.fn();
    render(<ProductList items={ITEMS} onRender={onRender} />);
    expect(screen.getByRole("button", { name: "Product 1" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Product 6" })).toBeInTheDocument();
    expect(onRender).toHaveBeenCalledTimes(ITEMS.length);
  });

  it("does NOT re-render any row when the parent re-renders", async () => {
    const user = userEvent.setup();
    const onRender = vi.fn();
    render(<ProductList items={ITEMS} onRender={onRender} />);
    const before = onRender.mock.calls.length;

    await user.click(screen.getByRole("button", { name: "Re-render parent" }));

    expect(screen.getByText("Parent renders: 1")).toBeInTheDocument();
    expect(onRender).toHaveBeenCalledTimes(before);
  });

  it("selecting a row marks it selected", async () => {
    const user = userEvent.setup();
    render(<ProductList items={ITEMS} onRender={() => {}} />);
    await user.click(screen.getByRole("button", { name: "Product 3" }));
    expect(screen.getByText("Selected: p3")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Product 3" })).toHaveAttribute("aria-selected", "true");
  });

  it("selecting a row re-renders at most the old and the new selected row", async () => {
    const user = userEvent.setup();
    const onRender = vi.fn();
    render(<ProductList items={ITEMS} onRender={onRender} />);
    await user.click(screen.getByRole("button", { name: "Product 2" }));

    onRender.mockClear();
    await user.click(screen.getByRole("button", { name: "Product 5" }));

    const rendered = new Set(onRender.mock.calls.map(([id]) => id));
    expect(onRender.mock.calls.length).toBeLessThanOrEqual(2);
    expect([...rendered].every((id) => id === "p2" || id === "p5")).toBe(true);
  });

  it("exports a stable keyExtractor and a fixed-height getItemLayout", () => {
    expect(keyExtractor({ id: "p9", title: "x" })).toBe("p9");
    expect(getItemLayout(ITEMS, 3)).toEqual({ length: ROW_HEIGHT, offset: ROW_HEIGHT * 3, index: 3 });
    expect(ROW_HEIGHT).toBe(56);
  });

  it("gives each row the fixed height", () => {
    render(<ProductList items={ITEMS} onRender={() => {}} />);
    expect(screen.getByRole("button", { name: "Product 1" })).toHaveStyle("height: 56px");
  });
});
