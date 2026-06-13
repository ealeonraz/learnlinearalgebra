// /app/calculators/components/calcs/MatrixAddSubCalc.tsx
"use client";

import { useState } from "react";
import MatrixInput from "../MatrixInput";
import { Callout, MatrixView } from "../display";
import { makeGrid, gridToMatrix, type Grid } from "../../lib/parse";
import { add, subtract, type Matrix } from "../../lib/linalg";

export default function MatrixAddSubCalc() {
  const [a, setA] = useState<Grid>(makeGrid(2, 2));
  const [b, setB] = useState<Grid>(makeGrid(2, 2));
  const [op, setOp] = useState<"add" | "subtract">("add");
  const [result, setResult] = useState<Matrix | null>(null);
  const [error, setError] = useState<string | null>(null);

  function compute() {
    try {
      const A = gridToMatrix(a);
      const B = gridToMatrix(b);
      setResult(op === "add" ? add(A, B) : subtract(A, B));
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
      setResult(null);
    }
  }

  return (
    <div className="calc">
      <div className="calc-op-toggle" role="group" aria-label="Operation">
        <button
          type="button"
          className={`btn ${op === "add" ? "btn--primary" : ""}`}
          aria-pressed={op === "add"}
          onClick={() => setOp("add")}
        >
          A + B
        </button>
        <button
          type="button"
          className={`btn ${op === "subtract" ? "btn--primary" : ""}`}
          aria-pressed={op === "subtract"}
          onClick={() => setOp("subtract")}
        >
          A − B
        </button>
      </div>

      <div className="calc-inputs">
        <MatrixInput label="Matrix A" value={a} onChange={setA} />
        <MatrixInput label="Matrix B" value={b} onChange={setB} />
      </div>

      <button type="button" className="btn btn--primary calc-go" onClick={compute}>
        Calculate
      </button>

      {error && <Callout kind="error">{error}</Callout>}
      {result && (
        <Callout kind="success">
          <MatrixView matrix={result} label={op === "add" ? "A + B" : "A − B"} />
        </Callout>
      )}
    </div>
  );
}
