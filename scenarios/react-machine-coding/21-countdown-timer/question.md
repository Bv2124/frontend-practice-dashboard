# Countdown timer

Build a countdown timer with **Start**, **Pause / Resume** and **Reset**.

## Requirements
1. Two number inputs, **Minutes** (0 to 99) and **Seconds** (0 to 59), set the duration. They are editable only while the timer is idle. Out of range values are clamped.
2. The display shows `MM:SS` (idle: the configured duration).
3. **Start** is disabled when the duration is `00:00`. Starting begins the countdown, one second at a time.
4. While running the button row shows **Pause**; when paused it shows **Resume** which continues from the remaining time.
5. When the countdown reaches zero it stops by itself and shows `Time's up!` (announced to screen readers).
6. **Reset** returns to idle with the configured duration (works from any state).
7. A progress bar (`<progress>`) shows how much time is left.
8. The interval must be cleaned up (Pause, finish, Reset, unmount).

## Examples
| Minutes / Seconds | Display after Start (about 3 s later) |
|---|---|
| 0 / 10 | `00:07` |
| 1 / 30 | `01:27` |
| 0 / 0 | Start disabled |

## Acceptance checklist
- [ ] Set 0 min 5 s. Display `00:05`, **Start** enabled.
- [ ] After **Start** the display counts down `00:04`, `00:03`, ...
- [ ] **Pause** freezes the number; **Resume** continues from it.
- [ ] At zero the message `Time's up!` appears and the counting stops (no negative numbers).
- [ ] **Reset** shows `00:05` again. Inputs are enabled again.
- [ ] Typing `75` in Seconds is clamped to `59`.
- [ ] With `0` and `0`, **Start** is disabled.
