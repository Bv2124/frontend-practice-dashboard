/**
 * WHAT:  Tests for a component that loads data with fetch, using a mocked fetch.
 * WHY:   Almost every real component talks to an API. Interviewers check that you never hit the
 *        network in tests, that you can cover loading, success, empty and error, and that you
 *        know findBy (wait) from getBy (now).
 * HOW:
 *   1. Replace the global fetch with a vi.fn() for each test (vi.stubGlobal).
 *   2. Make it resolve with a fake response object, or reject, or never settle.
 *   3. Render, then wait for the result with findBy* (async queries retry until timeout).
 *   4. Assert on the screen and on how fetch was called.
 *   5. Restore the real fetch after each test.
 * EDGE CASES: pending request, empty list, HTTP 500 (response.ok is false), network failure (rejection).
 */
import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import UserList from "./UserList";

// STEP 1: a helper that builds what a real Response looks like to the component.
// The component only uses `ok`, `status` and `json()`, so the fake needs only those.
// INTERVIEW TIP: fake the smallest surface the code under test uses, no more.
function jsonResponse(body, { ok = true, status = 200 } = {}) {
  return { ok, status, json: async () => body };
}

describe("UserList", () => {
  // STEP 2: always undo global fakes. Think of it as tidying the table after each meal.
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  // STEP 3: the in-between state. A never-settling promise freezes the component in "loading".
  it("shows a loading message while the request is pending", () => {
    vi.stubGlobal("fetch", vi.fn(() => new Promise(() => {})));
    render(<UserList />);
    expect(screen.getByText("Loading users...")).toBeInTheDocument();
  });

  // STEP 4: the happy path.
  it("requests /api/users once and renders the names it returns", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      jsonResponse([
        { id: 1, name: "Ada" },
        { id: 2, name: "Linus" },
      ]),
    );
    vi.stubGlobal("fetch", fetchMock);

    render(<UserList />);

    // COMMON MISTAKE: using getByText here. The data is not there yet, so it would throw.
    // findBy* keeps retrying until the element shows up (or a timeout).
    expect(await screen.findByText("Ada")).toBeInTheDocument();
    expect(screen.getByText("Linus")).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.queryByText("Loading users...")).not.toBeInTheDocument();

    // StrictMode is not used by render(), so one call is expected.
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock).toHaveBeenCalledWith("/api/users");
  });

  // STEP 5: a successful response with no data is a different screen from an error.
  it("shows 'No users yet' when the API returns an empty array", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(jsonResponse([])));
    render(<UserList />);
    expect(await screen.findByText("No users yet")).toBeInTheDocument();
    expect(screen.queryByRole("list")).not.toBeInTheDocument();
  });

  // STEP 6: the server answered, but with a failure. fetch does NOT reject on a 500,
  // it resolves with ok: false. The component must check response.ok.
  it("shows an error alert when the server answers with a 500", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(jsonResponse(null, { ok: false, status: 500 })));
    render(<UserList />);
    expect(await screen.findByRole("alert")).toHaveTextContent("Could not load users");
  });

  // STEP 7: the request never reached the server at all.
  // INTERVIEW TIP: name both failure kinds: "bad status" resolves, "network down" rejects.
  it("shows an error alert when fetch itself rejects (network down)", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("Failed to fetch")));
    render(<UserList />);
    expect(await screen.findByRole("alert")).toHaveTextContent("Could not load users");
  });
});
