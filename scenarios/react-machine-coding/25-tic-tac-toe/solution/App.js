/**
 * WHAT:  Tic-tac-toe for two players with winner highlight, draw detection and move history.
 * WHY:   A small game that tests state modelling: minimal state, derived values,
 *        immutable updates and a pure helper function.
 * HOW:
 *   1. State = `history` (list of boards) and `step` (which board is shown).
 *   2. Derived each render: squares, whose turn, winner (+ line), draw.
 *   3. A move copies the board and appends it to history cut at `step + 1`.
 *   4. Clicking a history entry just changes `step` (time travel).
 * EDGE CASES: clicking a taken cell, clicking after a win, draw, playing after time travel.
 * COMPLEXITY: winner check checks 8 fixed lines, so O(1) per move.
 */
import { useState } from "react";
import "./styles.css";

const LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6], // diagonals
];

// STEP 1: a pure function. Same board in, same answer out. Easy to unit test.
function calculateWinner(squares) {
  for (const [a, b, c] of LINES) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { player: squares[a], line: [a, b, c] };
    }
  }
  return null;
}

export default function App() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [step, setStep] = useState(0);

  // STEP 2: derive, do not store. INTERVIEW TIP: "turn, winner and draw follow from
  // the board and the step, so storing them would only create bugs."
  const squares = history[step];
  const xIsNext = step % 2 === 0;
  const result = calculateWinner(squares);
  const isDraw = !result && squares.every(Boolean);

  // STEP 3: make a move.
  function handleClick(index) {
    if (result || squares[index]) return; // game over, or the cell is taken
    // COMMON MISTAKE: squares[index] = "X" mutates the board that lives in history.
    const next = squares.slice();
    next[index] = xIsNext ? "X" : "O";
    // Cut the future first: after going back, a new move replaces the old timeline.
    const nextHistory = [...history.slice(0, step + 1), next];
    setHistory(nextHistory);
    setStep(nextHistory.length - 1);
  }

  function restart() {
    setHistory([Array(9).fill(null)]);
    setStep(0);
  }

  let status = `Next player: ${xIsNext ? "X" : "O"}`;
  if (result) status = `Winner: ${result.player}`;
  else if (isDraw) status = "Draw";

  return (
    <main className="card">
      <h1>Tic-tac-toe</h1>
      {/* role="status" announces the new text politely to screen readers. */}
      <p role="status" className="status">{status}</p>

      <div className="board">
        {squares.map((value, index) => {
          const row = Math.floor(index / 3) + 1;
          const col = (index % 3) + 1;
          const winning = result?.line.includes(index);
          return (
            // The 9 cells never reorder, so the index is a fine key here.
            <button
              key={index}
              type="button"
              className={winning ? "cell win" : "cell"}
              aria-label={`Row ${row}, column ${col}, ${value ?? "empty"}`}
              onClick={() => handleClick(index)}
            >
              {value}
            </button>
          );
        })}
      </div>

      <h2>History</h2>
      <ol className="plain history">
        {/* STEP 4: time travel is only setStep. The move number is a stable key. */}
        {history.map((_, move) => (
          <li key={move}>
            <button
              type="button"
              aria-current={move === step ? "step" : undefined}
              className={move === step ? "current" : undefined}
              onClick={() => setStep(move)}
            >
              {move === 0 ? "Go to game start" : `Go to move #${move}`}
            </button>
          </li>
        ))}
      </ol>

      <button type="button" onClick={restart}>Restart</button>
    </main>
  );
}
