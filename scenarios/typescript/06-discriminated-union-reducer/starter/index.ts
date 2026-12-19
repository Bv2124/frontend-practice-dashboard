interface Todo {
  id: number;
  text: string;
  done: boolean;
}
type State = Todo[];

// TODO 1: replace `any` with a discriminated union of four actions:
//   { type: "add"; id: number; text: string }
//   { type: "toggle"; id: number }
//   { type: "remove"; id: number }
//   { type: "clear-done" }
type Action = any;

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "add":
      // TODO 2: return a NEW array with the new todo appended (done: false).
      return state;
    case "toggle":
      // TODO 3: map over the todos and flip `done` for the matching id (do not mutate).
      return state;
    case "remove":
      // TODO 4: filter out the todo with this id.
      return state;
    // TODO 5: add a "clear-done" case that keeps only the todos that are not done.
    default:
      // TODO 6: exhaustiveness check. Assign `action` to a variable typed `never`
      // so a missing case becomes a compile error, then return state.
      return state;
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

export {};
