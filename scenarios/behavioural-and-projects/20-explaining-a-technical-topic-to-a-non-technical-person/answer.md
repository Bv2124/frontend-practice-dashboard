# Explaining a technical topic to a non-technical person

**Explaining well means starting from what the listener cares about, using one familiar analogy, and checking that they can say it back.** It is a core senior skill: most project risk is miscommunication, not code.

## Analogy
You are a **tour guide, not a map**. A map has every detail and is accurate, but a tourist needs to know where to go next and why it is worth it.

## Key points

### A four step method
1. **Outcome first.** "This will make the page open faster for customers" before "we use a CDN".
2. **One analogy** from their world (kitchen, post office, library, shop). Then say where the analogy stops being true.
3. **Only what they need to decide.** Cut every detail that does not change their decision.
4. **Check by asking them to repeat it.** "How would you explain it to your team?" rather than "Does that make sense?" (everyone says yes).

### Say it, then show it
A simple diagram on a whiteboard or a before and after screenshot beats three paragraphs.

### Words to avoid, and replacements
| Instead of | Say |
|---|---|
| Latency | How long the user waits |
| Refactor | Tidy the inside without changing what users see |
| Technical debt | Shortcuts we took earlier that now slow every new feature down |
| Deploy | Release to customers |
| Regression | Something that used to work and broke |
| Edge case | An unusual situation that still has to work |

### Ready made explanations (30 seconds each)
| Topic | Explanation |
|---|---|
| **API** | A waiter in a restaurant. You (the app) tell the waiter what you want, the kitchen (the server) prepares it, and the waiter brings it back. You never go into the kitchen. |
| **Cache** | Keeping the things you use every day on your desk instead of walking to the filing room each time. Faster, but the desk copy may be a bit out of date. |
| **CDN** | Putting copies of the same book in libraries in many cities so people borrow from the nearest one. |
| **Server side rendering** | The kitchen plates the meal before it arrives, instead of giving you ingredients to cook at the table. The page appears fast, and search engines see it. |
| **Git** | A document history with names and notes, so we can go back and combine two people's edits without overwriting each other. |
| **Technical debt** | Borrowing time by taking a shortcut. It is fine when planned, but the interest is that every future change is slower until we pay it back. |
| **Responsive design** | One recipe that adapts to a small pan or a large pan without changing the taste. |

### Explaining bad news or pushing back
- Lead with the impact and the options, not the blame or the jargon.
- "We can ship the full version in 6 weeks, or a simpler version in 2 weeks and add the rest after. Which matters more for launch?"
- Never just say "no". Say what it would cost and what the alternative is.

## Worked example (STAR)
- **Situation**: Our product manager wanted a "quick" change so the pricing page always showed live prices from three systems. She did not understand why my estimate was three weeks.
- **Task**: Help her decide without a lecture on architecture, and keep her trust.
- **Action**: I started with her goal: customers should never see a wrong price. Then I used a shop analogy: today each price tag is printed overnight from the warehouse list. Live prices means a person checking three different warehouses for every customer, which is slow and breaks if one warehouse is closed. I drew a three box diagram, and offered two options: show prices updated every 15 minutes (3 days, very safe) or fully live (3 weeks, with a risk of slow pages). I asked her to tell me which she would pick and why.
- **Result**: She chose the 15 minute option and told the sales team the reason herself. We shipped in 4 days, and she started inviting me to early planning because she knew I would explain trade offs clearly.

## What to say in the interview
"I start from what the person cares about, usually the outcome or the risk, and then use one analogy from their world. For caching, I would say it is like keeping the things you use daily on your desk instead of going to the filing room each time: it is much faster, but the copy on your desk might be a little out of date. I leave out detail that does not change their decision, and I check by asking them to explain it back. I once did this with a product manager over a pricing page. I explained live prices as a person checking three warehouses for every customer, gave two options with time and risk, and she chose the safe one and explained it to sales herself."

## What interviewers look for
- Clarity and brevity without being condescending.
- Audience awareness: you adapt to what they care about.
- Honest analogies, with the limits stated.
- Checking for understanding.
- Business thinking: options, risk, impact.

## Common mistakes
- Using jargon and acronyms.
- Talking down ("it is simple, just...").
- Starting from how it works instead of why it matters.
- Overloading: five analogies and twelve facts.
- An analogy that is wrong or misleading (and not saying so).
- "Does that make sense?" instead of a real check.
- Only blaming the technology when giving a delay ("legacy code").

## Common follow-up questions
- Explain what an API is to a new product manager in 30 seconds. (Waiter analogy.)
- How do you explain a delay caused by technical debt? (Outcome and options, not blame.)
- How do you push back on a request? (Name the goal, show the cost, offer alternatives.)
- How do you know they understood? (Ask them to explain it back or to make the decision.)
