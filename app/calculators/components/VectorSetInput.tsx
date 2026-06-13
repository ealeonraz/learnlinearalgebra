// /app/calculators/components/VectorSetInput.tsx
"use client";

import { resizeList, type Grid } from "../lib/parse";

type Props = {
  /** Each inner array is one vector (column). */
  value: Grid;
  onChange: (next: Grid) => void;
  minVectors?: number;
  maxVectors?: number;
  minDim?: number;
  maxDim?: number;
};

export default function VectorSetInput({
  value,
  onChange,
  minVectors = 1,
  maxVectors = 8,
  minDim = 1,
  maxDim = 8,
}: Props) {
  const count = value.length;
  const dim = value[0]?.length ?? 0;

  const setCell = (vi: number, i: number, v: string) => {
    const next = value.map((vec) => vec.slice());
    next[vi][i] = v;
    onChange(next);
  };

  const setDim = (d: number) => {
    const nd = Math.max(minDim, Math.min(maxDim, d));
    onChange(value.map((vec) => resizeList(vec, nd)));
  };

  const addVector = () => {
    if (count >= maxVectors) return;
    onChange([...value, Array.from({ length: dim }, () => "")]);
  };

  const removeVector = (vi: number) => {
    if (count <= minVectors) return;
    onChange(value.filter((_, i) => i !== vi));
  };

  return (
    <div className="calc-field">
      <div className="calc-field__head">
        <span className="calc-field__label">Vectors</span>
        <span className="calc-stepper" role="group" aria-label="components per vector">
          <button
            type="button"
            className="calc-stepper__btn"
            aria-label="Decrease components"
            disabled={dim <= minDim}
            onClick={() => setDim(dim - 1)}
          >
            −
          </button>
          <span className="calc-stepper__value">{dim}-D</span>
          <button
            type="button"
            className="calc-stepper__btn"
            aria-label="Increase components"
            disabled={dim >= maxDim}
            onClick={() => setDim(dim + 1)}
          >
            +
          </button>
        </span>
      </div>

      <div className="calc-vecset">
        {value.map((vec, vi) => (
          <div key={vi} className="calc-vecset__col">
            <span className="calc-vecset__name">v{vi + 1}</span>
            <div className="calc-bracket" style={{ gridTemplateColumns: "auto" }}>
              {vec.map((cell, i) => (
                <input
                  key={i}
                  type="text"
                  inputMode="decimal"
                  className="calc-cell"
                  aria-label={`vector ${vi + 1} component ${i + 1}`}
                  value={cell}
                  onChange={(e) => setCell(vi, i, e.target.value)}
                />
              ))}
            </div>
            <button
              type="button"
              className="calc-vecset__remove"
              aria-label={`Remove vector ${vi + 1}`}
              disabled={count <= minVectors}
              onClick={() => removeVector(vi)}
            >
              Remove
            </button>
          </div>
        ))}

        {count < maxVectors && (
          <button type="button" className="btn calc-vecset__add" onClick={addVector}>
            + Add vector
          </button>
        )}
      </div>
    </div>
  );
}
