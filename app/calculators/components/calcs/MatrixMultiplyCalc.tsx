// /app/calculators/components/calcs/MatrixMultiplyCalc.tsx
"use client";

import { useState } from "react";
import MatrixInput from "../MatrixInput";
import { Callout, MatrixView } from "../display";
import { makeGrid, gridToMatrix, type Grid } from "../../lib/parse";
import { multiply, type Matrix } from "../../lib/linalg";

export default function MatrixMultiplyCalc() {
  const [a, setA] = useState<Grid>(makeGrid(2, 2));
  const [b, setB] = useState<Grid>(makeGrid(2, 2));
  const [result, setResult] = useState<Matrix | null>(null);
  const [error, setError] = useState<string | null>(null);

  function compute() {
    try {
      setResult(multiply(gridToMatrix(a), gridToMatrix(b)));
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
      setResult(null);
    }
  }

  return (
    <div className="calc">
      <div className="calc-inputs">
        <MatrixInput label="Matrix A" value={a} onChange={setA} />
        <MatrixInput label="Matrix B" value={b} onChange={setB} />
      </div>
      <p className="muted calc-hint">
        Columns of A must equal rows of B. The product has the rows of A and the columns of B.
      </p>

      <button type="button" className="btn btn--primary calc-go" onClick={compute}>
        Calculate AB
      </button>

      {error && <Callout kind="error">{error}</Callout>}
      {result && (
        <Callout kind="success">
          <MatrixView matrix={result} label="AB" />
        </Callout>
      )}
    </div>
  );
}
