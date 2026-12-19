interface User {
  id: number;
  name: string;
  tags: string[];
}

// TODO 1: return `unknown` instead of `any` (the try / catch already returns null for bad JSON).
function parseJson(text: string): any {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

// TODO 2: change the signature to `value is User` and really check the shape:
// a non-null object, number id, string name, and tags is an array of strings.
function isUser(value: unknown): boolean {
  return true;
}

// TODO 3: use parseJson + isUser. Return a User or throw new Error("Invalid user").
// No `any` and no `as` allowed.
function loadUser(text: string): User {
  return parseJson(text);
}

// TODO 4: turn anything thrown into a readable string (Error -> message, otherwise String(err)).
function errorMessage(err: unknown): string {
  return "unknown error";
}

console.log("1. valid json:", parseJson('{"id":1}'));
console.log("2. invalid json:", parseJson("{bad"));
console.log("3. isUser:", isUser({ id: 1, name: "Asha", tags: [] }), isUser({ id: 1 }));

try {
  console.log("4. loadUser ok:", loadUser('{"id":1,"name":"Asha","tags":["a"]}'));
  console.log("4. loadUser bad:", loadUser('{"id":"x"}'));
} catch (err) {
  console.log("4. caught:", errorMessage(err));
}

console.log("5. errorMessage:", errorMessage(new Error("boom")), "|", errorMessage("text"), "|", errorMessage(404));

export {};
