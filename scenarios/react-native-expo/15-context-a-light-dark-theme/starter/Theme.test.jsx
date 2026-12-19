// These tests are given. Read the names: each one is a requirement.
// Colours are asserted as rgb(...) strings: palettes light #ffffff / #111111, dark #121212 / #f5f5f5.
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useColorScheme } from "react-native";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ThemeProvider, ThemeToggle, ThemedText, ThemedView, useTheme } from "./Theme";

// jsdom has no OS appearance, so we control what useColorScheme() returns.
vi.mock("react-native", async (orig) => ({ ...(await orig()), useColorScheme: vi.fn() }));

function Mode() {
  const { mode } = useTheme();
  return <>{`Mode: ${mode}`}</>;
}

function App() {
  return (
    <ThemeProvider>
      <ThemedView testID="box">
        <ThemedText testID="label">Hello</ThemedText>
        <Mode />
        <ThemeToggle />
      </ThemedView>
    </ThemeProvider>
  );
}

describe("Theme (context + useColorScheme)", () => {
  beforeEach(() => {
    useColorScheme.mockReset();
  });

  it("useTheme throws a clear error outside a ThemeProvider", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<Mode />)).toThrow("useTheme must be used inside ThemeProvider");
    spy.mockRestore();
  });

  it("starts in the mode reported by useColorScheme()", () => {
    useColorScheme.mockReturnValue("dark");
    render(<App />);
    expect(screen.getByText("Mode: dark")).toBeInTheDocument();
  });

  it("falls back to light when useColorScheme() returns null", () => {
    useColorScheme.mockReturnValue(null);
    render(<App />);
    expect(screen.getByText("Mode: light")).toBeInTheDocument();
  });

  it("ThemedView and ThemedText use the light palette colours", () => {
    useColorScheme.mockReturnValue("light");
    render(<App />);
    expect(screen.getByTestId("box")).toHaveStyle("background-color: rgb(255, 255, 255)");
    expect(screen.getByTestId("label")).toHaveStyle("color: rgb(17, 17, 17)");
  });

  it("ThemedView and ThemedText use the dark palette colours", () => {
    useColorScheme.mockReturnValue("dark");
    render(<App />);
    expect(screen.getByTestId("box")).toHaveStyle("background-color: rgb(18, 18, 18)");
    expect(screen.getByTestId("label")).toHaveStyle("color: rgb(245, 245, 245)");
  });

  it("ThemeToggle flips the mode and every themed component updates together", async () => {
    const user = userEvent.setup();
    useColorScheme.mockReturnValue("light");
    render(<App />);
    await user.click(screen.getByRole("button", { name: "Toggle theme" }));
    expect(screen.getByText("Mode: dark")).toBeInTheDocument();
    expect(screen.getByTestId("box")).toHaveStyle("background-color: rgb(18, 18, 18)");
    expect(screen.getByTestId("label")).toHaveStyle("color: rgb(245, 245, 245)");
    await user.click(screen.getByRole("button", { name: "Toggle theme" }));
    expect(screen.getByText("Mode: light")).toBeInTheDocument();
  });
});
