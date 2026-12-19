# How do you review code

**I review in layers: first the why, then the design, then the details, and I phrase every comment as a question or a suggestion the author can act on.** The goal of a review is a better change and a better teammate, not a list of nitpicks.

## Analogy
A code review is like **proofreading a colleague's essay**. You first check the argument holds together (design), then the structure (readability), and only last the commas (style). If you start with commas you miss that the argument is wrong, and the author feels attacked.

## Key points

### A repeatable process
1. **Context first (2 minutes).** Read the ticket and the PR description. If I cannot say in one sentence what the change is for, I ask before reading code.
2. **Size check.** Under about 400 changed lines is reviewable in one sitting. Bigger than that I ask to split it, or I review commit by commit.
3. **Big picture.** Is this the right approach? Does it fit the existing architecture? Is something being built that already exists? This is the most valuable and the hardest to fix later.
4. **Correctness and edge cases.** Empty and error states, loading, race conditions, stale closures, missing effect cleanup, null access, off by one, timezone and locale.
5. **Tests.** Do they test behaviour, not implementation? Would they fail if the feature broke? Is the unhappy path covered?
6. **Frontend specifics.** Accessibility (labels, keyboard, focus), performance (re-renders, bundle size, images), security (unsanitised HTML, tokens in localStorage), and responsive behaviour.
7. **Readability and naming.** Could a new joiner follow this in six months?
8. **Run it.** For UI changes I pull the branch or open the preview deployment and click through. Reading alone misses layout and interaction bugs.

### Let machines do the boring part
Formatting, import order, unused variables and type errors belong to Prettier, ESLint, TypeScript and CI. If I find myself commenting on style, the right fix is a lint rule, not a human comment.

### How I word comments
| Instead of | I write |
|---|---|
| "This is wrong." | "What happens if `items` is empty here? I think `reduce` throws without an initial value." |
| "Use a Map." | "Suggestion: a Map would make this lookup O(1) instead of scanning the array each render. Happy either way for this list size." |
| "Why did you do it like this?" | "Can you help me understand why we need the extra state here? I was expecting to derive it from props." |

I label severity so the author knows what blocks the merge: **blocking** (bug, security, broken contract), **suggestion** (would improve it), **nit** (take it or leave it). I also leave at least one genuine positive comment when something is well done.

### Being a good reviewee too
I keep my own PRs small, write a description with screenshots, and self review the diff before asking anyone else.

## Worked example (STAR)
- **Situation**: A teammate opened a PR adding a debounced search box to a product list, about 250 lines. We were a team of five shipping weekly.
- **Task**: I was the assigned reviewer and the change was going out that Friday.
- **Action**: I read the ticket, then ran the preview. The big picture was fine. In the code I noticed the debounce was created inside the component body, so every keystroke re-render created a new debounced function and the debounce never actually worked. I also saw the previous request was not cancelled, so a slow response could overwrite a newer one. I commented: "Blocking: I think the debounce is recreated on each render, so it never fires once. Could we hold it in a `useRef` or `useMemo`? Also, a slow earlier request could win the race. An `AbortController` in the effect cleanup would solve both. Happy to pair on it." I also praised the clean loading and empty states.
- **Result**: We paired for 15 minutes and fixed both. Network calls on a typical search dropped from about 8 to 1, and the author later caught the same bug in another PR and cited the thread. I also proposed a lint rule for hooks dependencies, which we adopted.

## What to say in the interview
"I review in layers. I start with the description to understand why the change exists, then I judge the approach before the details, because design problems are expensive later. Then I check edge cases, tests, accessibility and performance, and I actually run the UI rather than only reading the diff. I leave style to the linter. In comments I ask questions and give a reason, I mark what is blocking and what is a nit, and I point out what was done well. If a PR is too big I ask to split it. For example, on a debounced search PR I found the debounce was recreated on every render and a race condition on responses, and we fixed both in a short pairing session instead of a long comment thread."

## What interviewers look for
- A clear, ordered method, not "I look at everything".
- Priorities: design and correctness before style.
- Empathy and tone. Reviews are a social activity.
- Ownership of quality without being a gatekeeper.
- Awareness of tooling and automation.

## Red flags
- "I mostly approve quickly, people are busy" (rubber stamping).
- "I have rejected PRs because the code style was ugly" (nitpicker, no tooling).
- Only ever talking about bugs found and never about learning from reviews.
- Contempt for a specific teammate.

## Common mistakes
- Reviewing 1,500 lines in one go and missing everything.
- Commenting on personal preference as if it were a rule.
- Blocking a merge over a nit.
- Not running the code or the preview.
- Letting reviews sit for days; a slow review is a blocker for the team. Aim to respond within a working day.
- Being silent about good work.

## Common follow-up questions
- What do you do when you disagree with the author and they will not change it? (Separate blocking from preference, explain the risk once, escalate to the team convention or a tech lead if it is truly blocking, otherwise approve and move on.)
- How big should a PR be? (Small enough to review in 20 to 30 minutes, one logical change.)
- How do you review code in an area you do not know? (Say so, focus on tests, readability and the contract, ask a domain owner to co-review.)
- How do you handle a review that you think is unfair on your own PR? (Ask for the reasoning, assume good intent, keep it in the thread, take it offline if it drags.)
