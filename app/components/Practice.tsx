// /app/components/Practice.tsx
"use client";

import { useEffect, useState } from "react";
import Latex from "react-latex-next";
import { grade, type Graded } from "@/app/lib/lessons/check";
import type { Answer, Problem } from "@/app/lib/lessons/types";

/** Problems as sent to the browser: no verify() (functions can't cross to the client). */
export type ClientProblem = Omit<Problem, "verify">;

type Input = string | string[] | string[][] | number | null;

function emptyInput(a: Answer): Input {
  switch (a.kind) {
    case "number":
      return "";
    case "vector":
      return a.value.map(() => "");
    case "matrix":
      return a.value.map((row) => row.map(() => ""));
    case "choice":
      return null;
  }
}

const storageKey = (section: string) => `lla:solved:${section}`;

export default function Practice({ section, problems }: { section: string; problems: ClientProblem[] }) {
  const [solved, setSolved] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey(section)) ?? "[]");
      if (Array.isArray(saved)) setSolved(saved.filter((id) => problems.some((p) => p.id === id)));
    } catch {
      /* ignore bad storage */
    }
  }, [section, problems]);

  const markSolved = (id: string) =>
    setSolved((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      try {
        localStorage.setItem(storageKey(section), JSON.stringify(next));
      } catch {
        /* storage may be blocked */
      }
      return next;
    });

  const reset = () => {
    setSolved([]);
    try {
      localStorage.removeItem(storageKey(section));
    } catch {
      /* ignore */
    }
  };

  const pct = problems.length ? (solved.length / problems.length) * 100 : 0;

  return (
    <div className="practice">
      <div className="practice__progress">
        <div
          className="practice__bar"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={problems.length}
          aria-valuenow={solved.length}
          aria-label="Problems solved"
        >
          <span style={{ width: `${pct}%` }} />
        </div>
        <span className="practice__count">
          {solved.length} of {problems.length} solved
        </span>
        {solved.length > 0 ? (
          <button type="button" className="linkbtn" onClick={reset}>
            Reset
          </button>
        ) : null}
      </div>

      <ol className="problems">
        {problems.map((p, i) => (
          <ProblemCard
            key={p.id}
            n={i + 1}
            problem={p}
            solvedBefore={solved.includes(p.id)}
            onSolved={() => markSolved(p.id)}
          />
        ))}
      </ol>
    </div>
  );
}

function ProblemCard({
  n,
  problem,
  solvedBefore,
  onSolved,
}: {
  n: number;
  problem: ClientProblem;
  solvedBefore: boolean;
  onSolved: () => void;
}) {
  const [input, setInput] = useState<Input>(() => emptyInput(problem.answer));
  const [result, setResult] = useState<Graded | null>(null);
  const [tries, setTries] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  const check = () => {
    const r = grade(problem.answer, input);
    setResult(r);
    if (r.status === "correct" || r.status === "wrong") setTries((t) => t + 1);
    if (r.status === "correct") onSolved();
  };

  // Any edit clears the old verdict so it never describes stale input.
  const update = (next: Input) => {
    setInput(next);
    if (result && result.status !== "correct") setResult(null);
  };

  const correct = result?.status === "correct";
  const state = correct ? "correct" : result?.status === "wrong" ? "wrong" : solvedBefore ? "done" : "open";
  const fid = `p-${problem.id}`;

  return (
    <li className="problem" data-state={state} id={fid}>
      <div className="problem__top">
        <span className="problem__n">{n}</span>
        <div className="problem__prompt">
          <Latex>{problem.prompt}</Latex>
        </div>
        {solvedBefore && !correct ? (
          <span className="problem__badge" title="You solved this before">
            Solved
          </span>
        ) : null}
      </div>

      <form
        className="problem__form"
        onSubmit={(e) => {
          e.preventDefault();
          check();
        }}
      >
        <AnswerInput answer={problem.answer} value={input} onChange={update} disabled={correct} id={fid} />

        <div className="problem__actions">
          {!correct ? (
            <button type="submit" className="btn btn--primary">
              Check
            </button>
          ) : null}
          {problem.hint && !correct ? (
            <button type="button" className="linkbtn" onClick={() => setShowHint((v) => !v)} aria-expanded={showHint}>
              {showHint ? "Hide hint" : "Hint"}
            </button>
          ) : null}
          {tries > 0 || correct ? (
            <button
              type="button"
              className="linkbtn"
              onClick={() => setShowSolution((v) => !v)}
              aria-expanded={showSolution}
            >
              {showSolution ? "Hide solution" : "Show solution"}
            </button>
          ) : null}
        </div>
      </form>

      <div aria-live="polite">
        {result ? <Feedback result={result} tries={tries} /> : null}
      </div>

      {showHint && problem.hint && !correct ? (
        <div className="problem__hint">
          <strong>Hint.</strong> <Latex>{problem.hint}</Latex>
        </div>
      ) : null}

      {showSolution ? (
        <div className="problem__solution">
          <p className="problem__solutionLabel">Solution</p>
          {problem.solution.split(/\n\n+/).map((para, i) => (
            <p key={i}>
              <Latex>{para}</Latex>
            </p>
          ))}
        </div>
      ) : null}
    </li>
  );
}

function Feedback({ result, tries }: { result: Graded; tries: number }) {
  if (result.status === "correct") return <p className="feedback feedback--right">Correct.</p>;
  if (result.status === "wrong")
    return (
      <p className="feedback feedback--wrong">
        Not quite. {result.message ? `${result.message} ` : ""}
        {tries >= 2 ? "Try the hint, or open the solution." : "Check your work and try again."}
      </p>
    );
  return <p className="feedback feedback--info">{result.message}</p>;
}

function AnswerInput({
  answer,
  value,
  onChange,
  disabled,
  id,
}: {
  answer: Answer;
  value: Input;
  onChange: (v: Input) => void;
  disabled: boolean;
  id: string;
}) {
  switch (answer.kind) {
    case "number":
      return (
        <label className="ans-number">
          <span className="sr-only">Your answer</span>
          <input
            className="ans-cell ans-cell--wide"
            value={value as string}
            onChange={(e) => onChange(e.target.value)}
            placeholder="e.g. 3/4"
            inputMode="text"
            autoComplete="off"
            spellCheck={false}
            disabled={disabled}
          />
        </label>
      );

    case "vector": {
      const v = value as string[];
      return (
        <div className="ans-bracket" role="group" aria-label={`Vector with ${v.length} entries`}>
          {v.map((cell, i) => (
            <input
              key={i}
              className="ans-cell"
              aria-label={`Entry ${i + 1}`}
              value={cell}
              onChange={(e) => onChange(v.map((c, k) => (k === i ? e.target.value : c)))}
              autoComplete="off"
              spellCheck={false}
              disabled={disabled}
            />
          ))}
          {answer.upToScale ? <span className="ans-note">Any nonzero multiple counts.</span> : null}
        </div>
      );
    }

    case "matrix": {
      const m = value as string[][];
      const cols = m[0]?.length ?? 0;
      return (
        <div
          className="ans-bracket ans-bracket--matrix"
          style={{ gridTemplateColumns: `repeat(${cols}, auto)` }}
          role="group"
          aria-label={`${m.length} by ${cols} matrix`}
        >
          {m.map((row, i) =>
            row.map((cell, j) => (
              <input
                key={`${i}-${j}`}
                className="ans-cell"
                aria-label={`Row ${i + 1}, column ${j + 1}`}
                value={cell}
                onChange={(e) =>
                  onChange(m.map((r, a) => r.map((c, b) => (a === i && b === j ? e.target.value : c))))
                }
                autoComplete="off"
                spellCheck={false}
                disabled={disabled}
              />
            )),
          )}
        </div>
      );
    }

    case "choice":
      return (
        <fieldset className="ans-choices" disabled={disabled}>
          <legend className="sr-only">Choose one</legend>
          {answer.options.map((opt, i) => (
            <label key={i} className="ans-choice" data-picked={value === i}>
              <input type="radio" name={`${id}-choice`} checked={value === i} onChange={() => onChange(i)} />
              <span>
                <Latex>{opt}</Latex>
              </span>
            </label>
          ))}
        </fieldset>
      );
  }
}
