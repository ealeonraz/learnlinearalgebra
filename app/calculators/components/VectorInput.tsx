// /app/calculators/components/VectorInput.tsx
"use client";

import { resizeList } from "../lib/parse";

type Props = {
  label: string;
  value: string[];
  onChange: (next: string[]) => void;
  resizable?: boolean;
  minDim?: number;
  maxDim?: number;
};

export default function VectorInput({
  label,
  value,
  onChange,
  resizable = true,
  minDim = 1,
  maxDim = 8,
}: Props) {
  const n = value.length;
  const clamp = (x: number) => Math.max(minDim, Math.min(maxDim, x));

  const setCell = (i: number, v: string) => {
    const next = value.slice();
    next[i] = v;
    onChange(next);
  };

  return (
    <div className="calc-field">
      <div className="calc-field__head">
        <span className="calc-field__label">{label}</span>
        {resizable && (
          <span className="calc-stepper" role="group" aria-label={`${label} length`}>
            <button
              type="button"
              className="calc-stepper__btn"
              aria-label="Decrease components"
              disabled={n <= minDim}
              onClick={() => onChange(resizeList(value, clamp(n - 1)))}
            >
              −
            </button>
            <span className="calc-stepper__value" aria-label={`components: ${n}`}>
              {n}
            </span>
            <button
              type="button"
              className="calc-stepper__btn"
              aria-label="Increase components"
              disabled={n >= maxDim}
              onClick={() => onChange(resizeList(value, clamp(n + 1)))}
            >
              +
            </button>
          </span>
        )}
      </div>

      <div className="calc-grid" style={{ gridTemplateColumns: `repeat(${n}, minmax(3rem, 1fr))` }}>
        {value.map((cell, i) => (
          <input
            key={i}
            type="text"
            inputMode="decimal"
            className="calc-cell"
            aria-label={`${label} component ${i + 1}`}
            value={cell}
            onChange={(e) => setCell(i, e.target.value)}
          />
        ))}
      </div>
    </div>
  );
}
