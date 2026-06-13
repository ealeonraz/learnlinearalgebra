// /app/calculators/components/calcs/EigenCalc.tsx
"use client";

import { useState } from "react";
import MatrixInput from "../MatrixInput";
import { Callout, VectorView } from "../display";
import { makeGrid, gridToMatrix, resizeGrid, type Grid } from "../../lib/parse";
import { eigen, formatComplex, type EigenResult } from "../../lib/linalg";

export default function EigenCalc() {
  const [a, setA] = useState<Grid>(makeGrid(2, 2));
  const [res, setRes] = useState<EigenResult | null>(null);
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
      setRes(eigen(gridToMatrix(a)));
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
      setRes(null);
    }
  }

  return (
    <div className="calc">
      <MatrixInput label="Square matrix" value={a} onChange={onChange} minDim={2} maxDim={3} />
      <p className="muted calc-hint">
        Supports 2×2 and 3×3 matrices. Eigenvalues come from the characteristic polynomial;
        real eigenvectors are found from the null space of (A − λI).
      </p>

      <button type="button" className="btn btn--primary calc-go" onClick={compute}>
        Calculate eigenvalues
      </button>

      {error && <Callout kind="error">{error}</Callout>}
      {res && (
        <Callout kind="success">
          <div className="calc-eigen-list">
            {res.pairs.map((p, i) => (
              <div key={i} className="calc-eigen">
                <div className="calc-out__label">
                  λ{toSub(i + 1)} = {formatComplex(p.value)}
                </div>
                {p.vector ? (
                  <VectorView vector={p.vector} label="eigenvector" />
                ) : (
                  <p className="muted calc-hint">(complex eigenvalue — eigenvector omitted)</p>
                )}
              </div>
            ))}
          </div>
          {res.note && <p className="muted calc-hint">{res.note}</p>}
        </Callout>
      )}
    </div>
  );
}

function toSub(n: number): string {
  const subs = "₀₁₂₃₄₅₆₇₈₉";
  return String(n)
    .split("")
    .map((d) => subs[Number(d)])
    .join("");
}
