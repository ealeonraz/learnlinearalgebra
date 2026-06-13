// /app/calculators/components/calcs/DotProductCalc.tsx
"use client";

import { useState } from "react";
import VectorInput from "../VectorInput";
import { Callout, ScalarView } from "../display";
import { listToVector, resizeList } from "../../lib/parse";
import { dot, magnitude, formatNumber } from "../../lib/linalg";

export default function DotProductCalc() {
  const [a, setA] = useState<string[]>(["", "", ""]);
  const [b, setB] = useState<string[]>(["", "", ""]);
  const [result, setResult] = useState<{ value: number; angle: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  // keep both vectors the same length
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
      const A = listToVector(a);
      const B = listToVector(b);
      const value = dot(A, B);
      const denom = magnitude(A) * magnitude(B);
      const angle =
        denom === 0
          ? "undefined (zero vector)"
          : `${formatNumber((Math.acos(Math.min(1, Math.max(-1, value / denom))) * 180) / Math.PI, 2)}°`;
      setResult({ value, angle });
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
      setResult(null);
    }
  }

  return (
    <div className="calc">
      <div className="calc-inputs">
        <VectorInput label="Vector a" value={a} onChange={setLenA} />
        <VectorInput label="Vector b" value={b} onChange={setLenB} />
      </div>

      <button type="button" className="btn btn--primary calc-go" onClick={compute}>
        Calculate a · b
      </button>

      {error && <Callout kind="error">{error}</Callout>}
      {result && (
        <Callout kind="success">
          <ScalarView label="a · b" value={result.value} />
          <ScalarView label="angle between" value={result.angle} />
        </Callout>
      )}
    </div>
  );
}
