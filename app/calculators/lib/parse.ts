// /app/calculators/lib/parse.ts
//
// Helpers that turn the string grids/lists from the input components into the
// numeric Matrix/Vector types the engine expects. Invalid or empty cells raise
// a LinAlgError so the calculator UI can show a friendly message.

import { LinAlgError, type Matrix, type Vector } from "./linalg";

export type Grid = string[][];

/** A fraction like "3/4", a decimal "1.5", or a signed integer are accepted. */
function parseEntry(raw: string, where: string): number {
  const s = raw.trim();
  if (s === "") throw new LinAlgError(`Empty entry at ${where}. Fill in every cell.`);
  // allow simple fractions a/b
  const frac = s.match(/^(-?\d*\.?\d+)\s*\/\s*(-?\d*\.?\d+)$/);
  if (frac) {
    const num = Number(frac[1]);
    const den = Number(frac[2]);
    if (den === 0) throw new LinAlgError(`Division by zero at ${where}.`);
    return num / den;
  }
  const n = Number(s);
  if (!Number.isFinite(n)) {
    throw new LinAlgError(`"${raw}" at ${where} is not a valid number.`);
  }
  return n;
}

export function gridToMatrix(grid: Grid): Matrix {
  if (!grid.length || !grid[0].length) throw new LinAlgError("The matrix is empty.");
  return grid.map((row, i) =>
    row.map((cell, j) => parseEntry(cell, `row ${i + 1}, column ${j + 1}`)),
  );
}

export function listToVector(list: string[]): Vector {
  if (!list.length) throw new LinAlgError("The vector is empty.");
  return list.map((cell, i) => parseEntry(cell, `component ${i + 1}`));
}

/** Build an r×c grid, preserving any overlapping values from `prev`. */
export function resizeGrid(prev: Grid, r: number, c: number): Grid {
  return Array.from({ length: r }, (_, i) =>
    Array.from({ length: c }, (_, j) => prev[i]?.[j] ?? ""),
  );
}

export function makeGrid(r: number, c: number, fill = ""): Grid {
  return Array.from({ length: r }, () => Array.from({ length: c }, () => fill));
}

export function resizeList(prev: string[], n: number): string[] {
  return Array.from({ length: n }, (_, i) => prev[i] ?? "");
}
