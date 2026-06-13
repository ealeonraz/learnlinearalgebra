// /app/calculators/components/calcs/InverseCalc.tsx
"use client";

import { useState } from "react";
import MatrixInput from "../MatrixInput";
import { Callout, MatrixView } from "../display";
import { makeGrid, gridToMatrix, resizeGrid, type Grid } from "../../lib/parse";
import { inverse, type Matrix } from "../../lib/linalg";

export default function InverseCalc() {
  const [a, setA] = useState<Grid>(makeGrid(3, 3));
  const [inv, setInv] = useState<Matrix | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onChange = (next: Grid) => {
    const r = next.length;
    const c = next[0]?.length ?? 0;
    if (r !== c) {
      const n = c !== a[0]?.length ? c : r;
      setA(resizeGrid(next, n, n));
    } else {
      setA(next);
    }
  };

  function compute() {
    try {
      setInv(inverse(gridToMatrix(a)));
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
      setInv(null);
    }
  }

  return (
    <div className="calc">
      <MatrixInput label="Square matrix" value={a} onChange={onChange} />
      <p className="muted calc-hint">
        Computed by Gauss–Jordan elimination on [A | I]. Singular matrices have no inverse.
      </p>

      <button type="button" className="btn btn--primary calc-go" onClick={compute}>
        Calculate inverse
      </button>

      {error && <Callout kind="error">{error}</Callout>}
      {inv && (
        <Callout kind="success">
          <MatrixView matrix={inv} label="A⁻¹" />
        </Callout>
      )}
    </div>
  );
}
