/**
 * WHAT:  A Zustand store for a task list: state, actions, selectors and localStorage persistence.
 * WHY:   Zustand is the popular lightweight alternative to Redux. Interviewers ask how it
 *        avoids needless re-renders (selectors) and how it differs from Context.
 * HOW:
 *   1. create() returns a hook. State and actions live together in one object.
 *   2. set() merges changes into the state. Always return NEW arrays and objects.
 *   3. Components subscribe with selectors, so only the data they read causes a re-render.
 *   4. The persist middleware saves { tasks, filter } to localStorage and restores it on load.
 * EDGE CASES: blank titles, unknown ids, selectors that return new arrays (useShallow),
 *             saving only plain data (no functions).
 */
import { create } from "zustand";
import { persist } from "zustand/middleware";

const initialTasks = [
  { id: "a1", title: "Learn Zustand", done: false },
  { id: "a2", title: "Ship the feature", done: false },
];

// Tiny id helper. Fine for a demo. Use crypto.randomUUID() in production code.
const makeId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

// STEP 1: create the store. `persist(...)` wraps the initializer to add localStorage support.
// Analogy: a whiteboard in the hallway that somebody photographs, so it can be restored tomorrow.
export const useTaskStore = create(
  persist(
    (set) => ({
      // STEP 2: the state.
      tasks: initialTasks,
      filter: "all", // "all" | "active" | "done"

      // STEP 3: the actions live in the store. They are stable functions, so a component that
      // only selects an action never re-renders when the data changes.
      addTask: (title) => {
        const clean = title.trim();
        if (!clean) return; // edge case: ignore blank input
        // set() with a function receives the CURRENT state. Return the part to merge.
        set((state) => ({ tasks: [...state.tasks, { id: makeId(), title: clean, done: false }] }));
      },
      toggleTask: (id) =>
        set((state) => ({
          tasks: state.tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
        })),
      removeTask: (id) => set((state) => ({ tasks: state.tasks.filter((t) => t.id !== id) })),
      clearDone: () => set((state) => ({ tasks: state.tasks.filter((t) => !t.done) })),
      // COMMON MISTAKE: mutating (state.tasks.push(x)) keeps the same reference, so no re-render.
      setFilter: (filter) => set({ filter }),
    }),
    {
      // STEP 4: persistence. `name` is the localStorage key.
      name: "fpd-zustand-tasks",
      // INTERVIEW TIP: partialize chooses WHAT to save. Save data, not actions or UI noise.
      partialize: (state) => ({ tasks: state.tasks, filter: state.filter }),
    }
  )
);

// STEP 5: selectors are plain functions of the state. They are easy to test and reuse.
// Using them with useShallow in a component avoids the "new array every call" problem.
export const selectVisibleTasks = (state) => {
  if (state.filter === "active") return state.tasks.filter((t) => !t.done);
  if (state.filter === "done") return state.tasks.filter((t) => t.done);
  return state.tasks;
};

// A number is compared by value, so this selector needs no useShallow.
export const selectRemaining = (state) => state.tasks.filter((t) => !t.done).length;
