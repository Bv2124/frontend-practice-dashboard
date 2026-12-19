import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import useCounter from "./useCounter";

describe("useCounter", () => {
  it("starts at 0 by default", () => {
    // A hook can only run inside a component. renderHook gives it a throwaway one.
    const { result } = renderHook(() => useCounter());
    expect(result.current.count).toBe(0);
  });

  // TODO: replace each todo with a real test.
  it.todo("starts at the initial value");
  it.todo("increment and decrement change the count by 1");
  it.todo("uses the step option");
  it.todo("never goes above max or below min");
  it.todo("reset goes back to the initial value");
  it.todo("calling increment three times in one act adds three");
  it.todo("keeps the same function identities between renders");

  // Hint: const { result } = renderHook(() => useCounter({ initial: 5 }));
  // Hint: state updates must be wrapped: act(() => { result.current.increment(); });
  // Hint: read the latest values from result.current AFTER act, never from an old destructure.
  void act;
});
