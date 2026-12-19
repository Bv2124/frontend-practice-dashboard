# Partial, Pick, Omit, Record

You have one `User` interface and a few functions that currently use `any`.
Replace every `any` with a type that is **derived from `User`** using utility types.
Do not write the field list a second time.

```ts
interface User {
  id: number;
  name: string;
  email: string;
  role: "admin" | "member";
}
```

## Types to create

| Type | Meaning | Built with |
|---|---|---|
| `UserPatch` | any subset of the fields except `id` | `Partial` + `Omit` |
| `UserPreview` | only `id` and `name` | `Pick` |
| `NewUser` | everything except `id` (the server makes the id) | `Omit` |
| `RoleCounts` | how many users per role, one number for **every** role | `Record` |

## Functions to type

1. `updateUser(user, patch)` returns a new `User` with the patch applied.
2. `toPreview(user)` returns a `UserPreview`.
3. `createUser(input, id)` takes a `NewUser` and an id and returns a `User`.
4. `countByRole(users)` returns `RoleCounts`.

## Compile errors you should get

```ts
updateUser(asha, { id: 99 });             // error: id is not allowed in a patch
createUser({ name: "Zed" }, 5);           // error: email and role are missing
const bad: RoleCounts = { admin: 1 };     // error: member is missing
```

Press **Run** to see the output and **Check types** to run `tsc --noEmit`.
