# Multi-step form wizard

Build a **3-step onboarding wizard**: Account, Plan, Confirm.

## Steps
| Step | Content | Rule to continue |
|---|---|---|
| 1. Account | Name (text), Email (text) | Name not empty, email looks like `a@b.c` |
| 2. Plan | Radio buttons: Free ($0), Pro ($9), Team ($29) | One plan must be chosen |
| 3. Confirm | Read-only summary of everything entered | **Submit** button |

## Requirements
1. A step indicator shows all three step names and highlights the current one (use `aria-current="step"`).
2. **Next** moves forward only if the current step is valid; otherwise it shows the errors for that step.
3. **Back** is hidden on step 1. Going back must **keep** everything the user already typed.
4. Errors for a step are hidden until **Next** was pressed on that step, and hidden again when the step changes.
5. **Submit** on step 3 shows `All set, <name>! You joined the <plan> plan.` and a **Restart** button that returns to an empty step 1.

## Acceptance checklist
- [ ] Step 1 is shown first with `Back` not visible.
- [ ] Clicking **Next** with empty fields shows two errors and stays on step 1.
- [ ] Filling name and a valid email then **Next** goes to step 2 (indicator updates).
- [ ] Clicking **Next** on step 2 without a plan shows `Choose a plan`.
- [ ] After choosing a plan, **Next** shows the summary with name, email and plan with its price.
- [ ] **Back** twice returns to step 1 and name and email are still filled in.
- [ ] **Submit** shows the success message; **Restart** clears everything.
