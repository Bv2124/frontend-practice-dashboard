// These tests are given. Read the names: each one is a requirement.
import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import FruitSearch from "./FruitSearch";

const FRUIT = ["Apple", "Apricot", "Banana", "Blueberry", "Cherry"];
// Latency per query: the SHORT query "ap" is slow (1000 ms), the long query "apple" is fast (100 ms).
const LATENCY = { ap: 1000, apple: 100 };

function makeApi() {
  return vi.fn(
    (q) =>
      new Promise((resolve) => {
        setTimeout(() => resolve(FRUIT.filter((f) => f.toLowerCase().startsWith(q.toLowerCase()))), LATENCY[q] ?? 100);
      }),
  );
}

const type = (text) => fireEvent.change(screen.getByPlaceholderText("Search fruit"), { target: { value: text } });
const advance = (ms) => act(async () => { await vi.advanceTimersByTimeAsync(ms); });

describe("FruitSearch (debounce + stale responses)", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("shows the hint and makes no API call while the input is empty", async () => {
    const searchApi = makeApi();
    render(<FruitSearch searchApi={searchApi} />);
    await advance(1000);
    expect(screen.getByText("Type to search fruit")).toBeInTheDocument();
    expect(searchApi).not.toHaveBeenCalled();
  });

  it("debounces: typing a, ap, app calls the API once, 300 ms after the last keystroke", async () => {
    const searchApi = makeApi();
    render(<FruitSearch searchApi={searchApi} />);
    type("a");
    await advance(100);
    type("ap");
    await advance(100);
    type("app");
    await advance(299);
    expect(searchApi).not.toHaveBeenCalled();
    await advance(1);
    expect(searchApi).toHaveBeenCalledTimes(1);
    expect(searchApi).toHaveBeenCalledWith("app");
  });

  it("shows Searching... while loading and the rows when the response arrives", async () => {
    render(<FruitSearch searchApi={makeApi()} />);
    type("ap");
    await advance(300);
    expect(screen.getByText("Searching...")).toBeInTheDocument();
    await advance(1000);
    expect(screen.queryByText("Searching...")).not.toBeInTheDocument();
    expect(screen.getByText("Apple")).toBeInTheDocument();
    expect(screen.getByText("Apricot")).toBeInTheDocument();
    expect(screen.queryByText("Banana")).not.toBeInTheDocument();
  });

  it("shows a no-results message that includes the query", async () => {
    render(<FruitSearch searchApi={makeApi()} />);
    type("zzz");
    await advance(300 + 100);
    expect(screen.getByText('No results for "zzz"')).toBeInTheDocument();
  });

  it("ignores a stale slow response that arrives after a newer one", async () => {
    const searchApi = makeApi();
    render(<FruitSearch searchApi={searchApi} />);
    type("ap");
    await advance(300); // request for "ap" starts, it will answer at +1000 ms
    type("apple");
    await advance(300); // request for "apple" starts, it answers 100 ms later
    await advance(100);
    expect(screen.getByText("Apple")).toBeInTheDocument();
    expect(screen.queryByText("Apricot")).not.toBeInTheDocument();

    await advance(1000); // the slow "ap" answer lands now: it must be ignored
    expect(searchApi).toHaveBeenCalledTimes(2);
    expect(screen.getByText("Apple")).toBeInTheDocument();
    expect(screen.queryByText("Apricot")).not.toBeInTheDocument();
  });

  it("clearing the input goes back to the hint and drops the results", async () => {
    const searchApi = makeApi();
    render(<FruitSearch searchApi={searchApi} />);
    type("apple");
    await advance(400);
    expect(screen.getByText("Apple")).toBeInTheDocument();

    type("");
    await advance(1000);
    expect(screen.getByText("Type to search fruit")).toBeInTheDocument();
    expect(screen.queryByText("Apple")).not.toBeInTheDocument();
    expect(searchApi).toHaveBeenCalledTimes(1);
  });
});
