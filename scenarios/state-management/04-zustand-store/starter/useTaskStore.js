import { create } from "zustand";

const initialTasks = [
  { id: "a1", title: "Learn Zustand", done: false },
  { id: "a2", title: "Ship the feature", done: false },
];

// TODO: wrap the initializer in the `persist` middleware (from "zustand/middleware")
// with a `name` and a `partialize` that saves only { tasks, filter }.
export const useTaskStore = create((set) => ({
  tasks: initialTasks,
  filter: "all", // "all" | "active" | "done"

  // TODO: implement the actions. Return NEW arrays, never mutate.
  addTask: (title) => {},
  toggleTask: (id) => {},
  removeTask: (id) => {},
  clearDone: () => {},
  setFilter: (filter) => set({ filter }),
}));

// TODO: return only the tasks that match the current filter.
export const selectVisibleTasks = (state) => state.tasks;

// TODO: return how many tasks are not done.
export const selectRemaining = (state) => 0;
