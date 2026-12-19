// TODO 1: Animal (name) and Dog (extends Animal, adds bark). Use `interface ... extends`.
type Animal = any;
type Dog = any;

// TODO 2: declare AppConfig TWICE with the same name: first { apiUrl: string }, then { debug: boolean }.
// Only one keyword allows the same name twice. Remove the `any` line below when you are done.
type AppConfig = any;

// TODO 3: Status = "idle" | "loading" | "done"
type Status = any;

// TODO 4: Result<T> = { ok: true; data: T } | { ok: false; error: string }
type Result<T> = any;

// TODO 5: Point = [number, number]
type Point = any;

// TODO 6: interface Loggable { log(message: string): void }, then make the class implement it.
type Loggable = any;

class Logger {
  log(message: string): void {
    console.log("   [log]", message);
  }
}

// TODO 7: AdminUser = User & { permissions: string[] }
interface User {
  id: number;
  name: string;
}
type AdminUser = any;

const rex: Dog = { name: "Rex", bark: () => "woof" };
const config: AppConfig = { apiUrl: "/api", debug: true };
const status: Status = "loading";
const ok: Result<number> = { ok: true, data: 42 };
const failed: Result<number> = { ok: false, error: "boom" };
const origin: Point = [0, 0];
const admin: AdminUser = { id: 1, name: "Asha", permissions: ["read", "write"] };
const logger: Loggable = new Logger();

console.log("1. dog:", rex.name, rex.bark());
console.log("2. config:", config);
console.log("3. status:", status);
console.log("4. results:", ok, failed);
console.log("5. point:", origin);
console.log("6. logger:");
logger.log("hello");
console.log("7. admin:", admin);

export {};
