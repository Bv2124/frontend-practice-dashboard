// These tests are given. Read the names: each one is a requirement.
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import ProductGrid from "./ProductGrid";

// useWindowDimensions returns width 0 in jsdom, so we replace it with a value the test controls.
const win = vi.hoisted(() => ({ width: 320 }));
vi.mock("react-native", async (importOriginal) => ({
  ...(await importOriginal()),
  useWindowDimensions: () => ({ width: win.width, height: 640, scale: 2, fontScale: 1 }),
}));

describe("ProductGrid (useWindowDimensions)", () => {
  it("narrow window (320): one column, cards are 100% wide", () => {
    win.width = 320;
    render(<ProductGrid />);
    expect(screen.getByText("Columns: 1")).toBeInTheDocument();
    for (const card of screen.getAllByTestId("card")) expect(card).toHaveStyle("width: 100%");
  });

  it("wide window (800): two columns, cards are 50% wide", () => {
    win.width = 800;
    render(<ProductGrid />);
    expect(screen.getByText("Columns: 2")).toBeInTheDocument();
    for (const card of screen.getAllByTestId("card")) expect(card).toHaveStyle("width: 50%");
  });

  it("the breakpoint is 600: 599 is one column, 600 is two", () => {
    win.width = 599;
    const { unmount } = render(<ProductGrid />);
    expect(screen.getByText("Columns: 1")).toBeInTheDocument();
    unmount();
    win.width = 600;
    render(<ProductGrid />);
    expect(screen.getByText("Columns: 2")).toBeInTheDocument();
  });

  it("follows a size change (rotation): re-render with a new width switches the layout", () => {
    win.width = 320;
    const { rerender } = render(<ProductGrid />);
    expect(screen.getByText("Columns: 1")).toBeInTheDocument();
    win.width = 800;
    rerender(<ProductGrid />);
    expect(screen.getByText("Columns: 2")).toBeInTheDocument();
    expect(screen.getByText("Width: 800px")).toBeInTheDocument();
  });

  it("shows the width from the hook and all four products in both layouts", () => {
    win.width = 320;
    const { rerender } = render(<ProductGrid />);
    expect(screen.getByText("Width: 320px")).toBeInTheDocument();
    expect(screen.getAllByTestId("card")).toHaveLength(4);
    win.width = 900;
    rerender(<ProductGrid />);
    expect(screen.getAllByTestId("card")).toHaveLength(4);
    expect(screen.getByText("Notebook")).toBeInTheDocument();
  });
});
