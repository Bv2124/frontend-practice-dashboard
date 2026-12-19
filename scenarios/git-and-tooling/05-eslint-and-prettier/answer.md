# ESLint and Prettier

**ESLint analyses your code for bugs and bad patterns; Prettier reformats it so everyone's code looks the same.** ESLint answers "is this code likely wrong or against our rules?", Prettier answers "how should this code be laid out?" and has almost no options on purpose.

## Analogy
ESLint is the **proofreader** who flags a missing verb or a contradictory sentence. Prettier is the **typesetter** who applies one font, margins and line breaks to the whole book. You want both, and you do not want the proofreader arguing with the typesetter about margins.

## Key points
| | ESLint | Prettier |
|---|---|---|
| Purpose | find problems, enforce conventions | format code consistently |
| Examples | unused variable, missing hook dependency, `==` | line length, quotes, semicolons, indentation |
| Configurable | hundreds of rules and plugins | a few options (`printWidth`, `singleQuote`, ...) |
| Fixes | some rules with `--fix` | everything, always |
| Understands code meaning | yes (AST + rules) | no, only layout |
| Related | TypeScript does type checking, a separate job | |

- **Linter** (ESLint): finds suspicious code. **Formatter** (Prettier): rewrites layout. **Type checker** (`tsc`): checks types. They complement each other; none replaces the others.
- Disable the formatting rules in ESLint with **`eslint-config-prettier`**, and run Prettier separately. Avoid running Prettier *inside* ESLint (`eslint-plugin-prettier`): it is slower and noisy.
- Decide style once, automate it, and stop discussing it in code review.

## Setup (React + TypeScript, ESLint flat config)

```bash
npm i -D eslint @eslint/js typescript-eslint eslint-plugin-react-hooks \
  eslint-plugin-react eslint-config-prettier prettier husky lint-staged
```

```js
// eslint.config.js
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import reactHooks from 'eslint-plugin-react-hooks';
import prettier from 'eslint-config-prettier';

export default tseslint.config(
  { ignores: ['dist', 'coverage'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    plugins: { 'react-hooks': reactHooks },
    rules: {
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      eqeqeq: 'error',
    },
  },
  prettier, // must be last: turns off rules that clash with Prettier
);
```

```json
// .prettierrc
{ "singleQuote": true, "semi": true, "printWidth": 100, "trailingComma": "all" }
```

```json
// package.json
{
  "scripts": {
    "lint": "eslint .",
    "lint:fix": "eslint . --fix",
    "format": "prettier --write .",
    "format:check": "prettier --check ."
  },
  "lint-staged": {
    "*.{ts,tsx,js,jsx}": ["eslint --fix", "prettier --write"],
    "*.{json,md,css}": ["prettier --write"]
  }
}
```

## Automating it
```mermaid
flowchart LR
  A[Editor: format on save] --> B[git commit]
  B --> C[Husky pre-commit: lint-staged on staged files]
  C --> D[git push]
  D --> E[CI: npm run lint and format:check]
  E --> F[Merge allowed]
```

```bash
npx husky init
echo "npx lint-staged" > .husky/pre-commit
```

- **Editor:** VS Code "format on save" with the Prettier extension and the ESLint extension.
- **Pre-commit:** lint-staged runs only on staged files, so it stays fast. Hooks can be skipped with `--no-verify`, so they are a convenience.
- **CI:** the real gate. Run `npm run lint` and `npm run format:check`, and make them required checks on the PR.

## Rules worth having in React
- `react-hooks/rules-of-hooks` (error): hooks called conditionally break React.
- `react-hooks/exhaustive-deps` (warn or error): catches stale closures in `useEffect` and `useCallback`.
- `@typescript-eslint/no-unused-vars` and `no-undef`: dead code and typos.
- `eqeqeq`, `no-console` (warn), `jsx-a11y` rules for accessibility, `react/jsx-key` for list keys.

## Rolling out a stricter rule on an old codebase
1. Add the rule as `warn` first and track the count.
2. Fix automatically if the rule has a fixer (`eslint --fix`) in a dedicated commit.
3. Use overrides to enforce it on new or changed directories only, then widen.
4. Switch to `error` when the warning count is zero.
5. Put a mass reformat commit into `.git-blame-ignore-revs` so `git blame` stays useful.

## What to say in the interview
"ESLint is for correctness and conventions, Prettier is for formatting, and TypeScript checks types. I let Prettier own formatting and use `eslint-config-prettier` so they never conflict. I enforce it three ways: format on save in the editor, lint-staged with Husky for staged files before commit, and the same commands in CI as a required check, because hooks can be bypassed. For React I always enable rules-of-hooks and exhaustive-deps."

## Common mistakes
- Having ESLint and Prettier fight because the Prettier config is not last or is missing.
- Disabling a rule with `// eslint-disable` everywhere instead of fixing the cause.
- Running lint on the whole repo in a pre-commit hook, making commits slow, so people skip it.
- Relying only on local hooks with no CI check.
- Mixing a mass reformat with a feature change so the diff is unreadable.
- Ignoring `exhaustive-deps` warnings.

## Common follow-up questions
- Linter versus formatter versus type checker?
- How do you add lint-staged and Husky and what are their limits?
- How do you bring a strict rule into a large legacy project?
- Flat config versus legacy `.eslintrc`?
- Why not use ESLint alone to format code?
