import { describe, expect, it } from "vitest";
import { chunk, formatDuration, slugify } from "./utils";

describe("slugify", () => {
  it("lowercases and joins words with dashes", () => {
    expect(slugify("Hello World")).toBe("hello-world");
  });

  // TODO: write the rest. `it.each` runs one test per row of a table.
  it.todo("handles accents, punctuation, extra spaces and leading or trailing symbols (use it.each)");
  it.todo("returns an empty string for an empty or symbols-only input");
});

describe("formatDuration", () => {
  it.todo("formats seconds under an hour as m:ss (use it.each)");
  it.todo("formats an hour or more as h:mm:ss");
  it.todo("ignores fractions of a second");
  it.todo("throws a RangeError for negative, NaN and Infinity");
});

describe("chunk", () => {
  it.todo("splits an array into groups of the given size, last group may be shorter");
  it.todo("returns an empty array for an empty input");
  it.todo("does not mutate the input array");
  it.todo("throws a RangeError when size is 0, negative or not an integer");
});

// Hint: it.each([["Hello World", "hello-world"], ["  a  b  ", "a-b"]])("slugify(%j) -> %j", (input, expected) => { ... });
// Hint: expect(() => formatDuration(-1)).toThrow(RangeError);  (wrap the call in a function!)
void expect;
void chunk;
void formatDuration;
