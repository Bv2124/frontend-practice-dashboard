# ESLint and Prettier

A new teammate asks: "Why do we have both ESLint and Prettier? Aren't they the same thing? And why does my PR keep failing on style?"

## Task
1. Explain what each tool does and how they differ.
2. Show how to set both up in a React + TypeScript project without them conflicting.
3. Show how you would enforce them automatically (editor, pre-commit, CI).
4. Give three ESLint rules you consider essential for React and say why.
5. Explain how you would roll out a stricter rule on a big existing codebase.

## What a good answer covers
- Code quality rules versus formatting.
- `eslint-config-prettier`, `lint-staged`, Husky and a CI step.
- Flat config (`eslint.config.js`) and the `package.json` scripts.
- Sensible rule choices (`react-hooks/rules-of-hooks`, `exhaustive-deps`, `no-unused-vars`).
