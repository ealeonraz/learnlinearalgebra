// /app/calculators/components/calcs/SpanBasisCalc.tsx
"use client";

import { useState } from "react";
import VectorSetInput from "../VectorSetInput";
import { Callout, VectorView } from "../display";
import { gridToMatrix, makeGrid, type Grid } from "../../lib/parse";
import { spanBasis, type BasisResult } from "../../lib/linalg";

export default function SpanBasisCalc() {
  const [vectors, setVectors] = useState<Grid>(makeGrid(3, 3));
  const [result, setResult] = useState<BasisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  function compute() {
    try {
      const vecs = gridToMatrix(vectors);
      setResult(spanBasis(vecs));
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
      setResult(null);
    }
  }

  return (
    <div className="calc">
      <VectorSetInput value={vectors} onChange={setVectors} />
      <p className="muted calc-hint">
        A basis is a smallest set of vectors that spans the same space. The dimension of the
        span equals the number of pivot columns after row reduction.
      </p>

      <button type="button" className="btn btn--primary calc-go" onClick={compute}>
        Find a basis
      </button>

      {error && <Callout kind="error">{error}</Callout>}
      {result && (
        <Callout kind="success">
          <p>
            <strong>Dimension of the span = {result.dimension}</strong>
          </p>
          <p className="muted calc-hint">
            A basis is formed by the original vectors:{" "}
            {result.basisIndices.map((i) => `v${i}`).join(", ")}.
          </p>
          <div className="calc-inputs">
            {result.basis.map((vec, i) => (
              <VectorView key={i} vector={vec} label={`v${result.basisIndices[i]}`} />
            ))}
          </div>
        </Callout>
      )}
    </div>
  );
}
