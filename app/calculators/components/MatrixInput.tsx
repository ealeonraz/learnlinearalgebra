// /app/calculators/components/MatrixInput.tsx
"use client";

import { resizeGrid, type Grid } from "../lib/parse";

type Props = {
  label: string;
  value: Grid;
  onChange: (next: Grid) => void;
  /** When false, the row/column steppers are hidden (fixed shape). */
  resizable?: boolean;
  minDim?: number;
  maxDim?: number;
};

export default function MatrixInput({
  label,
  value,
  onChange,
  resizable = true,
  minDim = 1,
  maxDim = 8,
}: Props) {
  const rows = value.length;
  const cols = value[0]?.length ?? 0;

  const setRows = (r: number) => onChange(resizeGrid(value, clamp(r), cols));
  const setCols = (c: number) => onChange(resizeGrid(value, rows, clamp(c)));

  function clamp(n: number) {
    return Math.max(minDim, Math.min(maxDim, n));
  }

  const setCell = (i: number, j: number, v: string) => {
    const next = value.map((row) => row.slice());
    next[i][j] = v;
    onChange(next);
  };

  return (
    <div className="calc-field">
      <div className="calc-field__head">
        <span className="calc-field__label">{label}</span>
        {resizable && (
          <div className="calc-dims" role="group" aria-label={`${label} dimensions`}>
            <Stepper
              label="rows"
              value={rows}
              min={minDim}
              max={maxDim}
              onChange={setRows}
            />
            <span aria-hidden="true" className="calc-dims__x">
              ×
            </span>
            <Stepper
              label="columns"
              value={cols}
              min={minDim}
              max={maxDim}
              onChange={setCols}
            />
          </div>
        )}
      </div>

      <div
        className="calc-grid"
        style={{ gridTemplateColumns: `repeat(${cols}, minmax(3rem, 1fr))` }}
      >
        {value.map((row, i) =>
          row.map((cell, j) => (
            <input
              key={`${i}-${j}`}
              type="text"
              inputMode="decimal"
              className="calc-cell"
              aria-label={`${label} row ${i + 1} column ${j + 1}`}
              value={cell}
              onChange={(e) => setCell(i, j, e.target.value)}
            />
          )),
        )}
      </div>
    </div>
  );
}

function Stepper({
  label,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (n: number) => void;
}) {
  return (
    <span className="calc-stepper">
      <button
        type="button"
        className="calc-stepper__btn"
        aria-label={`Decrease ${label}`}
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
      >
        −
      </button>
      <span className="calc-stepper__value" aria-label={`${label}: ${value}`}>
        {value}
      </span>
      <button
        type="button"
        className="calc-stepper__btn"
        aria-label={`Increase ${label}`}
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
      >
        +
      </button>
    </span>
  );
}
