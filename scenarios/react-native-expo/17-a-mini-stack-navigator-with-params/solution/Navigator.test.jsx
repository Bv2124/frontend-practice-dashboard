// These tests are given. Read the names: each one is a requirement.
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Pressable, Text } from "react-native";
import { describe, expect, it } from "vitest";
import App from "./App";
import Navigator from "./Navigator";

describe("Navigator (a mini stack navigator)", () => {
  it("shows the initial screen first, with its name as the title and no Back button", () => {
    render(<App />);
    expect(screen.getByText("List")).toBeInTheDocument(); // header title
    expect(screen.getByRole("button", { name: "Keyboard" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Back" })).not.toBeInTheDocument();
  });

  it("navigate(name, params) shows the new screen and the params arrive in route.params", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("button", { name: "Mouse" }));
    expect(screen.getByText("Detail")).toBeInTheDocument(); // header title
    expect(screen.getByText("Product: Mouse")).toBeInTheDocument();
    expect(screen.getByText("Price: $25")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Keyboard" })).not.toBeInTheDocument();
  });

  it("the Back button appears after navigating and goBack returns to the first screen", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("button", { name: "Keyboard" }));
    await user.click(screen.getByRole("button", { name: "Back" }));
    expect(screen.getByRole("button", { name: "Keyboard" })).toBeInTheDocument();
    expect(screen.queryByText("Product: Keyboard")).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Back" })).not.toBeInTheDocument();
  });

  it("is a real stack: going deeper then back pops one screen at a time", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("button", { name: "Keyboard" }));
    await user.click(screen.getByRole("button", { name: "See Mouse" }));
    expect(screen.getByText("Product: Mouse")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Back" }));
    expect(screen.getByText("Product: Keyboard")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Back" })).toBeInTheDocument(); // still not at the root

    await user.click(screen.getByRole("button", { name: "Back" }));
    expect(screen.getByRole("button", { name: "Keyboard" })).toBeInTheDocument(); // List again
  });

  it("goBack() on the first screen is a safe no-op", async () => {
    const user = userEvent.setup();
    function Home({ navigation }) {
      return (
        <Pressable_ onPress={navigation.goBack}>Try back</Pressable_>
      );
    }
    render(<Navigator screens={{ Home }} initialRoute="Home" />);
    await user.click(screen.getByRole("button", { name: "Try back" }));
    expect(screen.getByRole("button", { name: "Try back" })).toBeInTheDocument();
  });

  it("every screen receives `navigation` and `route` props", async () => {
    const user = userEvent.setup();
    function Probe({ navigation, route }) {
      return (
        <Pressable_ onPress={() => navigation.navigate("Probe", { n: (route.params?.n ?? 0) + 1 })}>
          {`${route.name} n=${route.params?.n ?? "none"}`}
        </Pressable_>
      );
    }
    render(<Navigator screens={{ Probe }} initialRoute="Probe" />);
    await user.click(screen.getByRole("button", { name: "Probe n=none" }));
    expect(screen.getByRole("button", { name: "Probe n=1" })).toBeInTheDocument();
  });
});

// Tiny helper so the test screens stay short.
function Pressable_({ onPress, children }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress}>
      <Text>{children}</Text>
    </Pressable>
  );
}
