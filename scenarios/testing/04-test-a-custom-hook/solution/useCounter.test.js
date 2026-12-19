/**
 * WHAT:  Tests for a custom hook (useCounter) using renderHook and act from Testing Library.
 * WHY:   Interviewers ask "how do you test a hook?". The answer is: render it inside a
 *        throwaway component with renderHook, call its functions inside act, and read
 *        result.current for the latest return value.
 * HOW:
 *   1. renderHook(() => useCounter(options)) returns { result, rerender }.
 *   2. result.current is always the most recent return value of the hook.
 *   3. Wrap anything that updates state in act(() => { ... }) so React flushes the update.
 *   4. Assert on result.current.* after the act.
 * EDGE CASES: clamping at min and max, several updates in a single act, stable callbacks across rerenders.
 */
import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import useCounter from "./useCounter";

describe("useCounter", () => {
  // STEP 1: initial state. No act needed, nothing is updating.
  it("starts at 0 by default", () => {
    const { result } = renderHook(() => useCounter());
    expect(result.current.count).toBe(0);
  });

  it("starts at the initial value", () => {
    const { result } = renderHook(() => useCounter({ initial: 5 }));
    expect(result.current.count).toBe(5);
  });

  // STEP 2: state changes. Wrap them in act.
  // COMMON MISTAKE: destructuring `count` once and asserting on it later. It is a snapshot from
  // the first render. Always read result.current.count after the act.
  it("increment and decrement change the count by 1", () => {
    const { result } = renderHook(() => useCounter());

    act(() => result.current.increment());
    expect(result.current.count).toBe(1);

    act(() => result.current.decrement());
    act(() => result.current.decrement());
    expect(result.current.count).toBe(-1);
  });

  // STEP 3: options. Think of the hook like a function: input options, observable output.
  it("uses the step option", () => {
    const { result } = renderHook(() => useCounter({ initial: 10, step: 5 }));

    act(() => result.current.increment());
    expect(result.current.count).toBe(15);

    act(() => result.current.decrement());
    act(() => result.current.decrement());
    expect(result.current.count).toBe(5);
  });

  // STEP 4: boundaries are where bugs live.
  // INTERVIEW TIP: say "I test the edges: exactly at the limit, one past it, and the initial value outside the limits".
  it("never goes above max or below min", () => {
    const { result } = renderHook(() => useCounter({ initial: 1, min: 0, max: 2 }));

    act(() => result.current.increment());
    act(() => result.current.increment());
    act(() => result.current.increment());
    expect(result.current.count).toBe(2);

    act(() => result.current.decrement());
    act(() => result.current.decrement());
    act(() => result.current.decrement());
    expect(result.current.count).toBe(0);
  });

  it("clamps an initial value that is outside the limits", () => {
    const { result } = renderHook(() => useCounter({ initial: 50, max: 10 }));
    expect(result.current.count).toBe(10);
  });

  // STEP 5: reset.
  it("reset goes back to the initial value", () => {
    const { result } = renderHook(() => useCounter({ initial: 3 }));

    act(() => result.current.increment());
    act(() => result.current.increment());
    expect(result.current.count).toBe(5);

    act(() => result.current.reset());
    expect(result.current.count).toBe(3);
  });

  // STEP 6: batching. Three calls in one act work only if the hook uses functional updates.
  it("calling increment three times in one act adds three", () => {
    const { result } = renderHook(() => useCounter());

    act(() => {
      result.current.increment();
      result.current.increment();
      result.current.increment();
    });

    expect(result.current.count).toBe(3);
  });

  // STEP 7: referential stability. Useful because consumers may put these in dependency arrays.
  it("keeps the same function identities between renders", () => {
    const { result, rerender } = renderHook(() => useCounter());
    const first = result.current;

    rerender();

    expect(result.current.increment).toBe(first.increment);
    expect(result.current.decrement).toBe(first.decrement);
    expect(result.current.reset).toBe(first.reset);
  });
});
