// /app/calculators/calculators.ts
//
// Single source of truth for the calculator catalog. Used by the hub page,
// each calculator route's metadata, and the sitemap. No JSX / no "use client"
// here so it stays importable from server-only modules (sitemap, metadata).

export type CalcCategory = "Matrix calculators" | "Vector calculators";

export interface CalcMeta {
  slug: string;
  /** Short card title + page <h1>. */
  title: string;
  /** One-line card description. */
  short: string;
  /** Longer SEO meta description. */
  description: string;
  keywords: string[];
  category: CalcCategory;
}

export const CALCULATORS: CalcMeta[] = [
  {
    slug: "matrix-addition-subtraction",
    title: "Matrix Addition & Subtraction",
    short: "Add or subtract two matrices of the same size.",
    description:
      "Free matrix addition and subtraction calculator. Add or subtract two matrices of equal dimensions and see the result instantly, with clear error checking.",
    keywords: ["matrix addition calculator", "matrix subtraction calculator", "add matrices"],
    category: "Matrix calculators",
  },
  {
    slug: "matrix-multiplication",
    title: "Matrix Multiplication",
    short: "Multiply two compatible matrices (AB).",
    description:
      "Free matrix multiplication calculator. Multiply two matrices when the columns of A match the rows of B, with step-friendly results and dimension checking.",
    keywords: ["matrix multiplication calculator", "multiply matrices", "matrix product"],
    category: "Matrix calculators",
  },
  {
    slug: "determinant",
    title: "Determinant Calculator",
    short: "Compute the determinant of a square matrix.",
    description:
      "Free determinant calculator for square matrices of any size. Uses stable Gaussian elimination and tells you when a matrix is singular (determinant 0).",
    keywords: ["determinant calculator", "matrix determinant", "find determinant"],
    category: "Matrix calculators",
  },
  {
    slug: "inverse-matrix",
    title: "Inverse Matrix Calculator",
    short: "Find the inverse of a square matrix.",
    description:
      "Free inverse matrix calculator. Computes A⁻¹ by Gauss–Jordan elimination on [A | I] and clearly reports when a matrix is non-invertible (singular).",
    keywords: ["inverse matrix calculator", "matrix inverse", "invert a matrix"],
    category: "Matrix calculators",
  },
  {
    slug: "rref",
    title: "RREF & Gaussian Elimination",
    short: "Row reduce a matrix to reduced row echelon form.",
    description:
      "Free RREF calculator. Row reduce any matrix to reduced row echelon form with optional step-by-step elimination, pivot columns, and rank.",
    keywords: ["rref calculator", "gaussian elimination calculator", "row echelon form"],
    category: "Matrix calculators",
  },
  {
    slug: "eigenvalues-eigenvectors",
    title: "Eigenvalues & Eigenvectors",
    short: "Find eigenvalues and eigenvectors of a 2×2 or 3×3 matrix.",
    description:
      "Free eigenvalue and eigenvector calculator for 2×2 and 3×3 matrices. Solves the characteristic polynomial and finds real eigenvectors from the null space.",
    keywords: ["eigenvalue calculator", "eigenvector calculator", "characteristic polynomial"],
    category: "Matrix calculators",
  },
  {
    slug: "dot-product",
    title: "Dot Product Calculator",
    short: "Compute the dot product and angle between two vectors.",
    description:
      "Free dot product calculator. Compute a·b for two vectors of equal length and the angle between them, with clear handling of mismatched dimensions.",
    keywords: ["dot product calculator", "scalar product", "angle between vectors"],
    category: "Vector calculators",
  },
  {
    slug: "cross-product",
    title: "Cross Product Calculator",
    short: "Compute the cross product of two 3D vectors.",
    description:
      "Free cross product calculator for 3D vectors. Find a×b, a vector perpendicular to both inputs, plus the parallelogram area ‖a×b‖.",
    keywords: ["cross product calculator", "vector cross product", "3d cross product"],
    category: "Vector calculators",
  },
  {
    slug: "vector-magnitude",
    title: "Vector Magnitude Calculator",
    short: "Find the length (norm) and unit vector.",
    description:
      "Free vector magnitude calculator. Compute the Euclidean norm ‖v‖ of a vector of any dimension and its corresponding unit vector.",
    keywords: ["vector magnitude calculator", "vector length", "euclidean norm", "unit vector"],
    category: "Vector calculators",
  },
  {
    slug: "vector-projection",
    title: "Vector Projection Calculator",
    short: "Project one vector onto another.",
    description:
      "Free vector projection calculator. Compute the orthogonal projection of a onto b, projᵦ a = (a·b / b·b) b, with the scalar component.",
    keywords: ["vector projection calculator", "projection of a onto b", "orthogonal projection"],
    category: "Vector calculators",
  },
  {
    slug: "linear-independence",
    title: "Linear Independence Checker",
    short: "Test whether a set of vectors is independent.",
    description:
      "Free linear independence calculator. Check whether a set of vectors is linearly independent or dependent by comparing the rank to the number of vectors.",
    keywords: ["linear independence calculator", "linearly independent vectors", "dependence test"],
    category: "Vector calculators",
  },
  {
    slug: "span-basis",
    title: "Span & Basis Helper",
    short: "Find a basis and the dimension of a span.",
    description:
      "Free span and basis calculator. Find a basis for the span of a set of vectors and the dimension of that subspace using pivot columns.",
    keywords: ["basis calculator", "span calculator", "dimension of span", "vector subspace"],
    category: "Vector calculators",
  },
];

export function getCalc(slug: string): CalcMeta | undefined {
  return CALCULATORS.find((c) => c.slug === slug);
}

export const CALC_CATEGORIES: CalcCategory[] = ["Matrix calculators", "Vector calculators"];
