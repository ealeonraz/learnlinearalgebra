// /app/calculators/components/calcs/IndependenceCalc.tsx
"use client";

import { useState } from "react";
import VectorSetInput from "../VectorSetInput";
import { Callout } from "../display";
import { gridToMatrix, makeGrid, type Grid } from "../../lib/parse";
import { linearIndependence, type IndependenceResult } from "../../lib/linalg";

export default function IndependenceCalc() {
  const [vectors, setVectors] = useState<Grid>(makeGrid(3, 3));
  const [result, setResult] = useState<IndependenceResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  function compute() {
    try {
      // VectorSetInput stores each inner array as one vector already.
      const vecs = gridToMatrix(vectors); // validates numeric + rectangular
      setResult(linearIndependence(vecs));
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
        Vectors are linearly independent when the only solution to c₁v₁ + … + cₖvₖ = 0 is all
        zeros — equivalently, when the rank equals the number of vectors.
      </p>

      <button type="button" className="btn btn--primary calc-go" onClick={compute}>
        Check independence
      </button>

      {error && <Callout kind="error">{error}</Callout>}
      {result && (
        <Callout kind={result.independent ? "success" : "info"}>
          <p>
            <strong>
              {result.independent
                ? "Linearly independent ✓"
                : "Linearly dependent ✗"}
            </strong>
          </p>
          <p className="muted calc-hint">
            Rank = {result.rank} out of {result.count} vectors.
            {!result.independent &&
              " Since the rank is below the number of vectors, at least one is a combination of the others."}
          </p>
        </Callout>
      )}
    </div>
  );
}
