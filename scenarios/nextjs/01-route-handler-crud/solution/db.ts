// Shared in-memory "database". It resets whenever the server restarts.
export interface Todo {
  id: number;
  title: string;
  done: boolean;
}

export const todos: Todo[] = [];
let nextId = 1;

export function newId(): number {
  return nextId++;
}
