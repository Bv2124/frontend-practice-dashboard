// These tests are given. Read the names: each one is a requirement.
// The in-memory AsyncStorage stand-in is shared by every test in this file, so clear it first.
import AsyncStorage from "@react-native-async-storage/async-storage";
import { act, render, renderHook, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import Counter from "./Counter";
import { usePersistedState } from "./usePersistedState";

describe("usePersistedState (through the Counter component)", () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  it("shows a loading state first, then the initial value when nothing is stored", async () => {
    render(<Counter />);
    expect(screen.getByTestId("loading")).toBeInTheDocument();
    expect(await screen.findByText("Count: 0")).toBeInTheDocument();
  });

  it("restores a stored value", async () => {
    await AsyncStorage.setItem("count", "7");
    render(<Counter />);
    expect(await screen.findByText("Count: 7")).toBeInTheDocument();
  });

  it("saves every change and a remount (an app restart) restores it", async () => {
    const user = userEvent.setup();
    const first = render(<Counter />);
    await user.click(await screen.findByRole("button", { name: "Increment" }));
    await user.click(screen.getByRole("button", { name: "Increment" }));
    expect(screen.getByText("Count: 2")).toBeInTheDocument();
    await waitFor(async () => expect(await AsyncStorage.getItem("count")).toBe("2"));
    first.unmount();

    render(<Counter />);
    expect(await screen.findByText("Count: 2")).toBeInTheDocument();
  });
});

describe("usePersistedState (with renderHook)", () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  it("returns [initialValue, setValue, false] first and ready becomes true after the read", async () => {
    const { result } = renderHook(() => usePersistedState("k", "hello"));
    expect(result.current[0]).toBe("hello");
    expect(typeof result.current[1]).toBe("function");
    expect(result.current[2]).toBe(false);
    await waitFor(() => expect(result.current[2]).toBe(true));
    expect(result.current[0]).toBe("hello");
  });

  it("never overwrites a stored value with the initial value", async () => {
    await AsyncStorage.setItem("k", JSON.stringify("saved"));
    const { result } = renderHook(() => usePersistedState("k", "initial"));
    await waitFor(() => expect(result.current[2]).toBe(true));
    expect(result.current[0]).toBe("saved");
    await new Promise((r) => setTimeout(r, 20));
    expect(await AsyncStorage.getItem("k")).toBe(JSON.stringify("saved"));
  });

  it("supports functional updates like useState", async () => {
    const { result } = renderHook(() => usePersistedState("n", 1));
    await waitFor(() => expect(result.current[2]).toBe(true));
    act(() => result.current[1]((n) => n + 1));
    act(() => result.current[1]((n) => n + 1));
    expect(result.current[0]).toBe(3);
    await waitFor(async () => expect(await AsyncStorage.getItem("n")).toBe("3"));
  });

  it("stores objects as JSON and reads them back", async () => {
    const { result, unmount } = renderHook(() => usePersistedState("prefs", { theme: "light" }));
    await waitFor(() => expect(result.current[2]).toBe(true));
    act(() => result.current[1]({ theme: "dark", size: 2 }));
    await waitFor(async () => expect(await AsyncStorage.getItem("prefs")).toBe('{"theme":"dark","size":2}'));
    unmount();

    const again = renderHook(() => usePersistedState("prefs", { theme: "light" }));
    await waitFor(() => expect(again.result.current[2]).toBe(true));
    expect(again.result.current[0]).toEqual({ theme: "dark", size: 2 });
  });
});
