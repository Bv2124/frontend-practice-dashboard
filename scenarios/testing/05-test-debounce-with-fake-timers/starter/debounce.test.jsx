import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { debounce } from "./debounce";
import SearchBox from "./SearchBox";

describe("debounce", () => {
  // Fake timers replace setTimeout with a clock YOU control. No real waiting.
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it("does not call the function immediately", () => {
    const fn = vi.fn();
    const debounced = debounce(fn, 200);

    debounced("a");

    expect(fn).not.toHaveBeenCalled();
  });

  // TODO: replace each todo with a real test.
  it.todo("calls the function once, with the arguments of the last call, after the delay");
  it.todo("restarts the countdown on every call");
  it.todo("cancel() stops a pending call");
  it.todo("calls the function again for a second burst of calls");
  it.todo("SearchBox sends only the final text to onSearch after the user stops typing");

  // Hint: vi.advanceTimersByTime(199) then expect not called; vi.advanceTimersByTime(1) then expect called.
  // Hint (component): const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
  // Hint (component): for userEvent use vi.useFakeTimers({ shouldAdvanceTime: true }) in that describe's beforeEach.
  void render;
  void screen;
  void userEvent;
  void SearchBox;
});
