// /app/calculators/components/display.tsx
"use client";

import { formatNumber, type Matrix, type Vector } from "../lib/linalg";

/** Render a matrix with bracket styling. */
export function MatrixView({ matrix, label }: { matrix: Matrix; label?: string }) {
  return (
    <div className="calc-matrix-out">
      {label && <span className="calc-out__label">{label}</span>}
      <div
        className="calc-bracket"
        style={{ gridTemplateColumns: `repeat(${matrix[0].length}, auto)` }}
        role="img"
        aria-label={label ?? "matrix result"}
      >
        {matrix.map((row, i) =>
          row.map((v, j) => (
            <span key={`${i}-${j}`} className="calc-bracket__cell">
              {formatNumber(v)}
            </span>
          )),
        )}
      </div>
    </div>
  );
}

export function VectorView({ vector, label }: { vector: Vector; label?: string }) {
  return (
    <div className="calc-matrix-out">
      {label && <span className="calc-out__label">{label}</span>}
      <div className="calc-bracket calc-bracket--vec" style={{ gridTemplateColumns: "auto" }}>
        {vector.map((v, i) => (
          <span key={i} className="calc-bracket__cell">
            {formatNumber(v)}
          </span>
        ))}
      </div>
    </div>
  );
}

export function ScalarView({ value, label }: { value: string | number; label: string }) {
  return (
    <div className="calc-scalar-out">
      <span className="calc-out__label">{label}</span>
      <span className="calc-scalar-out__value">
        {typeof value === "number" ? formatNumber(value) : value}
      </span>
    </div>
  );
}

export function Callout({
  kind,
  children,
}: {
  kind: "error" | "info" | "success";
  children: React.ReactNode;
}) {
  return (
    <div className={`calc-callout calc-callout--${kind}`} role={kind === "error" ? "alert" : "status"}>
      {children}
    </div>
  );
}
