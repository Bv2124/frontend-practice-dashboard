/**
 * WHAT:  Unit tests for three pure functions (slugify, formatDuration, chunk) with Vitest.
 * WHY:   Pure functions are the easiest and most valuable thing to test. Interviewers look for
 *        table driven tests (it.each), edge cases, error cases and a check that inputs are not mutated.
 * HOW:
 *   1. Group tests per function with describe().
 *   2. Use it.each([...]) for input -> output tables (one line per case, clear failure names).
 *   3. Use expect(() => fn(bad)).toThrow(...) for error cases (wrap the call in a function).
 *   4. Use toEqual for arrays and objects, toBe for primitives.
 * EDGE CASES: empty input, symbols only, accents, fractions, hour boundaries, invalid arguments, mutation.
 */
import { describe, expect, it } from "vitest";
import { chunk, formatDuration, slugify } from "./utils";

describe("slugify", () => {
  it("lowercases and joins words with dashes", () => {
    expect(slugify("Hello World")).toBe("hello-world");
  });

  // STEP 1: a table of cases. Each row becomes its own test with a readable name.
  // INTERVIEW TIP: say "table driven tests keep the cases data, not code, so adding a case is one line".
  it.each([
    ["  Hello,   World!  ", "hello-world"], // extra spaces and punctuation
    ["Café au Lait", "cafe-au-lait"], // accents removed
    ["React 19: What's new?", "react-19-what-s-new"], // digits kept, symbols become dashes
    ["---a---b---", "a-b"], // repeated and edge dashes collapse
    ["ALREADY-slugged", "already-slugged"],
  ])("slugify(%j) returns %j", (input, expected) => {
    expect(slugify(input)).toBe(expected);
  });

  // STEP 2: the empty edges.
  it.each([[""], ["   "], ["!!!"]])("returns an empty string for %j", (input) => {
    expect(slugify(input)).toBe("");
  });
});

describe("formatDuration", () => {
  // STEP 3: normal cases and the boundaries around a minute and an hour.
  it.each([
    [0, "0:00"],
    [5, "0:05"],
    [59, "0:59"],
    [60, "1:00"],
    [65, "1:05"],
    [3599, "59:59"],
  ])("formats %i seconds as %s", (seconds, expected) => {
    expect(formatDuration(seconds)).toBe(expected);
  });

  it("formats an hour or more as h:mm:ss", () => {
    expect(formatDuration(3600)).toBe("1:00:00");
    expect(formatDuration(3723)).toBe("1:02:03");
    expect(formatDuration(36000)).toBe("10:00:00");
  });

  it("ignores fractions of a second", () => {
    expect(formatDuration(59.9)).toBe("0:59");
  });

  // STEP 4: errors. COMMON MISTAKE: expect(formatDuration(-1)).toThrow(). The call runs BEFORE
  // expect sees it, so the error escapes. Pass a function so expect can run it inside a try/catch.
  it.each([[-1], [NaN], [Infinity], ["5"]])("throws a RangeError for %j", (bad) => {
    expect(() => formatDuration(bad)).toThrow(RangeError);
  });
});

describe("chunk", () => {
  it("splits an array into groups of the given size, last group may be shorter", () => {
    expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
    expect(chunk([1, 2, 3, 4], 2)).toEqual([[1, 2], [3, 4]]);
    expect(chunk([1, 2, 3], 5)).toEqual([[1, 2, 3]]);
  });

  it("returns an empty array for an empty input", () => {
    expect(chunk([], 3)).toEqual([]);
  });

  // STEP 5: purity means no hidden side effects. Prove the input is untouched.
  // A pure function is a vending machine: same coin in, same snack out, and the coin purse is not changed.
  it("does not mutate the input array", () => {
    const input = [1, 2, 3, 4, 5];
    chunk(input, 2);
    expect(input).toEqual([1, 2, 3, 4, 5]);
  });

  it.each([[0], [-2], [1.5], [NaN]])("throws a RangeError when size is %j", (size) => {
    expect(() => chunk([1, 2, 3], size)).toThrow(RangeError);
  });
});
