// Fix the TODOs, press Run (all lines PASS) and Check types (no errors).
// Do not edit the CHECKS block at the bottom.

type Tag = "home" | "work";
interface Todo {
  id: number;
  title: string;
  done: boolean;
  tag: Tag;
}

// TODO 1: a patch may contain any subset of the fields: `Partial<Todo>`
type TodoPatch = Todo;

// TODO 2: a preview keeps only two fields: `Pick<Todo, "id" | "title">`
type TodoPreview = Todo;

// TODO 3: a new todo has no id yet: `Omit<Todo, "id">`
type NewTodo = Todo;

// TODO 4: one number for each tag: `Record<Tag, number>`
type Counts = Record<string, number>;

function updateTodo(todo: Todo, patch: TodoPatch): Todo {
  return { ...todo, ...patch };
}

function preview(todo: Todo): TodoPreview {
  return { id: todo.id, title: todo.title };
}

let nextId = 100;
function createTodo(data: NewTodo): Todo {
  nextId += 1;
  return { ...data, id: nextId };
}

function countByTag(todos: Todo[]): Counts {
  const counts: Counts = { home: 0, work: 0 };
  for (const todo of todos) {
    counts[todo.tag] += 1;
  }
  return counts;
}

// =============================================================
// CHECKS (do not edit below this line)
// =============================================================
type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;
type Expect<T extends true> = T;

let passed = 0;
let total = 0;
function check(name: string, ok: boolean): void {
  total += 1;
  if (ok) passed += 1;
  console.log(`${ok ? "PASS" : "FAIL"} ${total}. ${name}`);
}
// compile-time checks: the starter fails to compile until the types are right
type _1 = Expect<Equal<TodoPatch, { id?: number; title?: string; done?: boolean; tag?: Tag }>>;
type _2 = Expect<Equal<TodoPreview, { id: number; title: string }>>;
type _3 = Expect<Equal<NewTodo, { title: string; done: boolean; tag: Tag }>>;
type _4 = Expect<Equal<Counts, { home: number; work: number }>>;

// never called: it only exists so tsc proves wrong values are rejected
function typeOnly(todo: Todo): void {
  // @ts-expect-error: title must be a string
  updateTodo(todo, { title: 5 });
  // @ts-expect-error: a new todo has no id
  createTodo({ id: 1, title: "x", done: false, tag: "home" });
  // @ts-expect-error: the preview needs a title too
  const p: TodoPreview = { id: 1 };
  // @ts-expect-error: the work count is missing
  const c: Counts = { home: 1 };
}

// runtime checks
const base: Todo = { id: 1, title: "Buy milk", done: false, tag: "home" };
const updated = updateTodo(base, { done: true });
check("updateTodo changes only the given fields", updated.done === true && updated.title === "Buy milk");
check("preview has only id and title", JSON.stringify(preview(base)) === '{"id":1,"title":"Buy milk"}');
check("createTodo adds id 101", createTodo({ title: "Call Sam", done: false, tag: "work" }).id === 101);
const counts = countByTag([base, { ...base, id: 2 }, { ...base, id: 3, tag: "work" }]);
check("countByTag is { home: 2, work: 1 }", counts.home === 2 && counts.work === 1);
console.log(`${passed}/${total} checks passed`);
