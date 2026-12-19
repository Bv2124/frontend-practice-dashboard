// Demo users. A real app stores a slow salted hash (argon2, bcrypt, scrypt), never plain text.
export const USERS = [
  { id: "1", username: "ada", password: "secret123", role: "admin" as const },
  { id: "2", username: "bob", password: "hunter2", role: "user" as const },
];
