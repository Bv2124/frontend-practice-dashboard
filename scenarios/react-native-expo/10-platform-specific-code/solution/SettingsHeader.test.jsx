// These tests are given. Read the names: each one is a requirement.
import { render, screen } from "@testing-library/react";
import { Platform } from "react-native";
import { afterEach, describe, expect, it } from "vitest";
import SettingsHeader from "./SettingsHeader";

// react-native-web's Platform.select only knows "web" and "default". To act like a phone we
// change Platform.OS AND give select the real native behaviour. Both are restored afterwards.
const realOS = Platform.OS;
const realSelect = Platform.select;

function usePlatform(os) {
  Platform.OS = os;
  Platform.select = (spec) => {
    if (os in spec) return spec[os];
    if (os !== "web" && "native" in spec) return spec.native;
    return spec.default;
  };
}

afterEach(() => {
  Platform.OS = realOS;
  Platform.select = realSelect;
});

describe("SettingsHeader (Platform.OS and Platform.select)", () => {
  it("web (the default branch): grey header, browser hint and Open in browser", () => {
    render(<SettingsHeader />);
    expect(screen.getByTestId("app-header")).toHaveStyle("background-color: rgb(120, 120, 120); padding-top: 8px");
    expect(screen.getByTestId("back-hint")).toHaveTextContent("Use the browser back button");
    expect(screen.getByRole("button", { name: "Open in browser" })).toBeInTheDocument();
  });

  it("ios: blue header with 44px top padding", () => {
    usePlatform("ios");
    render(<SettingsHeader />);
    expect(screen.getByTestId("app-header")).toHaveStyle("background-color: rgb(0, 122, 255); padding-top: 44px");
  });

  it("ios: swipe hint and Open in Apple Maps", () => {
    usePlatform("ios");
    render(<SettingsHeader />);
    expect(screen.getByTestId("back-hint")).toHaveTextContent("Swipe from the left edge to go back");
    expect(screen.getByRole("button", { name: "Open in Apple Maps" })).toBeInTheDocument();
  });

  it("android: teal header with 24px top padding", () => {
    usePlatform("android");
    render(<SettingsHeader />);
    expect(screen.getByTestId("app-header")).toHaveStyle("background-color: rgb(0, 150, 136); padding-top: 24px");
  });

  it("android: system back hint and Open in Google Maps", () => {
    usePlatform("android");
    render(<SettingsHeader />);
    expect(screen.getByTestId("back-hint")).toHaveTextContent("Press the system back button");
    expect(screen.getByRole("button", { name: "Open in Google Maps" })).toBeInTheDocument();
  });

  it("the platform is restored after a test (no leaking between tests)", () => {
    expect(Platform.OS).toBe(realOS);
    render(<SettingsHeader />);
    expect(screen.getByRole("button", { name: "Open in browser" })).toBeInTheDocument();
  });
});
