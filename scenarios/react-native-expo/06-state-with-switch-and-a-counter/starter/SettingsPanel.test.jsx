// These tests are given. Read the names: each one is a requirement.
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import SettingsPanel from "./SettingsPanel";

describe("SettingsPanel (Switch and counter)", () => {
  it("starts with notifications on and volume 2", () => {
    render(<SettingsPanel />);
    expect(screen.getByText("Notifications: on")).toBeInTheDocument();
    expect(screen.getByRole("switch", { name: "Notifications" })).toBeChecked();
    expect(screen.getByText("Volume: 2")).toBeInTheDocument();
  });

  it("toggling the switch changes the text to off and back to on", async () => {
    const user = userEvent.setup();
    render(<SettingsPanel />);
    const toggle = screen.getByRole("switch", { name: "Notifications" });
    await user.click(toggle);
    expect(screen.getByText("Notifications: off")).toBeInTheDocument();
    expect(toggle).not.toBeChecked();
    await user.click(toggle);
    expect(screen.getByText("Notifications: on")).toBeInTheDocument();
  });

  it("Increase adds one and Decrease takes one away", async () => {
    const user = userEvent.setup();
    render(<SettingsPanel />);
    await user.click(screen.getByRole("button", { name: "Increase" }));
    expect(screen.getByText("Volume: 3")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Decrease" }));
    await user.click(screen.getByRole("button", { name: "Decrease" }));
    expect(screen.getByText("Volume: 1")).toBeInTheDocument();
  });

  it("stops at 5: Increase becomes disabled", async () => {
    const user = userEvent.setup();
    render(<SettingsPanel />);
    const increase = screen.getByRole("button", { name: "Increase" });
    for (let i = 0; i < 3; i++) await user.click(increase);
    expect(screen.getByText("Volume: 5")).toBeInTheDocument();
    expect(increase).toBeDisabled();
  });

  it("stops at 0: Decrease becomes disabled", async () => {
    const user = userEvent.setup();
    render(<SettingsPanel />);
    const decrease = screen.getByRole("button", { name: "Decrease" });
    await user.click(decrease);
    await user.click(decrease);
    expect(screen.getByText("Volume: 0")).toBeInTheDocument();
    expect(decrease).toBeDisabled();
  });

  it("turning notifications off disables both volume buttons", async () => {
    const user = userEvent.setup();
    render(<SettingsPanel />);
    expect(screen.getByRole("button", { name: "Increase" })).toBeEnabled();
    await user.click(screen.getByRole("switch", { name: "Notifications" }));
    expect(screen.getByRole("button", { name: "Increase" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Decrease" })).toBeDisabled();
  });
});
