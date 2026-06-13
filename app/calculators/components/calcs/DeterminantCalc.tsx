// /app/calculators/components/calcs/DeterminantCalc.tsx
"use client";

import { useState } from "react";
import MatrixInput from "../MatrixInput";
import { Callout, ScalarView } from "../display";
import { makeGrid, gridToMatrix, resizeGrid, type Grid } from "../../lib/parse";
import { determinant } from "../../lib/linalg";

export default function DeterminantCalc() {
  const [a, setA] = useState<Grid>(makeGrid(3, 3));
  const [det, setDet] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Keep the matrix square as the user resizes.
  const onChange = (next: Grid) => {
    const r = next.length;
    const c = next[0]?.length ?? 0;
    if (r !== c) {
      const n = c !== a[0]?.length ? c : r; // whichever dimension changed
      setA(resizeGrid(next, n, n));
    } else {
      setA(next);
    }
  };

  function compute() {
    try {
      setDet(determinant(gridToMatrix(a)));
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
      setDet(null);
    }
  }

  return (
    <div className="calc">
      <MatrixInput label="Square matrix" value={a} onChange={onChange} />
      <p className="muted calc-hint">The determinant is only defined for square matrices.</p>

      <button type="button" className="btn btn--primary calc-go" onClick={compute}>
        Calculate determinant
      </button>

      {error && <Callout kind="error">{error}</Callout>}
      {det !== null && (
        <Callout kind="success">
          <ScalarView label="det(A)" value={det} />
          {det === 0 && (
            <p className="muted calc-hint">
              A zero determinant means the matrix is singular (not invertible).
            </p>
          )}
        </Callout>
      )}
    </div>
  );
}
