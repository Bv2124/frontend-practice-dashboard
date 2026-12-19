// These tests are given. Read the names: each one is a requirement.
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { ThemeButton, ThemeLabel, ThemeProvider } from "./Theme";

describe("Theme (createContext / useContext)", () => {
  it("falls back to the default value when there is no Provider", () => {
    render(<ThemeLabel />);
    expect(screen.getByText("Theme: light")).toBeInTheDocument();
  });

  it("the Provider's initial prop sets the starting theme", () => {
    render(
      <ThemeProvider initial="dark">
        <ThemeLabel />
      </ThemeProvider>,
    );
    expect(screen.getByText("Theme: dark")).toBeInTheDocument();
  });

  it("a button elsewhere in the tree switches the theme (no props passed)", async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider>
        <ThemeLabel />
        <ThemeButton />
      </ThemeProvider>,
    );
    expect(screen.getByText("Theme: light")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Switch theme" }));
    expect(screen.getByText("Theme: dark")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Switch theme" }));
    expect(screen.getByText("Theme: light")).toBeInTheDocument();
  });

  it("keeps every consumer in sync", async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider>
        <ThemeLabel />
        <ThemeLabel />
        <ThemeButton />
      </ThemeProvider>,
    );
    await user.click(screen.getByRole("button", { name: "Switch theme" }));
    expect(screen.getAllByText("Theme: dark")).toHaveLength(2);
  });

  it("consumers read context, not props (they declare no parameters)", () => {
    expect(ThemeLabel.length).toBe(0);
    expect(ThemeButton.length).toBe(0);
  });
});
