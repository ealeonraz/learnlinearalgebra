// /app/calculators/components/calcs/MagnitudeCalc.tsx
"use client";

import { useState } from "react";
import VectorInput from "../VectorInput";
import { Callout, ScalarView, VectorView } from "../display";
import { listToVector } from "../../lib/parse";
import { magnitude, type Vector } from "../../lib/linalg";

export default function MagnitudeCalc() {
  const [v, setV] = useState<string[]>(["", "", ""]);
  const [result, setResult] = useState<{ mag: number; unit: Vector } | null>(null);
  const [error, setError] = useState<string | null>(null);

  function compute() {
    try {
      const vec = listToVector(v);
      const mag = magnitude(vec);
      if (mag === 0) {
        setResult({ mag: 0, unit: vec.map(() => 0) });
      } else {
        setResult({ mag, unit: vec.map((x) => x / mag) });
      }
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
      setResult(null);
    }
  }

  return (
    <div className="calc">
      <VectorInput label="Vector" value={v} onChange={setV} />
      <p className="muted calc-hint">
        Magnitude (Euclidean norm) is √(v₁² + v₂² + … + vₙ²). The unit vector points the same way with length 1.
      </p>

      <button type="button" className="btn btn--primary calc-go" onClick={compute}>
        Calculate magnitude
      </button>

      {error && <Callout kind="error">{error}</Callout>}
      {result && (
        <Callout kind="success">
          <ScalarView label="‖v‖" value={result.mag} />
          {result.mag !== 0 && <VectorView vector={result.unit} label="unit vector v̂" />}
        </Callout>
      )}
    </div>
  );
}
