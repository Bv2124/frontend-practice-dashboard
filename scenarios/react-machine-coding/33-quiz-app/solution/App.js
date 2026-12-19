/**
 * WHAT:  A multiple-choice quiz: one question at a time, Back / Next, score and review.
 * WHY:   Tests minimal state design. Interviewers look for DERIVED values
 *        (score, finished, progress) instead of extra useState calls.
 * HOW:
 *   1. State: `current` (index) and `answers` (one slot per question, null = none).
 *   2. Radios are controlled by answers[current], so Back restores a choice.
 *   3. score and finished are computed while rendering.
 *   4. Restart resets both pieces of state.
 * EDGE CASES: answer index 0 is valid (do not test it as falsy), Back keeps answers.
 */
import { useState } from "react";
import { questions } from "./questions";
import "./styles.css";

export default function App() {
  // STEP 1: the whole quiz state. Analogy: an answer sheet. It records ticks only.
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState(() => questions.map(() => null));

  // STEP 2: derived values. COMMON MISTAKE: keeping `score` in state. It breaks
  // as soon as the user goes Back and changes an answer.
  const finished = current === questions.length;
  const score = answers.filter((a, i) => a === questions[i].correct).length;

  // STEP 3: immutable updates.
  function choose(optionIndex) {
    // map() builds a NEW array. COMMON MISTAKE: answers[current] = optionIndex (mutation).
    setAnswers((list) => list.map((a, i) => (i === current ? optionIndex : a)));
  }
  const next = () => setCurrent((c) => c + 1);
  const back = () => setCurrent((c) => c - 1);
  function restart() {
    setCurrent(0);
    setAnswers(questions.map(() => null)); // reset BOTH, or old answers leak into the next run
  }

  // STEP 4: result screen.
  if (finished) {
    return (
      <main className="card">
        <h1>Results</h1>
        <p className="score">
          You scored {score} / {questions.length}
        </p>
        <ol className="review">
          {questions.map((q, i) => {
            const right = answers[i] === q.correct;
            return (
              <li key={q.text}>
                <strong>{q.text}</strong>
                <br />
                <span className={right ? "right" : "wrong"}>
                  Your answer: {q.options[answers[i]]} {right ? "(correct)" : "(wrong)"}
                </span>
                {!right && (
                  <>
                    <br />
                    <span>Correct answer: {q.options[q.correct]}</span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
        <button onClick={restart}>Restart</button>
      </main>
    );
  }

  const question = questions[current];
  // INTERVIEW TIP: use `!== null`. Option 0 is a real answer, and `if (answer)` would hide it.
  const answered = answers[current] !== null;
  const isLast = current === questions.length - 1;
  const percent = Math.round((current / questions.length) * 100);

  return (
    <main className="card">
      <h1>React quiz</h1>
      <p className="meta">
        Question {current + 1} of {questions.length}
      </p>
      <div
        className="bar"
        role="progressbar"
        aria-label="Quiz progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
      >
        <div style={{ width: `${percent}%` }} />
      </div>

      {/* fieldset + legend: screen readers read the question with each option */}
      <fieldset>
        <legend>{question.text}</legend>
        {question.options.map((option, i) => (
          <label key={option} className="opt">
            <input
              type="radio"
              name="answer"
              checked={answers[current] === i}
              onChange={() => choose(i)}
            />
            {option}
          </label>
        ))}
      </fieldset>

      <div className="row">
        <button onClick={back} disabled={current === 0}>
          Back
        </button>
        <button onClick={next} disabled={!answered}>
          {isLast ? "Finish" : "Next"}
        </button>
      </div>
    </main>
  );
}
