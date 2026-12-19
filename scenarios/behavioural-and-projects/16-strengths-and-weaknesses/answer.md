# Strengths and weaknesses

**Strengths: relevant, specific and proven. Weakness: real, minor for this role, and already being managed.** The formula for both is the same: claim, evidence, effect.

## Analogy
It is a **product spec sheet and a known issues list**. Good engineering teams publish both. A product claiming zero known issues is not trusted, and a product with an issues list and fix dates is.

## Key points

### Strengths: pick from what the job needs
Read the job description and choose two overlaps.

| Strength | Proof you can give |
|---|---|
| Owning a feature end to end | "I took the invoice export from API contract to production alone, in three weeks." |
| Debugging methodically | "I narrowed a memory leak to an effect without cleanup using heap snapshots." |
| Clear communication | "My design notes are reused as onboarding docs." |
| Quality mindset (tests, accessibility) | "I raised test coverage on checkout from 30% to 75% and the bug count dropped." |
| Learning fast | "I learned TypeScript on the job and led the migration of two modules." |

Say the strength, give the evidence, and mention the effect on the team or user. Skip empty adjectives ("hard worker", "team player") unless a story proves them.

### Weakness: the rules
1. **Real.** Interviewers have heard "I am a perfectionist" thousands of times. It reads as dodging.
2. **Not a core requirement of the job.** Do not say "I struggle with JavaScript" in a frontend interview, or "I cannot work in a team".
3. **Managed.** Show the system you built. This is the part that scores.
4. **Improving.** Offer a small proof it is working.

### Good weakness examples for a frontend developer
| Weakness | What you do about it |
|---|---|
| I take on too much myself and am slow to ask for help | I now set a 30 minute rule: if I am stuck, I write the question and ask. |
| Public speaking and demos make me nervous | I volunteered for the monthly demo, I rehearse with a timer, and have given four so far. |
| I sometimes polish UI details too long | I timebox polish and agree "done" criteria in the ticket before I start. |
| I had little backend experience | I own the API of one small service now and write the contracts with the backend team. |
| Estimation | I break tasks to under one day, track estimate vs actual, and my error went from about 50% to about 20%. |

### Weaknesses to avoid
| Avoid | Why |
|---|---|
| "I work too hard" / "perfectionist" | Fake and rehearsed |
| "I get angry at colleagues" | Red flag with no fix |
| "I do not like feedback" | Fatal |
| Something the job requires | Disqualifies you |
| "I have none" | Zero self awareness |

## Worked example (STAR)
**Strength**
- **Situation**: Our checkout page loaded slowly on mobile and conversions were dropping.
- **Task**: Find and fix the cause without a rewrite.
- **Action**: I profiled with Lighthouse and the performance panel, found a 600 KB bundle of a date library and unoptimised hero images, and lazy loaded the library and served responsive images.
- **Result**: Largest Contentful Paint went from about 4.1 s to 2.3 s and the team added a performance budget to CI. That is a strength of mine: measure first, fix the biggest thing, and make it stick.

**Weakness**
- **Situation**: In my first two years I would stay stuck on a problem for hours before asking anyone, because I did not want to interrupt.
- **Task**: Stop wasting time without becoming a drain on seniors.
- **Action**: I made a rule. After 30 minutes I write a short note with what I expect, what I see, and what I tried, and ask in the team channel. Writing the note often solves it by itself.
- **Result**: Blocked time dropped and my teammates say my questions are easy to answer. I am still working on asking earlier, and I now review my own habit each sprint retro.

## What to say in the interview
"One of my strengths is being methodical about performance. I measure first and fix the biggest cost, for example on our checkout I cut LCP from about 4 seconds to 2.3 by lazy loading a heavy library and fixing images, and I added a budget to CI so it did not regress. Another is clear writing, my design notes are used for onboarding. A weakness I work on is asking for help early. I used to stay stuck for hours, so I now follow a 30 minute rule, I write down what I expect, what I see and what I tried, and ask. It is much better, though I still have to remind myself in a crunch."

## What interviewers look for
- Strengths that match the role, with evidence.
- A genuine weakness and honesty about it.
- Coachability: a plan and some progress.
- No defensiveness and no false modesty.

## Common mistakes
- Listing five strengths with no stories.
- Strengths that do not fit the role (for example "I am great at Excel" for a React role).
- The disguised strength weakness.
- A weakness with no action.
- Weakness that disqualifies you.

## Common follow-up questions
- What would your last manager say is your area to improve? (Match what is on your review and be consistent.)
- Which of your strengths can become a weakness? (Speed can become cutting corners; I counter it with tests and review.)
- What are you working on right now? (A concrete current learning goal.)
- What is the feedback you most disagreed with at first? (Shows growth, see the handling feedback scenario.)
