// /app/calculators/components/calcs/CrossProductCalc.tsx
"use client";

import { useState } from "react";
import VectorInput from "../VectorInput";
import { Callout, VectorView, ScalarView } from "../display";
import { listToVector } from "../../lib/parse";
import { cross, magnitude, type Vector } from "../../lib/linalg";

export default function CrossProductCalc() {
  const [a, setA] = useState<string[]>(["", "", ""]);
  const [b, setB] = useState<string[]>(["", "", ""]);
  const [result, setResult] = useState<{ vec: Vector; mag: number } | null>(null);
  const [error, setError] = useState<string | null>(null);

  function compute() {
    try {
      const v = cross(listToVector(a), listToVector(b));
      setResult({ vec: v, mag: magnitude(v) });
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
      setResult(null);
    }
  }

  return (
    <div className="calc">
      <div className="calc-inputs">
        <VectorInput label="Vector a" value={a} onChange={setA} resizable={false} />
        <VectorInput label="Vector b" value={b} onChange={setB} resizable={false} />
      </div>
      <p className="muted calc-hint">
        The cross product is defined only in 3D. a × b is perpendicular to both a and b.
      </p>

      <button type="button" className="btn btn--primary calc-go" onClick={compute}>
        Calculate a × b
      </button>

      {error && <Callout kind="error">{error}</Callout>}
      {result && (
        <Callout kind="success">
          <VectorView vector={result.vec} label="a × b" />
          <ScalarView label="‖a × b‖ (area of parallelogram)" value={result.mag} />
        </Callout>
      )}
    </div>
  );
}
