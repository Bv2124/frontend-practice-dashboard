import { useState } from "react";
import "./styles.css";

const LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6], // diagonals
];

// TODO: return { player: "X" | "O", line: [a, b, c] } when a line has three equal non-null cells,
// otherwise null. Hint: loop over LINES and compare squares[a], squares[b], squares[c].
function calculateWinner(squares) {
  return null;
}

export default function App() {
  // history = list of boards (each board has 9 cells). step = which board we are looking at.
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [step, setStep] = useState(0);

  // TODO: derive these instead of storing them in state:
  const squares = history[step];
  const xIsNext = true; // hint: step % 2 === 0
  const result = null; // hint: calculateWinner(squares)
  const isDraw = false; // hint: no result and every cell is filled

  // TODO: ignore the click if there is a winner or the cell is taken.
  // Otherwise copy the board, set the cell to "X" or "O", cut the history at step + 1,
  // append the new board and move `step` to the new last index.
  function handleClick(index) {}

  // TODO: reset history and step.
  function restart() {}

  let status = `Next player: ${xIsNext ? "X" : "O"}`;
  // TODO: status for winner ("Winner: X") and draw ("Draw")

  return (
    <main className="card">
      <h1>Tic-tac-toe</h1>
      <p role="status" className="status">{status}</p>

      <div className="board">
        {squares.map((value, index) => (
          // TODO: add an aria-label like "Row 1, column 2, empty" and highlight winning cells
          <button key={index} type="button" className="cell" onClick={() => handleClick(index)}>
            {value}
          </button>
        ))}
      </div>

      <h2>History</h2>
      <ol className="plain">
        {/* TODO: one button per history entry: "Go to game start" / "Go to move #N" -> setStep(n),
            aria-current="step" on the current one */}
      </ol>

      <button type="button" onClick={restart}>Restart</button>
    </main>
  );
}
