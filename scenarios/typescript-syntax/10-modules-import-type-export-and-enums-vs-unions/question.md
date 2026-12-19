# Modules: import type, export and enums vs unions

This exercise has two files: `types.ts` (given, **do not edit**) and `index.ts` (your work).

1. **Imports**: `index.ts` needs the value `APP_NAME` and the type `User` from `./types`. Import the value normally and the type with **`import type`** (one line each).
2. **`as const`**: `ROLES` must be a readonly tuple of literals `["admin", "editor", "viewer"]`, and `Role` must be the union of its items (derive it, do not retype it).
3. **Enum**: `Status` is a string enum with `Active = "ACTIVE"` and `Inactive = "INACTIVE"`. `statusLabel(Status.Active)` is `"Active account"`.
4. **Union instead of enum**: `Priority` is the union `"low" | "medium" | "high"`.
5. **Exports**: everything in `index.ts` that other files could use is exported (`export`).

## Syntax you need

```ts
// in shapes.ts
export interface Circle { radius: number }
export const PI = 3.14;

// in another file: a value import, then a type-only import (erased at runtime)
import { PI } from "./shapes";
import type { Circle } from "./shapes";
```

```ts
// as const: a readonly tuple of literals, and a union derived from it
export const SIZES = ["S", "M", "L"] as const;
export type Size = (typeof SIZES)[number];     // "S" | "M" | "L"

// string enum: a real object at runtime
export enum Colour { Red = "RED", Blue = "BLUE" }
const c: Colour = Colour.Red;

// union of literals: no runtime code at all
export type Mode = "dark" | "light";
```

## How it is checked

* **Run** prints `PASS` or `FAIL` lines. All lines must say `PASS`. One check reads `index.ts` as text to confirm the `import type` line (it is erased when compiled, so it cannot be seen otherwise).
* **Check types** (`tsc --noEmit`, strict) must report no errors: `ROLES`, `Role`, `Status` and `Priority` are compared with the exact types they should have.
* The `@ts-expect-error` lines in the CHECKS block (an unknown role, a raw string where the enum is required, pushing to `ROLES`) must stay valid. Do not edit the CHECKS block.
