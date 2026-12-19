import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import UserList from "./UserList";

// A tiny helper that builds the object a successful fetch() would resolve to.
function jsonResponse(body, { ok = true, status = 200 } = {}) {
  return { ok, status, json: async () => body };
}

describe("UserList", () => {
  afterEach(() => {
    // Put the real fetch back so one test cannot leak its fake into the next.
    vi.unstubAllGlobals();
  });

  it("shows a loading message while the request is pending", () => {
    // A promise that never settles keeps the component in the loading state.
    vi.stubGlobal("fetch", vi.fn(() => new Promise(() => {})));
    render(<UserList />);
    expect(screen.getByText("Loading users...")).toBeInTheDocument();
  });

  // TODO: replace each todo with a real test.
  it.todo("requests /api/users once and renders the names it returns");
  it.todo("shows 'No users yet' when the API returns an empty array");
  it.todo("shows an error alert when the server answers with a 500");
  it.todo("shows an error alert when fetch itself rejects (network down)");

  // Hint: vi.stubGlobal("fetch", vi.fn().mockResolvedValue(jsonResponse([{ id: 1, name: "Ada" }])));
  // Hint: use `await screen.findByText("Ada")`; findBy waits until the element appears.
  void jsonResponse;
  void render;
});
