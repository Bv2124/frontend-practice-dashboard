/**
 * WHAT:  Tests for a component whose dependencies (a data module and an analytics module) are mocked
 *        with vi.mock.
 * WHY:   Interviewers ask "how do you isolate the unit under test?". vi.mock replaces a whole module
 *        so the test controls what the dependency returns and can check how it was called.
 * HOW:
 *   1. vi.mock("./userService") swaps every export for a vi.fn() (automock).
 *   2. vi.mock("./analytics", factory) keeps the real constants and mocks only `track` (partial mock).
 *   3. vi.mocked(fn).mockResolvedValue(...) / mockRejectedValue(...) sets the answer per test.
 *   4. Render, await the UI, assert on the screen and on the mock calls.
 *   5. vi.resetAllMocks() in beforeEach so no test sees another test's calls or answers.
 * EDGE CASES: failing dependency (no tracking), prop change triggers a second load.
 */
import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { EVENTS, track } from "./analytics";
import Profile from "./Profile";
import { fetchUser } from "./userService";

// STEP 1: automock. vi.mock is hoisted to the top of the file, above the imports, so the imports
// above already receive the mocked module. (Think of it as swapping the shop's supplier before it opens.)
// COMMON MISTAKE: expecting to use variables declared in the test inside a vi.mock factory.
// Because of hoisting they do not exist yet. Use vi.hoisted() or set behaviour inside tests.
vi.mock("./userService");

// STEP 2: partial mock. Keep EVENTS real (it is just data) and replace only the side effect.
// INTERVIEW TIP: mock the boundary (network, analytics, time), not the code you want to test.
vi.mock("./analytics", async (importOriginal) => {
  const actual = await importOriginal();
  return { ...actual, track: vi.fn() };
});

const ada = { id: 1, name: "Ada Lovelace", role: "Engineer" };

describe("Profile", () => {
  // STEP 3: reset history AND implementations, so every test starts from a blank mock.
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("starts in the loading state", () => {
    // A promise that never settles keeps the component loading.
    vi.mocked(fetchUser).mockReturnValue(new Promise(() => {}));
    render(<Profile userId={1} />);
    expect(screen.getByText("Loading profile...")).toBeInTheDocument();
  });

  // STEP 4: control the dependency's answer, then assert on the UI.
  it("renders the name and role returned by fetchUser", async () => {
    vi.mocked(fetchUser).mockResolvedValue(ada);

    render(<Profile userId={1} />);

    expect(await screen.findByRole("heading", { name: "Ada Lovelace" })).toBeInTheDocument();
    expect(screen.getByText("Role: Engineer")).toBeInTheDocument();
  });

  // STEP 5: assert on the interaction with the dependency (how it was called).
  it("calls fetchUser with the userId prop", async () => {
    vi.mocked(fetchUser).mockResolvedValue(ada);

    render(<Profile userId={42} />);
    await screen.findByRole("heading");

    expect(fetchUser).toHaveBeenCalledTimes(1);
    expect(fetchUser).toHaveBeenCalledWith(42);
  });

  it("tracks PROFILE_VIEWED with the userId after the user loads", async () => {
    vi.mocked(fetchUser).mockResolvedValue(ada);

    render(<Profile userId={1} />);
    await screen.findByRole("heading");

    // EVENTS is the real constant thanks to the partial mock, so a typo in the event name would fail here.
    expect(track).toHaveBeenCalledTimes(1);
    expect(track).toHaveBeenCalledWith(EVENTS.PROFILE_VIEWED, { userId: 1 });
  });

  // STEP 6: the failure path. A rejected promise is the "network down" case.
  it("shows an error alert and does not track when fetchUser rejects", async () => {
    vi.mocked(fetchUser).mockRejectedValue(new Error("HTTP 500"));

    render(<Profile userId={1} />);

    expect(await screen.findByRole("alert")).toHaveTextContent("Could not load profile");
    expect(track).not.toHaveBeenCalled();
  });

  // STEP 7: a changing prop. mockResolvedValueOnce queues one answer per call, in order.
  it("loads again when the userId prop changes", async () => {
    vi.mocked(fetchUser)
      .mockResolvedValueOnce(ada)
      .mockResolvedValueOnce({ id: 2, name: "Grace Hopper", role: "Admiral" });

    const { rerender } = render(<Profile userId={1} />);
    expect(await screen.findByRole("heading", { name: "Ada Lovelace" })).toBeInTheDocument();

    rerender(<Profile userId={2} />);
    expect(await screen.findByRole("heading", { name: "Grace Hopper" })).toBeInTheDocument();

    expect(fetchUser).toHaveBeenNthCalledWith(1, 1);
    expect(fetchUser).toHaveBeenNthCalledWith(2, 2);
  });
});
