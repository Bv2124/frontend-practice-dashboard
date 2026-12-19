# Bundle size analysis steps

Your React app's main JavaScript bundle has grown to **1.4 MB (about 420 KB gzipped)**. Time to interactive on a mid range phone is poor.

**Question:** Walk me through, step by step, how you would **find** what is making the bundle big and **reduce** it. Name the tools and the typical fixes, and explain how you would keep it from growing back.

## What the interviewer wants to hear
1. A **measure first** approach with a named tool (bundle visualiser, source map explorer).
2. A repeatable list of checks, not a random list of tips.
3. Understanding of tree shaking, code splitting, duplicates and compression.
4. Prevention: budgets and CI.

## Warm up
| Term | Meaning |
|---|---|
| Parsed size | Size of the JS the browser actually parses and runs (minified, not compressed) |
| Gzip / Brotli size | Size sent over the network (what download time depends on) |
| Chunk | A separate output file created by code splitting |
| Tree shaking | Removing exports that nothing imports |
