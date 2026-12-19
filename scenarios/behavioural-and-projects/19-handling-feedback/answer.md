# Handling feedback

**I treat feedback as free information: I listen without defending, clarify until it is specific, change something concrete and follow up.** Defensiveness is the thing that costs people their growth.

## Analogy
Feedback is a **mirror you cannot see yourself in**. Nobody enjoys seeing a smudge on their face, but you would rather learn it before the meeting than after.

## Key points

### My process: LCAF
| Step | What it looks like |
|---|---|
| **Listen** | Do not interrupt, do not explain yet. Take notes. Say thanks. |
| **Clarify** | "Can you give me an example?" "What would good look like?" Turn a vague comment into a specific one. |
| **Act** | Choose one or two concrete changes. Tell the person what you will do. |
| **Follow up** | After a few weeks, ask "Have you seen a change?" Closing the loop builds trust. |

### Handling emotion
It is natural to feel stung. I give myself time: "Thanks, let me think about it and come back tomorrow" is a perfectly professional answer. Disagreeing later with facts is fine. Disagreeing in the moment with feelings is not.

### If you disagree
Separate the facts from the interpretation. Often the facts are right and my intent was different. "I see how it came across that way" costs nothing. If I really disagree, I ask what evidence they saw, share mine, and accept that perception is also information.

### Actively seek it
Ask after a big delivery: "What is one thing I could have done better?" Specific questions get specific answers, "Is my code review feedback useful?" is better than "Any feedback?".

### Pull request feedback
Comments are about the code, not about me. I reply to every comment, push the fix or give a reason, and say thanks. If a thread gets long, I move to a short call and write the outcome in the thread.

## Worked example (STAR)
- **Situation**: About a year ago my tech lead told me in a one to one that my pull requests were hard to review. They were large, with a one line description, and reviewers were waiting days for them.
- **Task**: I was slowing the whole team and my reviewers were losing patience, even though I thought the work itself was good.
- **Action**: My first reaction was to defend: the features needed a lot of code. I said thanks and took a day to think. Then I asked for two example PRs and what would have helped. The answer was: smaller steps, a description with context and screenshots, and a self review first. I started splitting work into steps under 300 lines (refactor first, then the feature), writing a description template, and commenting on my own diff for tricky parts. I told my lead what I was changing and asked for a check in a month.
- **Result**: The median time from opening to merge dropped from about three days to one. My lead said so in the next review and asked me to share the PR template with the team. I also became a more careful reviewer of other people's PRs.

## What to say in the interview
"I try to hear it without defending, then ask for a specific example so I know exactly what to change. For instance, my lead told me my pull requests were too big and hard to review. My first instinct was to defend them, so I said thanks and took a day. Then I asked for examples and changed three things: smaller PRs, a proper description with screenshots, and a self review before asking others. I asked for a check in a month. The time to merge dropped from around three days to one, and the template I made is now used by the team."

## What interviewers look for
- Openness and low defensiveness.
- Specific change, not just "I reflected".
- Follow up and evidence it worked.
- Maturity when you disagree: respectful, fact based.
- Willingness to ask for feedback proactively.

## Red flags
- "I have never received negative feedback".
- A "feedback" that is really a compliment disguised ("I work too hard").
- Blaming the giver ("they did not understand").
- No change in behaviour.
- Describing the giver as unfair or incompetent.

## Common mistakes
- Explaining and justifying immediately.
- Accepting feedback but changing nothing.
- Choosing a trivial example.
- Being vague about what changed.
- Taking the story personally and sounding hurt in the interview.

## Common follow-up questions
- Tell me about feedback you disagreed with. (Show you listened, checked facts, and either changed or respectfully held your view.)
- How do you give critical feedback to a peer? (Private, specific, observable behaviour and impact, a suggestion, and a question: "How do you see it?")
- Do you ask for feedback or wait? (Ask: after releases, in one to ones, and in reviews, with specific questions.)
- How do you handle feedback that is unfair or from someone who is not your manager? (Look for the true part, thank them, and ask your lead if unsure.)
