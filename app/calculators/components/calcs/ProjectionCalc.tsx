// /app/calculators/components/calcs/ProjectionCalc.tsx
"use client";

import { useState } from "react";
import VectorInput from "../VectorInput";
import { Callout, ScalarView, VectorView } from "../display";
import { listToVector, resizeList } from "../../lib/parse";
import { projection, type Vector } from "../../lib/linalg";

export default function ProjectionCalc() {
  const [a, setA] = useState<string[]>(["", "", ""]);
  const [b, setB] = useState<string[]>(["", "", ""]);
  const [result, setResult] = useState<{ scalar: number; vector: Vector } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const setLenA = (next: string[]) => {
    setA(next);
    if (next.length !== b.length) setB(resizeList(b, next.length));
  };
  const setLenB = (next: string[]) => {
    setB(next);
    if (next.length !== a.length) setA(resizeList(a, next.length));
  };

  function compute() {
    try {
      setResult(projection(listToVector(a), listToVector(b)));
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
      setResult(null);
    }
  }

  return (
    <div className="calc">
      <div className="calc-inputs">
        <VectorInput label="Vector a (projected)" value={a} onChange={setLenA} />
        <VectorInput label="Vector b (direction)" value={b} onChange={setLenB} />
      </div>
      <p className="muted calc-hint">
        Orthogonal projection of a onto b: projᵦ a = (a·b / b·b) b.
      </p>

      <button type="button" className="btn btn--primary calc-go" onClick={compute}>
        Calculate projection
      </button>

      {error && <Callout kind="error">{error}</Callout>}
      {result && (
        <Callout kind="success">
          <VectorView vector={result.vector} label="projᵦ a" />
          <ScalarView label="scalar component (a·b / b·b)" value={result.scalar} />
        </Callout>
      )}
    </div>
  );
}
