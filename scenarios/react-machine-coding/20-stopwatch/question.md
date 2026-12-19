# Stopwatch

Build a stopwatch with **Start / Stop**, **Lap** and **Reset**.

## Requirements
1. The display shows `MM:SS.cc` (minutes, seconds, hundredths), starting at `00:00.00`.
2. **Start** begins counting; the same button becomes **Stop**. Stopping keeps the time; starting again **continues** from there.
3. **Lap** (enabled only while running) records the current time. Laps are listed newest first as `Lap N`, the **split** (time since the previous lap) and the **total** time.
4. **Reset** stops the watch, sets the display to `00:00.00` and clears all laps. It is disabled when there is nothing to reset.
5. The time must stay accurate: do not rely on counting interval ticks.
6. No timers may keep running after the component unmounts or after Stop.

## Format examples
| Milliseconds | Display |
|---|---|
| 0 | `00:00.00` |
| 1234 | `00:01.23` |
| 61050 | `01:01.05` |

## Acceptance checklist
- [ ] Initial display `00:00.00`, Lap and Reset are disabled.
- [ ] Start: digits advance smoothly and the button says **Stop**.
- [ ] Stop freezes the display; Start continues from the frozen value (it does not jump back to zero).
- [ ] Lap adds `Lap 1` at the top of the list; a second lap adds `Lap 2` above it, with correct split times.
- [ ] Lap is disabled while stopped.
- [ ] Reset returns to `00:00.00` and empties the lap list.
- [ ] The stopwatch display has `role="timer"` (or an equivalent accessible name).
