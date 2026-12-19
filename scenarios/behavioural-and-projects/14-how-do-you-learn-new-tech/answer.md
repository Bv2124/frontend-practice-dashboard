# How do you learn new tech

**I learn by building something small and real with the technology, guided by the official docs, and then I get feedback and teach it back.** I decide what to learn based on what the work needs, not on hype.

## Analogy
Learning a new framework is like **learning a city**. A guidebook (docs) gives you the map, but you only really know the city after you have walked a real route from home to work, got lost once, and could now give someone else directions.

## Key points

### My loop
1. **Why am I learning it?** Name the problem it solves for me or the team. This decides how deep to go.
2. **Mental model first (1 to 2 hours).** Read the official "getting started" and "core concepts" pages. I want to be able to explain the three or four ideas that everything else builds on (for React Query: query keys, stale time, cache, invalidation).
3. **Build a thin, real slice.** Not a to-do clone from a tutorial: a small version of an actual feature from my work, for example the filters on our orders table rebuilt with the new tool.
4. **Break it on purpose.** Error states, slow network, unmount in the middle, bad input. This is where understanding happens.
5. **Read the source or the changelog** for the parts I rely on. Knowing why a behaviour exists makes me less likely to misuse it.
6. **Get feedback.** Ask a teammate who knows it, or open a draft PR early and ask "what would you do differently?".
7. **Write it down and teach it.** A one page note or a 15 minute team demo. If I cannot explain it simply, I have not learned it.

### Choosing what to learn
| Question | Why it matters |
|---|---|
| Does it solve a problem we really have? | Avoids resume driven development |
| Is it stable and maintained? | Check release cadence, open issues, bus factor |
| Can the team hire for and support it? | Adoption is a team cost, not a personal one |
| Is it a fundamental or a fashion? | HTTP, the browser, JS and accessibility last; wrappers around them change |

### Staying current without burning out
One newsletter and one or two trusted people to follow, 30 minutes a week, a side note file of "things to try". I go deep only when a real need appears.

## Worked example (STAR)
- **Situation**: Our dashboard managed server data with hand written `useEffect` and `useState` fetching in about 40 places, with bugs like stale lists after edits and duplicate requests. The team was considering TanStack Query, which none of us had used in production.
- **Task**: I volunteered to evaluate it in one week, and decide with the team whether to adopt it.
- **Action**: I spent the first morning on the docs and the core concepts. Then I rebuilt one real screen, the orders table with filters, edits and pagination, behind a feature flag. I tested a failing API, offline mode and fast tab switching. I read the section on query keys and cache invalidation in the docs carefully because that was where my first version was wrong (I forgot to include the filters in the key and saw stale data). I wrote a one page comparison and gave a 20 minute demo, including the pitfalls.
- **Result**: The team adopted it for new screens and migrated the worst five old ones over a month. We deleted roughly 600 lines of fetching code, duplicate requests disappeared, and two teammates used my note when they started. I now handle questions about it in code review.

## What to say in the interview
"I start with why: what problem does this solve for the team? Then I read the official docs for the core mental model, and build a small real slice of our own product with it, not a tutorial clone. I break it on purpose, error states, slow network, unmounting, because that is where understanding shows. Then I get a teammate to review it and I write a short note or give a demo. For example, I learned TanStack Query that way in a week, migrated our worst screens, and removed about 600 lines of hand written fetching. I stay current with a small weekly routine, and I go deep only when there is a real need."

## What interviewers look for
- A method that survives new technologies, not a favourite resource.
- Evidence you actually applied it to production work.
- Humility: you name what you got wrong first and how you fixed it.
- Sharing knowledge with the team.
- Judgement about when not to adopt something.

## Common mistakes
- "I watch tutorials" with nothing built or shipped.
- Claiming you learn everything quickly and never struggle.
- Naming only technologies that are trending, with no reason.
- Learning in isolation and never asking anyone.
- Saying you read every new framework release (sounds unfocused).

## Common follow-up questions
- What is the last thing you learned and how did you use it? (Have a fresh, recent example, not one from three years ago.)
- How do you decide whether to adopt a new library in a team project? (Problem fit, maintenance health, migration cost, team skills, escape hatch.)
- What is something you are learning now? (Pick something relevant to this job.)
- Tell me about a time you learned something and it turned out to be the wrong choice. (Honest answer: what signal you missed and what you do now.)
