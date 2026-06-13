// /app/calculators/lib/linalg.ts
//
// Pure-TypeScript linear algebra engine used by the on-site calculators.
// No external dependencies, no network, no server: everything runs in the
// browser. Every public function validates its inputs and throws a
// `LinAlgError` with a human-readable message so the UI can surface clear
// errors instead of crashing.

export type Matrix = number[][];
export type Vector = number[];

/** Thrown for any invalid input (bad shape, dimension mismatch, singular, …). */
export class LinAlgError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "LinAlgError";
  }
}

/** Values with magnitude below this are treated as exactly zero. */
const EPS = 1e-10;

/* ---------------------------------------------------------------------------
   Validation + small helpers
--------------------------------------------------------------------------- */

export function assertMatrix(a: unknown, name = "matrix"): asserts a is Matrix {
  if (!Array.isArray(a) || a.length === 0 || !Array.isArray(a[0])) {
    throw new LinAlgError(`The ${name} is empty.`);
  }
  const cols = (a[0] as unknown[]).length;
  if (cols === 0) throw new LinAlgError(`The ${name} has no columns.`);
  for (const row of a as unknown[]) {
    if (!Array.isArray(row) || row.length !== cols) {
      throw new LinAlgError(`The ${name} is not rectangular (rows differ in length).`);
    }
    for (const v of row as unknown[]) {
      if (typeof v !== "number" || !Number.isFinite(v)) {
        throw new LinAlgError(`The ${name} contains an invalid or empty entry.`);
      }
    }
  }
}

export function assertVector(v: unknown, name = "vector"): asserts v is Vector {
  if (!Array.isArray(v) || v.length === 0) {
    throw new LinAlgError(`The ${name} is empty.`);
  }
  for (const x of v as unknown[]) {
    if (typeof x !== "number" || !Number.isFinite(x)) {
      throw new LinAlgError(`The ${name} contains an invalid or empty entry.`);
    }
  }
}

export function dims(a: Matrix): [number, number] {
  return [a.length, a[0].length];
}

function isSquare(a: Matrix): boolean {
  const [r, c] = dims(a);
  return r === c;
}

function clone(a: Matrix): Matrix {
  return a.map((row) => row.slice());
}

/** Round near-integers / tidy floating dust for display. */
export function clean(x: number): number {
  if (Math.abs(x) < EPS) return 0;
  const r = Math.round(x);
  if (Math.abs(x - r) < EPS) return r;
  return x;
}

export function cleanMatrix(a: Matrix): Matrix {
  return a.map((row) => row.map(clean));
}

export function cleanVector(v: Vector): Vector {
  return v.map(clean);
}

/* ---------------------------------------------------------------------------
   Matrix arithmetic
--------------------------------------------------------------------------- */

export function add(a: Matrix, b: Matrix): Matrix {
  assertMatrix(a, "first matrix");
  assertMatrix(b, "second matrix");
  const [ra, ca] = dims(a);
  const [rb, cb] = dims(b);
  if (ra !== rb || ca !== cb) {
    throw new LinAlgError(
      `Addition requires equal dimensions: got ${ra}×${ca} and ${rb}×${cb}.`,
    );
  }
  return a.map((row, i) => row.map((v, j) => v + b[i][j]));
}

export function subtract(a: Matrix, b: Matrix): Matrix {
  assertMatrix(a, "first matrix");
  assertMatrix(b, "second matrix");
  const [ra, ca] = dims(a);
  const [rb, cb] = dims(b);
  if (ra !== rb || ca !== cb) {
    throw new LinAlgError(
      `Subtraction requires equal dimensions: got ${ra}×${ca} and ${rb}×${cb}.`,
    );
  }
  return a.map((row, i) => row.map((v, j) => v - b[i][j]));
}

export function multiply(a: Matrix, b: Matrix): Matrix {
  assertMatrix(a, "first matrix");
  assertMatrix(b, "second matrix");
  const [ra, ca] = dims(a);
  const [rb, cb] = dims(b);
  if (ca !== rb) {
    throw new LinAlgError(
      `Multiplication requires the first matrix's columns (${ca}) to equal ` +
        `the second matrix's rows (${rb}).`,
    );
  }
  const out: Matrix = Array.from({ length: ra }, () => new Array(cb).fill(0));
  for (let i = 0; i < ra; i++) {
    for (let k = 0; k < ca; k++) {
      const aik = a[i][k];
      if (aik === 0) continue;
      for (let j = 0; j < cb; j++) out[i][j] += aik * b[k][j];
    }
  }
  return out;
}

export function transpose(a: Matrix): Matrix {
  assertMatrix(a);
  const [r, c] = dims(a);
  const out: Matrix = Array.from({ length: c }, () => new Array(r).fill(0));
  for (let i = 0; i < r; i++) for (let j = 0; j < c; j++) out[j][i] = a[i][j];
  return out;
}

/* ---------------------------------------------------------------------------
   Determinant + inverse (via LU / Gauss–Jordan with partial pivoting)
--------------------------------------------------------------------------- */

export function determinant(a: Matrix): number {
  assertMatrix(a);
  if (!isSquare(a)) {
    const [r, c] = dims(a);
    throw new LinAlgError(`Determinant is only defined for square matrices (got ${r}×${c}).`);
  }
  const n = a.length;
  const m = clone(a);
  let det = 1;
  for (let col = 0; col < n; col++) {
    // partial pivot
    let pivot = col;
    for (let r = col + 1; r < n; r++) {
      if (Math.abs(m[r][col]) > Math.abs(m[pivot][col])) pivot = r;
    }
    if (Math.abs(m[pivot][col]) < EPS) return 0;
    if (pivot !== col) {
      [m[pivot], m[col]] = [m[col], m[pivot]];
      det = -det;
    }
    det *= m[col][col];
    for (let r = col + 1; r < n; r++) {
      const factor = m[r][col] / m[col][col];
      for (let k = col; k < n; k++) m[r][k] -= factor * m[col][k];
    }
  }
  return clean(det);
}

export function inverse(a: Matrix): Matrix {
  assertMatrix(a);
  if (!isSquare(a)) {
    const [r, c] = dims(a);
    throw new LinAlgError(`Only square matrices have an inverse (got ${r}×${c}).`);
  }
  const n = a.length;
  // Augment [A | I] and run Gauss–Jordan.
  const m = a.map((row, i) => [
    ...row,
    ...Array.from({ length: n }, (_, j) => (i === j ? 1 : 0)),
  ]);
  for (let col = 0; col < n; col++) {
    let pivot = col;
    for (let r = col + 1; r < n; r++) {
      if (Math.abs(m[r][col]) > Math.abs(m[pivot][col])) pivot = r;
    }
    if (Math.abs(m[pivot][col]) < EPS) {
      throw new LinAlgError("This matrix is singular (determinant 0), so it has no inverse.");
    }
    if (pivot !== col) [m[pivot], m[col]] = [m[col], m[pivot]];
    const pv = m[col][col];
    for (let k = 0; k < 2 * n; k++) m[col][k] /= pv;
    for (let r = 0; r < n; r++) {
      if (r === col) continue;
      const factor = m[r][col];
      if (factor === 0) continue;
      for (let k = 0; k < 2 * n; k++) m[r][k] -= factor * m[col][k];
    }
  }
  return cleanMatrix(m.map((row) => row.slice(n)));
}

/* ---------------------------------------------------------------------------
   RREF / Gaussian elimination (with recorded steps + pivot info)
--------------------------------------------------------------------------- */

export interface RrefStep {
  description: string;
  matrix: Matrix;
}

export interface RrefResult {
  rref: Matrix;
  pivots: number[]; // pivot column indices
  rank: number;
  steps: RrefStep[];
}

export function rref(a: Matrix): RrefResult {
  assertMatrix(a);
  const m = cleanMatrix(clone(a));
  const [rows, cols] = dims(m);
  const steps: RrefStep[] = [];
  const pivots: number[] = [];

  let pivotRow = 0;
  for (let col = 0; col < cols && pivotRow < rows; col++) {
    // find pivot
    let sel = pivotRow;
    for (let r = pivotRow + 1; r < rows; r++) {
      if (Math.abs(m[r][col]) > Math.abs(m[sel][col])) sel = r;
    }
    if (Math.abs(m[sel][col]) < EPS) continue; // no pivot in this column

    if (sel !== pivotRow) {
      [m[sel], m[pivotRow]] = [m[pivotRow], m[sel]];
      steps.push({
        description: `Swap R${pivotRow + 1} ↔ R${sel + 1}`,
        matrix: cleanMatrix(m),
      });
    }

    const pv = m[pivotRow][col];
    if (Math.abs(pv - 1) > EPS) {
      for (let k = 0; k < cols; k++) m[pivotRow][k] /= pv;
      steps.push({
        description: `R${pivotRow + 1} → (1/${clean(pv)})·R${pivotRow + 1}`,
        matrix: cleanMatrix(m),
      });
    }

    for (let r = 0; r < rows; r++) {
      if (r === pivotRow) continue;
      const factor = m[r][col];
      if (Math.abs(factor) < EPS) continue;
      for (let k = 0; k < cols; k++) m[r][k] -= factor * m[pivotRow][k];
      steps.push({
        description: `R${r + 1} → R${r + 1} − (${clean(factor)})·R${pivotRow + 1}`,
        matrix: cleanMatrix(m),
      });
    }

    pivots.push(col);
    pivotRow++;
  }

  return { rref: cleanMatrix(m), pivots, rank: pivots.length, steps };
}

export function rank(a: Matrix): number {
  return rref(a).rank;
}

/* ---------------------------------------------------------------------------
   Vector operations
--------------------------------------------------------------------------- */

export function dot(a: Vector, b: Vector): number {
  assertVector(a, "first vector");
  assertVector(b, "second vector");
  if (a.length !== b.length) {
    throw new LinAlgError(
      `Dot product requires equal length vectors: got ${a.length} and ${b.length}.`,
    );
  }
  return clean(a.reduce((s, v, i) => s + v * b[i], 0));
}

export function cross(a: Vector, b: Vector): Vector {
  assertVector(a, "first vector");
  assertVector(b, "second vector");
  if (a.length !== 3 || b.length !== 3) {
    throw new LinAlgError("Cross product is only defined for two 3-dimensional vectors.");
  }
  return cleanVector([
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ]);
}

export function magnitude(v: Vector): number {
  assertVector(v);
  return Math.sqrt(v.reduce((s, x) => s + x * x, 0));
}

/** Orthogonal projection of `a` onto `b`:  (a·b / b·b) · b. */
export function projection(
  a: Vector,
  b: Vector,
): { scalar: number; vector: Vector } {
  assertVector(a, "vector a");
  assertVector(b, "vector b");
  if (a.length !== b.length) {
    throw new LinAlgError(
      `Projection requires equal length vectors: got ${a.length} and ${b.length}.`,
    );
  }
  const bb = b.reduce((s, x) => s + x * x, 0);
  if (bb < EPS) {
    throw new LinAlgError("Cannot project onto the zero vector.");
  }
  const ab = a.reduce((s, x, i) => s + x * b[i], 0);
  const k = ab / bb;
  return { scalar: clean(k), vector: cleanVector(b.map((x) => k * x)) };
}

/* ---------------------------------------------------------------------------
   Independence / span / basis
--------------------------------------------------------------------------- */

export interface IndependenceResult {
  independent: boolean;
  rank: number;
  count: number;
}

/**
 * Treats each input vector as a column and checks whether the set is linearly
 * independent (rank == number of vectors).
 */
export function linearIndependence(vectors: Vector[]): IndependenceResult {
  if (!Array.isArray(vectors) || vectors.length === 0) {
    throw new LinAlgError("Provide at least one vector.");
  }
  const len = vectors[0].length;
  vectors.forEach((v, i) => {
    assertVector(v, `vector ${i + 1}`);
    if (v.length !== len) {
      throw new LinAlgError("All vectors must have the same number of components.");
    }
  });
  // columns = vectors  ->  matrix is len × count
  const matrix: Matrix = Array.from({ length: len }, (_, i) =>
    vectors.map((v) => v[i]),
  );
  const r = rank(matrix);
  return { independent: r === vectors.length, rank: r, count: vectors.length };
}

export interface BasisResult {
  basis: Vector[]; // subset of the input vectors that forms a basis of the span
  basisIndices: number[]; // which input vectors were chosen (1-based for display)
  dimension: number;
}

/**
 * Returns a basis for the span of the given vectors (the pivot columns), and
 * the dimension of that span.
 */
export function spanBasis(vectors: Vector[]): BasisResult {
  if (!Array.isArray(vectors) || vectors.length === 0) {
    throw new LinAlgError("Provide at least one vector.");
  }
  const len = vectors[0].length;
  vectors.forEach((v, i) => {
    assertVector(v, `vector ${i + 1}`);
    if (v.length !== len) {
      throw new LinAlgError("All vectors must have the same number of components.");
    }
  });
  const matrix: Matrix = Array.from({ length: len }, (_, i) =>
    vectors.map((v) => v[i]),
  );
  const { pivots } = rref(matrix);
  return {
    basis: pivots.map((c) => vectors[c]),
    basisIndices: pivots.map((c) => c + 1),
    dimension: pivots.length,
  };
}

/* ---------------------------------------------------------------------------
   Eigenvalues / eigenvectors (2×2 and 3×3 only)
--------------------------------------------------------------------------- */

export interface Complex {
  re: number;
  im: number;
}

export interface Eigenpair {
  value: Complex;
  /** Real eigenvector when the eigenvalue is real; null for complex values. */
  vector: Vector | null;
}

export interface EigenResult {
  pairs: Eigenpair[];
  note?: string;
}

function isReal(c: Complex): boolean {
  return Math.abs(c.im) < 1e-7;
}

/** Real null space (set of basis vectors) of `a`, normalized for display. */
function nullSpace(a: Matrix): Vector[] {
  const { rref: R, pivots } = rref(a);
  const [, cols] = dims(R);
  const pivotSet = new Set(pivots);
  const free: number[] = [];
  for (let c = 0; c < cols; c++) if (!pivotSet.has(c)) free.push(c);

  const basis: Vector[] = [];
  for (const f of free) {
    const vec = new Array(cols).fill(0);
    vec[f] = 1;
    for (let i = 0; i < pivots.length; i++) {
      vec[pivots[i]] = -R[i][f];
    }
    basis.push(normalizeForDisplay(cleanVector(vec)));
  }
  return basis;
}

/** Scale a vector to a tidy representative (first nonzero entry positive). */
function normalizeForDisplay(v: Vector): Vector {
  const firstNonZero = v.find((x) => Math.abs(x) > EPS);
  if (firstNonZero === undefined) return v;
  const sign = firstNonZero < 0 ? -1 : 1;
  return v.map((x) => clean(x * sign));
}

function eigenvectorFor(a: Matrix, lambda: number): Vector | null {
  const n = a.length;
  const shifted = a.map((row, i) => row.map((v, j) => v - (i === j ? lambda : 0)));
  const ns = nullSpace(shifted);
  return ns.length > 0 ? ns[0] : null;
}

/** Real roots of x² + bx + c handled by the caller; this returns both roots. */
function quadraticRoots(b: number, c: number): Complex[] {
  // solves x^2 + b x + c = 0
  const disc = b * b - 4 * c;
  if (disc >= -EPS) {
    const d = Math.sqrt(Math.max(0, disc));
    return [
      { re: clean((-b + d) / 2), im: 0 },
      { re: clean((-b - d) / 2), im: 0 },
    ];
  }
  const d = Math.sqrt(-disc);
  return [
    { re: clean(-b / 2), im: clean(d / 2) },
    { re: clean(-b / 2), im: clean(-d / 2) },
  ];
}

/** Real + complex roots of the monic cubic x³ + b x² + c x + d = 0. */
function cubicRoots(b: number, c: number, d: number): Complex[] {
  // Depressed cubic substitution x = t - b/3  ->  t^3 + p t + q = 0
  const p = c - (b * b) / 3;
  const q = (2 * b * b * b) / 27 - (b * c) / 3 + d;
  const shift = -b / 3;
  const roots: Complex[] = [];

  const disc = (q * q) / 4 + (p * p * p) / 27;
  if (disc > EPS) {
    // one real root, two complex conjugates
    const sqrtDisc = Math.sqrt(disc);
    const u = Math.cbrt(-q / 2 + sqrtDisc);
    const v = Math.cbrt(-q / 2 - sqrtDisc);
    const t1 = u + v;
    roots.push({ re: clean(t1 + shift), im: 0 });
    const realPart = -t1 / 2 + shift;
    const imPart = (Math.sqrt(3) / 2) * (u - v);
    roots.push({ re: clean(realPart), im: clean(imPart) });
    roots.push({ re: clean(realPart), im: clean(-imPart) });
  } else if (Math.abs(disc) <= EPS) {
    // all roots real, at least two equal
    const u = Math.cbrt(-q / 2);
    roots.push({ re: clean(2 * u + shift), im: 0 });
    roots.push({ re: clean(-u + shift), im: 0 });
    roots.push({ re: clean(-u + shift), im: 0 });
  } else {
    // three distinct real roots (trigonometric method)
    const r = Math.sqrt((-p * p * p) / 27);
    const phi = Math.acos(Math.min(1, Math.max(-1, -q / (2 * r))));
    const t = 2 * Math.cbrt(r);
    for (let k = 0; k < 3; k++) {
      roots.push({ re: clean(t * Math.cos((phi + 2 * Math.PI * k) / 3) + shift), im: 0 });
    }
  }
  return roots;
}

export function eigen(a: Matrix): EigenResult {
  assertMatrix(a);
  if (!isSquare(a)) {
    const [r, c] = dims(a);
    throw new LinAlgError(`Eigenvalues require a square matrix (got ${r}×${c}).`);
  }
  const n = a.length;
  if (n !== 2 && n !== 3) {
    throw new LinAlgError(
      "This calculator supports 2×2 and 3×3 matrices. General n×n eigenvalue solving needs iterative methods that are out of scope here.",
    );
  }

  let values: Complex[];
  if (n === 2) {
    const tr = a[0][0] + a[1][1];
    const det = a[0][0] * a[1][1] - a[0][1] * a[1][0];
    // λ² − tr·λ + det = 0
    values = quadraticRoots(-tr, det);
  } else {
    // characteristic polynomial: λ³ − c2 λ² + c1 λ − c0
    const c2 = a[0][0] + a[1][1] + a[2][2]; // trace
    const m00 = a[1][1] * a[2][2] - a[1][2] * a[2][1];
    const m11 = a[0][0] * a[2][2] - a[0][2] * a[2][0];
    const m22 = a[0][0] * a[1][1] - a[0][1] * a[1][0];
    const c1 = m00 + m11 + m22; // sum of principal 2×2 minors
    const c0 = determinant(a);
    // → λ³ + (−c2)λ² + (c1)λ + (−c0) = 0
    values = cubicRoots(-c2, c1, -c0);
  }

  let hasComplex = false;
  const pairs: Eigenpair[] = values.map((value) => {
    if (isReal(value)) {
      return { value: { re: value.re, im: 0 }, vector: eigenvectorFor(a, value.re) };
    }
    hasComplex = true;
    return { value, vector: null };
  });

  return {
    pairs,
    note: hasComplex
      ? "Complex eigenvalues are shown; eigenvectors are computed for real eigenvalues only."
      : undefined,
  };
}

/* ---------------------------------------------------------------------------
   Display formatting
--------------------------------------------------------------------------- */

export function formatNumber(x: number, maxDecimals = 4): string {
  const c = clean(x);
  if (Number.isInteger(c)) return String(c);
  return parseFloat(c.toFixed(maxDecimals)).toString();
}

export function formatComplex(c: Complex, maxDecimals = 4): string {
  const re = formatNumber(c.re, maxDecimals);
  if (Math.abs(c.im) < 1e-7) return re;
  const imAbs = formatNumber(Math.abs(c.im), maxDecimals);
  const sign = c.im < 0 ? "−" : "+";
  const reStr = Math.abs(c.re) < 1e-7 ? "0" : re;
  return `${reStr} ${sign} ${imAbs}i`;
}
