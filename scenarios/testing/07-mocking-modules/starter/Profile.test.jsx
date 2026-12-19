import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { EVENTS, track } from "./analytics";
import Profile from "./Profile";
import { fetchUser } from "./userService";

// TODO 1: mock the userService module. With no factory, vitest replaces every export with a vi.fn().
// vi.mock("./userService");

// TODO 2: partially mock analytics: keep the real EVENTS constants, replace only `track`.
// vi.mock("./analytics", async (importOriginal) => ({ ...(await importOriginal()), track: vi.fn() }));

describe("Profile", () => {
  beforeEach(() => {
    // Wipe call history and fake implementations so tests do not affect each other.
    vi.resetAllMocks();
  });

  it("starts in the loading state", () => {
    // Until TODO 1 is done this would call the real fetch, so use a stub that never resolves.
    vi.stubGlobal("fetch", vi.fn(() => new Promise(() => {})));
    render(<Profile userId={1} />);
    expect(screen.getByText("Loading profile...")).toBeInTheDocument();
    vi.unstubAllGlobals();
  });

  // TODO: replace each todo with a real test once the mocks above are in place.
  it.todo("renders the name and role returned by fetchUser");
  it.todo("calls fetchUser with the userId prop");
  it.todo("tracks PROFILE_VIEWED with the userId after the user loads");
  it.todo("shows an error alert and does not track when fetchUser rejects");
  it.todo("loads again when the userId prop changes");

  // Hint: vi.mocked(fetchUser).mockResolvedValue({ id: 1, name: "Ada", role: "Engineer" });
  // Hint: expect(track).toHaveBeenCalledWith(EVENTS.PROFILE_VIEWED, { userId: 1 });
  // Hint: for the prop change use `const { rerender } = render(...)` and then `rerender(<Profile userId={2} />)`.
  void fetchUser;
  void track;
  void EVENTS;
});
