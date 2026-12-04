// /app/lib/lessons/check.ts
//
// Parses what a student typed and grades it against an Answer. Pure
// functions so the same code runs in the browser and in the verify script.

import type { Answer } from "./types";

const TOL = 1e-6;

/** Accepts 3, -2.5, .5, 3/4, -3/4, and 1 1/2 is rejected on purpose. */
export function parseNumber(raw: string): number | null {
  const s = raw.trim().replace(/−/g, "-");
  if (s === "") return null;
  const frac = s.match(/^([+-]?\d*\.?\d+)\s*\/\s*([+-]?\d*\.?\d+)$/);
  if (frac) {
    const den = Number(frac[2]);
    return den === 0 ? null : Number(frac[1]) / den;
  }
  if (!/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(s)) return null;
  return Number(s);
}

const close = (a: number, b: number) => Math.abs(a - b) <= TOL * Math.max(1, Math.abs(b));

/** True when `got` is a nonzero multiple of `want`. */
function parallel(got: number[], want: number[]): boolean {
  if (got.length !== want.length) return false;
  const k = want.findIndex((w) => Math.abs(w) > TOL);
  if (k === -1 || Math.abs(got[k]) <= TOL) return false;
  const c = got[k] / want[k];
  return got.every((g, i) => close(g, c * want[i]));
}

export type Graded =
  | { status: "incomplete"; message: string }
  | { status: "invalid"; message: string }
  | { status: "correct" }
  | { status: "wrong"; message?: string };

/**
 * `input` is a string for number answers, string[] for vectors, string[][]
 * for matrices, and the selected option index for choice answers.
 */
export function grade(answer: Answer, input: string | string[] | string[][] | number | null): Graded {
  switch (answer.kind) {
    case "choice":
      if (typeof input !== "number") return { status: "incomplete", message: "Pick an option first." };
      return input === answer.correct ? { status: "correct" } : { status: "wrong" };

    case "number": {
      const v = parseNumber(String(input ?? ""));
      if (String(input ?? "").trim() === "") return { status: "incomplete", message: "Type an answer first." };
      if (v === null) return { status: "invalid", message: "Use a number like 3, -2.5, or 3/4." };
      return close(v, answer.value) ? { status: "correct" } : { status: "wrong" };
    }

    case "vector": {
      const cells = (input as string[]) ?? [];
      if (cells.some((c) => c.trim() === "")) return { status: "incomplete", message: "Fill in every entry." };
      const nums = cells.map(parseNumber);
      if (nums.some((n) => n === null)) return { status: "invalid", message: "Each entry must be a number like 3, -2.5, or 3/4." };
      const got = nums as number[];
      if (answer.upToScale) {
        if (got.every((g) => Math.abs(g) <= TOL)) return { status: "wrong", message: "The zero vector never counts here." };
        return parallel(got, answer.value) ? { status: "correct" } : { status: "wrong" };
      }
      return got.every((g, i) => close(g, answer.value[i])) ? { status: "correct" } : { status: "wrong" };
    }

    case "matrix": {
      const grid = (input as string[][]) ?? [];
      if (grid.flat().some((c) => c.trim() === "")) return { status: "incomplete", message: "Fill in every entry." };
      const nums = grid.map((row) => row.map(parseNumber));
      if (nums.flat().some((n) => n === null)) return { status: "invalid", message: "Each entry must be a number like 3, -2.5, or 3/4." };
      const ok = nums.every((row, i) => row.every((n, j) => close(n as number, answer.value[i][j])));
      return ok ? { status: "correct" } : { status: "wrong" };
    }
  }
}
