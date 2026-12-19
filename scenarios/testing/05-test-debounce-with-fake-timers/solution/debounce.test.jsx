/**
 * WHAT:  Tests for a debounce function and a SearchBox that uses it, with Vitest fake timers.
 * WHY:   Time based code is hard to test if you wait for real. Interviewers want to see that
 *        you can control the clock (vi.useFakeTimers) instead of using sleep() or flaky timeouts.
 * HOW:
 *   1. vi.useFakeTimers() replaces setTimeout / Date with a clock you control.
 *   2. Call the code, then move time with vi.advanceTimersByTime(ms).
 *   3. Assert on a vi.fn() spy: not called before the delay, called after it.
 *   4. vi.useRealTimers() in afterEach so other tests are not affected.
 *   5. With userEvent, pass `advanceTimers` so its own small delays do not hang.
 * EDGE CASES: one tick before the delay, a call resetting the countdown, cancel, two separate bursts.
 */
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { debounce } from "./debounce";
import SearchBox from "./SearchBox";

describe("debounce", () => {
  // STEP 1: take control of time before every test, give it back after.
  // Fake timers are like a TV remote: you pause, skip ahead and never wait for the real show.
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  // STEP 2: nothing happens synchronously.
  it("does not call the function immediately", () => {
    const fn = vi.fn();
    const debounced = debounce(fn, 200);

    debounced("a");

    expect(fn).not.toHaveBeenCalled();
  });

  // STEP 3: the core behaviour, tested on both sides of the boundary.
  // INTERVIEW TIP: test one tick BEFORE and exactly AT the delay. That is where off-by-one bugs hide.
  it("calls the function once, with the arguments of the last call, after the delay", () => {
    const fn = vi.fn();
    const debounced = debounce(fn, 200);

    debounced("a");
    debounced("ab");
    debounced("abc");

    vi.advanceTimersByTime(199);
    expect(fn).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1);
    expect(fn).toHaveBeenCalledTimes(1);
    expect(fn).toHaveBeenCalledWith("abc");
  });

  // STEP 4: each call restarts the countdown (that is what makes it a debounce, not a delay).
  it("restarts the countdown on every call", () => {
    const fn = vi.fn();
    const debounced = debounce(fn, 200);

    debounced("first");
    vi.advanceTimersByTime(150);
    debounced("second"); // 150ms passed, but this call resets the clock
    vi.advanceTimersByTime(150); // only 150ms since the last call
    expect(fn).not.toHaveBeenCalled();

    vi.advanceTimersByTime(50);
    expect(fn).toHaveBeenCalledTimes(1);
    expect(fn).toHaveBeenCalledWith("second");
  });

  // STEP 5: cancel.
  it("cancel() stops a pending call", () => {
    const fn = vi.fn();
    const debounced = debounce(fn, 200);

    debounced("a");
    debounced.cancel();
    // COMMON MISTAKE: asserting right after cancel. You must advance time to prove nothing fires later.
    vi.advanceTimersByTime(1000);

    expect(fn).not.toHaveBeenCalled();
  });

  // STEP 6: the function is reusable after it fired.
  it("calls the function again for a second burst of calls", () => {
    const fn = vi.fn();
    const debounced = debounce(fn, 100);

    debounced(1);
    vi.advanceTimersByTime(100);
    debounced(2);
    vi.advanceTimersByTime(100);

    expect(fn).toHaveBeenCalledTimes(2);
    expect(fn).toHaveBeenNthCalledWith(1, 1);
    expect(fn).toHaveBeenNthCalledWith(2, 2);
  });
});

describe("SearchBox", () => {
  // `shouldAdvanceTime: true` lets the fake clock also tick with real time (1 ms per ms).
  // Testing Library awaits a real-looking setTimeout(0) around every userEvent call. A fully
  // frozen clock never fires it and the test hangs. Our explicit advances still control the debounce.
  beforeEach(() => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  // STEP 7: the same idea through the UI.
  // COMMON MISTAKE: userEvent with fully frozen fake timers hangs, because its internal waits use
  // setTimeout, which never ticks. `advanceTimers` tells it how to move the fake clock.
  it("sends only the final text to onSearch after the user stops typing", async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    const onSearch = vi.fn();
    render(<SearchBox onSearch={onSearch} delay={1000} />);

    await user.type(screen.getByRole("searchbox", { name: "Search" }), "react");
    expect(onSearch).not.toHaveBeenCalled(); // typed 5 characters, still waiting (a long delay keeps this safe even on a slow machine)

    vi.advanceTimersByTime(1000);

    expect(onSearch).toHaveBeenCalledTimes(1);
    expect(onSearch).toHaveBeenCalledWith("react");
  });
});
