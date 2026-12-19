// These tests are given. Read the names: each one is a requirement.
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import Articles from "./Articles";
import { fetchArticles } from "./api";

vi.mock("./api", () => ({ fetchArticles: vi.fn() }));

const rows = [
  { id: 1, title: "Hooks in depth" },
  { id: 2, title: "Keys and lists" },
];

// A promise we resolve by hand, to control the order of responses.
function deferred() {
  let resolve;
  const promise = new Promise((r) => (resolve = r));
  return { promise, resolve };
}

describe("Articles (loading / error / empty / data)", () => {
  beforeEach(() => {
    fetchArticles.mockReset();
  });

  it("shows an ActivityIndicator while the request is pending", () => {
    fetchArticles.mockReturnValue(new Promise(() => {}));
    render(<Articles topic="react" />);
    expect(screen.getByTestId("loading")).toBeInTheDocument();
    expect(screen.queryByText("Retry")).not.toBeInTheDocument();
  });

  it("renders one row per article and hides the spinner when data arrives", async () => {
    fetchArticles.mockResolvedValue(rows);
    render(<Articles topic="react" />);
    expect(await screen.findByText("Hooks in depth")).toBeInTheDocument();
    expect(screen.getByText("Keys and lists")).toBeInTheDocument();
    expect(screen.queryByTestId("loading")).not.toBeInTheDocument();
    expect(fetchArticles).toHaveBeenCalledWith("react");
  });

  it("shows 'No articles found' when the API returns an empty list", async () => {
    fetchArticles.mockResolvedValue([]);
    render(<Articles topic="empty" />);
    expect(await screen.findByText("No articles found")).toBeInTheDocument();
  });

  it("shows an error message and a Retry button when the request fails", async () => {
    fetchArticles.mockRejectedValue(new Error("boom"));
    render(<Articles topic="react" />);
    expect(await screen.findByText("Something went wrong")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Retry" })).toBeInTheDocument();
    expect(screen.queryByTestId("loading")).not.toBeInTheDocument();
  });

  it("pressing Retry goes back to loading, fetches again and can succeed", async () => {
    const user = userEvent.setup();
    fetchArticles.mockRejectedValueOnce(new Error("boom")).mockResolvedValueOnce(rows);
    render(<Articles topic="react" />);
    await user.click(await screen.findByRole("button", { name: "Retry" }));
    expect(await screen.findByText("Hooks in depth")).toBeInTheDocument();
    expect(fetchArticles).toHaveBeenCalledTimes(2);
    expect(screen.queryByText("Something went wrong")).not.toBeInTheDocument();
  });

  it("ignores a slow response for an old topic (cancel flag in the cleanup)", async () => {
    const slow = deferred();
    const fast = deferred();
    fetchArticles.mockReturnValueOnce(slow.promise).mockReturnValueOnce(fast.promise);

    const { rerender } = render(<Articles topic="react" />);
    rerender(<Articles topic="expo" />);

    fast.resolve([{ id: 3, title: "Expo Router basics" }]);
    expect(await screen.findByText("Expo Router basics")).toBeInTheDocument();

    slow.resolve(rows); // the old request finishes last
    await new Promise((r) => setTimeout(r, 20));
    expect(screen.queryByText("Hooks in depth")).not.toBeInTheDocument();
    expect(screen.getByText("Expo Router basics")).toBeInTheDocument();
  });
});
