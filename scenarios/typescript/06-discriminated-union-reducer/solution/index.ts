/**
 * WHAT:  A todo reducer whose actions are a discriminated union, with an
 *        exhaustiveness check so a forgotten action is a compile error.
 * WHY:   This is the standard "type a reducer" question. It tests unions, narrowing,
 *        immutability and the `never` trick in one small program.
 * HOW:
 *   1. Give each action a literal `type` (the discriminant) and only its own fields.
 *   2. switch on `action.type`: TypeScript narrows `action` in every case.
 *   3. Return new arrays; never mutate the old state.
 *   4. In `default`, assign `action` to `never` to prove all cases are covered.
 * EDGE CASES: toggling or removing an unknown id (state unchanged), clear-done on an empty list.
 */

interface Todo {
  id: number;
  text: string;
  done: boolean;
}
type State = Todo[];

// STEP 1: the discriminated union. `type` is the "colour sticker" on each parcel.
type Action =
  | { type: "add"; id: number; text: string }
  | { type: "toggle"; id: number }
  | { type: "remove"; id: number }
  | { type: "clear-done" };

// STEP 2: a helper for the exhaustiveness check.
// If it ever receives a real value, the compiler complains at the call site.
function assertNever(value: never): never {
  throw new Error(`Unhandled action: ${JSON.stringify(value)}`);
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "add":
      // STEP 3: here `action` is { type: "add"; id; text }, so action.text is a string.
      // COMMON MISTAKE: state.push(...) mutates the old array and React would not re-render.
      return [...state, { id: action.id, text: action.text, done: false }];
    case "toggle":
      // Only `id` exists on this action. action.text would be a compile error.
      return state.map((todo) => (todo.id === action.id ? { ...todo, done: !todo.done } : todo));
    case "remove":
      return state.filter((todo) => todo.id !== action.id);
    case "clear-done":
      return state.filter((todo) => !todo.done);
    default:
      // STEP 4: all four members are handled, so `action` is `never` here.
      // INTERVIEW TIP: add a fifth action and delete one case: this line stops compiling.
      return assertNever(action);
  }
}

let state: State = [];
state = reducer(state, { type: "add", id: 1, text: "Learn unions" });
state = reducer(state, { type: "add", id: 2, text: "Write a reducer" });
state = reducer(state, { type: "toggle", id: 1 });
console.log("1. after add + toggle:", state);
state = reducer(state, { type: "remove", id: 2 });
console.log("2. after remove:", state);
state = reducer(state, { type: "clear-done" });
console.log("3. after clear-done:", state);

// STEP 5: wrong actions must not compile. @ts-expect-error fails tsc if they DO compile.
// They sit inside a function that is never called, so the runtime does not execute them.
function compileTimeChecks(): void {
  // @ts-expect-error toggle needs an id
  reducer([], { type: "toggle" });
  // @ts-expect-error text must be a string
  reducer([], { type: "add", id: 1, text: 5 });
  // @ts-expect-error "rename" is not an action
  reducer([], { type: "rename", id: 1 });
}
void compileTimeChecks;
console.log("4. unknown id keeps state:", reducer(state, { type: "toggle", id: 999 }));

export {};
