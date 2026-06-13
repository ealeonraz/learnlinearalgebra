// /app/calculators/components/calcs/RrefCalc.tsx
"use client";

import { useState } from "react";
import MatrixInput from "../MatrixInput";
import { Callout, MatrixView } from "../display";
import { makeGrid, gridToMatrix, type Grid } from "../../lib/parse";
import { rref, type RrefResult } from "../../lib/linalg";

export default function RrefCalc() {
  const [a, setA] = useState<Grid>(makeGrid(3, 4));
  const [res, setRes] = useState<RrefResult | null>(null);
  const [showSteps, setShowSteps] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function compute() {
    try {
      setRes(rref(gridToMatrix(a)));
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
      setRes(null);
    }
  }

  return (
    <div className="calc">
      <MatrixInput label="Matrix (any size — use the last column for an augmented system)" value={a} onChange={setA} />

      <div className="calc-go-row">
        <button type="button" className="btn btn--primary calc-go" onClick={compute}>
          Row reduce
        </button>
        <label className="calc-check">
          <input
            type="checkbox"
            checked={showSteps}
            onChange={(e) => setShowSteps(e.target.checked)}
          />{" "}
          Show steps
        </label>
      </div>

      {error && <Callout kind="error">{error}</Callout>}
      {res && (
        <Callout kind="success">
          <MatrixView matrix={res.rref} label="Reduced row echelon form" />
          <p className="muted calc-hint">
            Rank = {res.rank}. Pivot columns: {res.pivots.length ? res.pivots.map((c) => c + 1).join(", ") : "none"}.
          </p>

          {showSteps && res.steps.length > 0 && (
            <div className="calc-steps">
              <h3>Steps</h3>
              <ol className="calc-steps__list">
                {res.steps.map((s, i) => (
                  <li key={i}>
                    <span className="calc-steps__desc">{s.description}</span>
                    <MatrixView matrix={s.matrix} />
                  </li>
                ))}
              </ol>
            </div>
          )}
        </Callout>
      )}
    </div>
  );
}
