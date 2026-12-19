import { useState } from "react";
import { questions } from "./questions";
import "./styles.css";

export default function App() {
  // `current` is the index of the question on screen.
  const [current, setCurrent] = useState(0);
  // TODO: add `answers` state: an array with one slot per question, filled with null.
  //       Hint: useState(() => questions.map(() => null))
  const answers = questions.map(() => null);

  const question = questions[current];

  // TODO: derive `score` from answers (count answers that equal question.correct). No state!
  // TODO: derive `finished` (current === questions.length) and show the result screen instead.

  // TODO: store the chosen option index for the current question (immutably, with map).
  function choose(optionIndex) {}

  // TODO: next / back / restart. Hint: restart resets BOTH current and answers.
  function next() {}
  function back() {}

  return (
    <main className="card">
      <h1>React quiz</h1>
      <p className="meta">
        Question {current + 1} of {questions.length}
      </p>
      {/* TODO: progress bar with role="progressbar", aria-valuenow, width in % */}
      <div className="bar"><div style={{ width: "0%" }} /></div>

      <fieldset>
        <legend>{question.text}</legend>
        {question.options.map((option, i) => (
          <label key={option} className="opt">
            {/* TODO: make this radio controlled: checked={answers[current] === i} */}
            <input type="radio" name="answer" onChange={() => choose(i)} />
            {option}
          </label>
        ))}
      </fieldset>

      <div className="row">
        {/* TODO: Back disabled on first question */}
        <button onClick={back}>Back</button>
        {/* TODO: disabled until answered; label "Finish" on the last question */}
        <button onClick={next}>Next</button>
      </div>
    </main>
  );
}
