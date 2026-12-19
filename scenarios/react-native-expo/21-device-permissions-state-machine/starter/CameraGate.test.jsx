// These tests are given. Read the names: each one is a requirement.
import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import CameraGate from "./CameraGate";

// A promise we resolve by hand, so a test can look at the "asking" state.
function deferred() {
  let resolve;
  const promise = new Promise((r) => {
    resolve = r;
  });
  return { promise, resolve };
}

describe("CameraGate (permission state machine)", () => {
  it("idle: shows the reason and an Allow camera button, no preview", () => {
    render(<CameraGate requestPermission={vi.fn()} openSettings={vi.fn()} />);
    expect(screen.getByText("We need your camera to scan codes")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Allow camera" })).toBeInTheDocument();
    expect(screen.queryByTestId("camera-preview")).not.toBeInTheDocument();
  });

  it("asking: shows the waiting text and disables the button while the request is pending", async () => {
    const user = userEvent.setup();
    const d = deferred();
    const requestPermission = vi.fn(() => d.promise);
    render(<CameraGate requestPermission={requestPermission} openSettings={vi.fn()} />);

    await user.click(screen.getByRole("button", { name: "Allow camera" }));

    expect(screen.getByText("Waiting for your answer...")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Allow camera" })).toHaveAttribute("aria-disabled", "true");
    // fireEvent skips the pointer-events check, so we can try to press a disabled button.
    fireEvent.click(screen.getByRole("button", { name: "Allow camera" }));
    expect(requestPermission).toHaveBeenCalledTimes(1);

    await act(async () => d.resolve("granted"));
  });

  it("granted: shows the camera preview and hides the button", async () => {
    const user = userEvent.setup();
    render(<CameraGate requestPermission={vi.fn().mockResolvedValue("granted")} openSettings={vi.fn()} />);
    await user.click(screen.getByRole("button", { name: "Allow camera" }));
    expect(await screen.findByTestId("camera-preview")).toHaveTextContent("Camera is on");
    expect(screen.queryByRole("button", { name: "Allow camera" })).not.toBeInTheDocument();
  });

  it("denied: explains and Open settings calls openSettings", async () => {
    const user = userEvent.setup();
    const openSettings = vi.fn();
    render(<CameraGate requestPermission={vi.fn().mockResolvedValue("denied")} openSettings={openSettings} />);
    await user.click(screen.getByRole("button", { name: "Allow camera" }));

    expect(await screen.findByText("Camera permission was denied")).toBeInTheDocument();
    expect(screen.queryByTestId("camera-preview")).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Open settings" }));
    expect(openSettings).toHaveBeenCalledTimes(1);
  });

  it("undetermined: goes back to idle so the user can try again", async () => {
    const user = userEvent.setup();
    const requestPermission = vi.fn().mockResolvedValue("undetermined");
    render(<CameraGate requestPermission={requestPermission} openSettings={vi.fn()} />);

    await user.click(screen.getByRole("button", { name: "Allow camera" }));

    expect(await screen.findByText("We need your camera to scan codes")).toBeInTheDocument();
    expect(screen.queryByText("Waiting for your answer...")).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Allow camera" }));
    expect(requestPermission).toHaveBeenCalledTimes(2);
  });
});
