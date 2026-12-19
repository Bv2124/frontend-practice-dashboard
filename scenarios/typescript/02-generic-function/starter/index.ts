// TODO: make these functions generic so the result keeps its real type.
// Right now `any` throws the type information away.
function firstItem(items: any[]): any {
  return items[0];
}

// TODO: add <T, K extends keyof T> and use T[K][] as the return type.
function pluck(items: any[], key: string): any[] {
  return items.map((item) => item[key]);
}

const people = [
  { name: "Asha", age: 31 },
  { name: "Ben", age: 28 },
];

console.log("1. first number:", firstItem([10, 20, 30]));
console.log("2. first string:", firstItem(["a", "b"]));
console.log("3. empty:", firstItem([]));
console.log("4. names:", pluck(people, "name"));
console.log("5. ages:", pluck(people, "age"));
