// These tests are given. Read the names: each one is a requirement.
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Card from "./Card";
// ?raw gives us the component file as text, so we can check the syntax you typed.
import source from "./Card.jsx?raw";

describe("Card (props and children)", () => {
  it("shows the title inside an h3", () => {
    render(<Card title="Tip" />);
    expect(screen.getByRole("heading", { level: 3, name: "Tip" })).toBeInTheDocument();
  });

  it("renders children inside .card-body", () => {
    const { container } = render(
      <Card title="Tip">
        <p>Drink water</p>
      </Card>,
    );
    expect(container.querySelector(".card-body")).toContainElement(screen.getByText("Drink water"));
  });

  it("uses the default tone 'info' when none is passed", () => {
    const { container } = render(<Card title="Tip" />);
    expect(container.firstChild).toHaveClass("card", "card-info");
  });

  it("uses the tone you pass instead of the default", () => {
    const { container } = render(<Card title="Careful" tone="warning" />);
    expect(container.firstChild).toHaveClass("card", "card-warning");
    expect(container.firstChild).not.toHaveClass("card-info");
  });

  it("destructures the props in the parameter list (no props.title)", () => {
    const code = source.replace(/\/\*[\s\S]*?\*\/|\/\/.*/g, ""); // ignore comments
    expect(code).toMatch(/function\s+Card\s*\(\s*\{/);
    expect(code).not.toMatch(/\bprops\./);
  });
});
