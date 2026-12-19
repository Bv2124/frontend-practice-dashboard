# Mocking modules

**`vi.mock("./module")` replaces a whole module with fakes for the duration of a test file, so the unit under test talks to a stand in you control.** You decide what the dependency returns and you can assert exactly how it was called.

## Analogy
Mocking a module is using a **stunt double**. The scene (your component) plays out exactly as scripted, but the dangerous actor (the network, the analytics service) is swapped for someone who does what the director says and reports every move.

## Key points
- `vi.mock("./userService")` with no factory = **automock**: every export becomes a `vi.fn()` returning `undefined`.
- `vi.mock(path, factory)` = custom mock. Use `importOriginal()` for a **partial mock** (keep real exports, replace a few).
- `vi.mock` is **hoisted** above imports. That is why imports already see the mock, and why a factory cannot use normal variables declared below (use `vi.hoisted`).
- `vi.mocked(fn)` gives TypeScript friendly access to `mockResolvedValue`, `mockRejectedValue`, `mockReturnValue`, `mockImplementation`, `...Once` variants.
- Assert interactions: `toHaveBeenCalledWith`, `toHaveBeenCalledTimes`, `toHaveBeenNthCalledWith`, `not.toHaveBeenCalled`.
- Reset between tests: `clearAllMocks` clears call history, `resetAllMocks` also clears implementations, `restoreAllMocks` restores spied originals.
- Tools compared:

| Tool | Use it for |
|---|---|
| `vi.fn()` | a standalone fake function (callbacks, props) |
| `vi.spyOn(obj, "method")` | watch or replace one method on an existing object; can restore |
| `vi.mock("./module")` | replace an entire module import |
| `vi.stubGlobal("fetch", ...)` | replace a global |

```jsx
vi.mock("./userService");
vi.mocked(fetchUser).mockResolvedValue({ id: 1, name: "Ada", role: "Engineer" });
render(<Profile userId={1} />);
expect(await screen.findByText("Ada")).toBeInTheDocument();
expect(fetchUser).toHaveBeenCalledWith(1);
```

## What to say in the interview
"I mock at the boundaries: the network layer, analytics, time. With vi.mock I replace the module, set what it returns per test with mockResolvedValue or mockRejectedValue, and assert how it was called. I use a partial mock when I want to keep real constants. I reset mocks in beforeEach so tests stay independent, and I try not to mock code I own that is cheap to run for real, because over mocking makes tests that only mirror the implementation."

## Common mistakes
- Referencing a variable inside a `vi.mock` factory that is declared later in the file (hoisting).
- Forgetting to reset mocks, so call counts leak between tests.
- Mocking too much, until the test no longer proves the component works.
- Mocking the unit under test itself.
- Asserting only that a mock was called, never with which arguments.
- Mocking a module path that differs from the one the component imports (`./userService` vs `./userService.js` resolve to the same file, but `../api/user` does not).

## Common follow-up questions
- When do you choose `vi.spyOn` over `vi.mock`?
- How do you mock a default export? (`{ default: vi.fn() }`.)
- How do you mock one function differently in two tests? (`mockResolvedValue` per test after `resetAllMocks`.)
- How would MSW change this, and why might you prefer it for network code?
