# Working with remote or overseas clients

**Remote client work succeeds on three habits: a small daily overlap, written everything, and no surprises.** You replace the hallway chat with clarity, rhythm and visible progress.

## Analogy
It is like **long distance mail with a good postal routine**. If every letter is clear, dated, and answers the last letter, the recipient trusts you. If the letters are vague or late, the other side starts to imagine the worst.

## Key points

### Practices that make it work
| Area | What I do |
|---|---|
| Overlap | Agree a fixed 1 to 2 hour overlap window. Use it for decisions, demos and blockers. Everything else is async. |
| Written updates | A short end of day note: done, next, blocked. The client wakes up to progress, not a question. |
| Definition of done | Each ticket has acceptance criteria and a screenshot or short video of the result. |
| Confirm understanding | After a call, send a written summary: "My understanding is... please correct me." Catches misunderstandings in hours, not weeks. |
| Make decisions visible | Decisions go in the ticket or a shared doc, not in chat or memory. |
| Questions | Batch questions with options and a recommendation: "A or B? I suggest A because...". The client can answer in one line. |
| Preview environments | A deployed preview link per pull request so the client can see and comment without setup. |
| Escalation | If blocked for more than half a day, say so and propose a fallback, never go silent. |
| Weekly demo | 15 minutes, working software, not slides. |
| Courtesy | Respect their holidays and working hours, avoid idioms and slang in writing, keep sentences short and clear. |

### Working across time zones
- Hand off like a relay: leave the next person a clear status and the next step.
- Work blocked on an answer? Make the safest assumption, document it, build behind a flag, and continue.
- Use `UTC` or both time zones in meeting invites to avoid mistakes.
- Rotate inconvenient meeting times fairly if the team is yours.

### Handling cultural and language differences
Direct feedback is polite in some cultures and rude in others. Some clients say "yes" meaning "I heard you". So I confirm with specifics ("Can I confirm the export includes archived orders?") and check for hidden disagreement by asking an open question ("What would worry you most about this approach?").

### Managing changing scope
Do not say no immediately. Write the change down, estimate the impact (time, risk, what moves), and let the client choose: swap, extend, or defer. This keeps trust and protects the deadline.

## Worked example (STAR)
- **Situation**: I joined a team building a booking portal for a client in a time zone 9 hours behind us. We overlapped only about an hour a day and the client product owner was non-technical.
- **Task**: Deliver the first release in 8 weeks without constant calls, and rebuild trust, because an earlier vendor had missed deadlines.
- **Action**: I proposed a rhythm. A 1 hour overlap every day, a written end of day update, a preview link on every pull request, and a Friday 15 minute demo. After each call I sent a summary of decisions. When the client asked for a late change to the payment step, I wrote down two options with estimates (extend by 3 days, or ship the simple version first), and they chose the second. When I was blocked on the API fields at the client's night time, I built against the documented contract behind a flag so I was not idle.
- **Result**: We shipped on time. The client said it was the first project where they "never had to chase". We reused the daily note and the confirmation summary in two other projects, and the written decisions saved us when a requirement was disputed in week 6.

## What to say in the interview
"I treat remote client work as a communication problem first. We agree a small daily overlap for decisions and demos and work async the rest of the time. I send a short written update every day, I confirm every call in writing, I give previews on every pull request, and I bring options with a recommendation instead of open questions. For example, with a client nine hours away I set a daily one hour overlap, a Friday demo and a written decision log. When they changed a requirement late I offered two costed options and they picked one. We shipped on time and they said they never had to chase us."

## What interviewers look for
- Proactive communication and no surprises.
- Written discipline and clear expectations.
- Comfort with ambiguity and with pushing back politely.
- Respect for cultural and language differences.
- Reliability when nobody is watching.

## Common mistakes
- Waiting silently when blocked.
- Assuming "yes" means agreement.
- Long meetings with no written outcome.
- Using idioms, sarcasm or fast speech with non-native speakers.
- Taking on scope changes without telling the client what it costs.
- Making the client adapt to your schedule every time.

## Common follow-up questions
- How do you handle late requirement changes? (Document, estimate, offer options, let the client decide.)
- How do you work with a 10 hour time difference? (Overlap window, relay handoff, async by default.)
- What do you do when you are blocked and no one is online? (Safest assumption, flag, document, continue on something else.)
- How do you give bad news to a client? (Early, with facts, a cause, and a recovery plan.)
