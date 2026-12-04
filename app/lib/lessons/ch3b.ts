// Chapter 3 (part 2): Rank and Eigenvalues
import { determinant, eigen, inverse, multiply, rank, subtract, transpose } from "../../calculators/lib/linalg";
import type { ChapterLessons } from "./types";

/** A - lambda I for a square matrix A. */
const shift = (a: number[][], lambda: number): number[][] =>
  subtract(a, a.map((row, i) => row.map((_, j) => (i === j ? lambda : 0))));

/** Real parts of the engine's eigenvalues, largest first. */
const eigenvalues = (a: number[][]): number[] =>
  eigen(a)
    .pairs.map((p) => p.value.re)
    .sort((x, y) => y - x);

/** The engine's eigenvector for the eigenvalue closest to lambda. */
const eigenvectorNear = (a: number[][], lambda: number): number[] => {
  const pair = eigen(a).pairs.find((p) => Math.abs(p.value.re - lambda) < 1e-6 && p.vector);
  if (!pair || !pair.vector) throw new Error(`no eigenvector for ${lambda}`);
  return pair.vector;
};

/** A^k by repeated multiplication. */
const power = (a: number[][], k: number): number[][] => {
  let out = a;
  for (let i = 1; i < k; i++) out = multiply(out, a);
  return out;
};

export const CH3B: ChapterLessons = {
  rank: {
    summary:
      "The rank of a matrix is the dimension of its column space. The Rank Theorem ties the rank to the size of the null space, so knowing one tells you the other.",
    blocks: [
      {
        type: "p",
        text: "Every $m \\times n$ matrix $A$ has a column space $\\text{Col}\\,A$ inside $\\mathbb{R}^m$ and a null space $\\text{Nul}\\,A$ inside $\\mathbb{R}^n$. It also has a row space $\\text{Row}\\,A$, the span of its rows. Row operations do not change the row space, so the nonzero rows of an echelon form of $A$ are a basis for $\\text{Row}\\,A$.",
      },
      {
        type: "definition",
        term: "Rank",
        text: "The rank of $A$ is the dimension of the column space of $A$. It equals the number of pivot columns of $A$, and it also equals the dimension of the row space.",
      },
      {
        type: "definition",
        term: "Rank Theorem",
        text: "If $A$ has $n$ columns, then $\\text{rank}\\,A + \\dim \\text{Nul}\\,A = n$.",
      },
      {
        type: "p",
        text: "The theorem is just counting columns. Each column of $A$ is either a pivot column or a column for a free variable. Pivot columns count toward the rank, and each free variable adds one vector to the basis of $\\text{Nul}\\,A$.",
      },
      {
        type: "example",
        title: "Rank and null space of $A = \\begin{bmatrix} 1 & -2 & 3 \\\\ 2 & -4 & 7 \\\\ -1 & 2 & 1 \\end{bmatrix}$",
        steps: [
          "Replace $R_2$ with $R_2 - 2R_1$ to get $[\\,0 \\; 0 \\; 1\\,]$. Replace $R_3$ with $R_3 + R_1$ to get $[\\,0 \\; 0 \\; 4\\,]$.",
          "Replace $R_3$ with $R_3 - 4R_2$. This gives $\\begin{bmatrix} 1 & -2 & 3 \\\\ 0 & 0 & 1 \\\\ 0 & 0 & 0 \\end{bmatrix}$.",
          "The pivots are in columns 1 and 3, so $\\text{rank}\\,A = 2$.",
          "$A$ has $3$ columns, so by the Rank Theorem $\\dim \\text{Nul}\\,A = 3 - 2 = 1$. Column 2 gives the one free variable.",
        ],
      },
      {
        type: "p",
        text: "For a square $n \\times n$ matrix, the Rank Theorem adds to the Invertible Matrix Theorem. $A$ is invertible exactly when $\\text{rank}\\,A = n$, which is the same as $\\dim \\text{Nul}\\,A = 0$.",
      },
      {
        type: "note",
        text: "A basis for $\\text{Col}\\,A$ uses the pivot columns of $A$ itself, not the columns of the echelon form. Row operations change the column space, but they keep the row space. That is why the row space basis comes from the echelon form and the column space basis does not.",
      },
    ],
    keyIdeas: [
      "Rank is the number of pivot columns, which is $\\dim \\text{Col}\\,A$.",
      "$\\dim \\text{Row}\\,A = \\dim \\text{Col}\\,A$, so $A$ and $A^T$ have the same rank.",
      "Rank Theorem: $\\text{rank}\\,A + \\dim \\text{Nul}\\,A$ equals the number of columns.",
      "An $n \\times n$ matrix is invertible exactly when its rank is $n$.",
    ],
    problems: [
      {
        id: "rank-3x3",
        prompt:
          "Find the rank of $A = \\begin{bmatrix} 1 & 2 & 3 \\\\ 2 & 4 & 6 \\\\ 1 & 1 & 1 \\end{bmatrix}$.",
        answer: { kind: "number", value: 2 },
        hint: "Row 2 is twice row 1. Row reduce and count pivots.",
        solution:
          "Replace $R_2$ with $R_2 - 2R_1$ to get a zero row. Replace $R_3$ with $R_3 - R_1$ to get $[\\,0 \\; -1 \\; -2\\,]$.\n\nAfter swapping the zero row to the bottom, there are pivots in columns 1 and 2. The rank is $2$.",
        verify: () => rank([[1, 2, 3], [2, 4, 6], [1, 1, 1]]),
      },
      {
        id: "nul-dim",
        prompt:
          "Let $A = \\begin{bmatrix} 1 & 2 & 0 & 1 \\\\ 2 & 4 & 1 & 3 \\\\ 3 & 6 & 1 & 4 \\end{bmatrix}$. Find $\\dim \\text{Nul}\\,A$.",
        answer: { kind: "number", value: 2 },
        hint: "Find the rank first, then use the Rank Theorem with $n = 4$ columns.",
        solution:
          "Replace $R_2$ with $R_2 - 2R_1$ to get $[\\,0 \\; 0 \\; 1 \\; 1\\,]$. Replace $R_3$ with $R_3 - 3R_1$ to get $[\\,0 \\; 0 \\; 1 \\; 1\\,]$. Then $R_3 - R_2$ is a zero row.\n\nThe pivots are in columns 1 and 3, so $\\text{rank}\\,A = 2$.\n\nBy the Rank Theorem, $\\dim \\text{Nul}\\,A = 4 - 2 = 2$.",
        verify: () => 4 - rank([[1, 2, 0, 1], [2, 4, 1, 3], [3, 6, 1, 4]]),
      },
      {
        id: "rank-transpose",
        prompt:
          "Let $A = \\begin{bmatrix} 1 & 0 & 2 \\\\ 2 & 1 & 5 \\\\ 0 & 1 & 1 \\\\ 1 & 1 & 3 \\end{bmatrix}$. Find the rank of $A^T$.",
        answer: { kind: "number", value: 2 },
        hint: "You do not need to transpose. $A$ and $A^T$ always have the same rank.",
        solution:
          "The rank of $A^T$ is $\\dim \\text{Col}\\,A^T = \\dim \\text{Row}\\,A$, which equals $\\text{rank}\\,A$. So row reduce $A$.\n\n$R_2 - 2R_1$ gives $[\\,0 \\; 1 \\; 1\\,]$ and $R_4 - R_1$ gives $[\\,0 \\; 1 \\; 1\\,]$. Row 3 is already $[\\,0 \\; 1 \\; 1\\,]$. Subtracting the new $R_2$ from $R_3$ and $R_4$ leaves two zero rows.\n\nThere are two pivots, so $\\text{rank}\\,A^T = \\text{rank}\\,A = 2$.",
        verify: () => rank(transpose([[1, 0, 2], [2, 1, 5], [0, 1, 1], [1, 1, 3]])),
      },
      {
        id: "min-nul",
        prompt:
          "$A$ is a $4 \\times 6$ matrix. What is the smallest possible value of $\\dim \\text{Nul}\\,A$?",
        answer: { kind: "choice", options: ["0", "2", "4", "6"], correct: 1 },
        hint: "How large can the rank of a matrix with 4 rows be?",
        solution:
          "Each pivot needs its own row, so $\\text{rank}\\,A \\le 4$.\n\nBy the Rank Theorem, $\\dim \\text{Nul}\\,A = 6 - \\text{rank}\\,A \\ge 6 - 4 = 2$. The smallest possible value is $2$.",
      },
      {
        id: "nul-1-invertible",
        prompt: "True or false: a $5 \\times 5$ matrix with $\\dim \\text{Nul}\\,A = 1$ can be invertible.",
        answer: { kind: "choice", options: ["True", "False"], correct: 1 },
        hint: "Use the Rank Theorem to find the rank.",
        solution:
          "False. By the Rank Theorem, $\\text{rank}\\,A = 5 - 1 = 4$. An invertible $5 \\times 5$ matrix must have rank $5$.\n\nAnother way to see it: a nonzero vector in $\\text{Nul}\\,A$ means $A\\mathbf{x} = \\mathbf{0}$ has a nontrivial solution, so $A$ is not invertible.",
      },
    ],
  },

  "eigenvectors-and-eigenvalues": {
    summary:
      "An eigenvector of a square matrix is a nonzero vector that the matrix only stretches or flips. The stretch factor is its eigenvalue.",
    blocks: [
      {
        type: "p",
        text: "Most vectors change direction when you multiply them by a matrix. A few special vectors stay on the same line through the origin. These vectors explain a lot about what the matrix does, especially when you apply it many times.",
      },
      {
        type: "definition",
        term: "Eigenvector and eigenvalue",
        text: "Let $A$ be $n \\times n$. A nonzero vector $\\mathbf{x}$ is an eigenvector of $A$ if $A\\mathbf{x} = \\lambda \\mathbf{x}$ for some scalar $\\lambda$. The scalar $\\lambda$ is the eigenvalue that goes with $\\mathbf{x}$.",
      },
      {
        type: "p",
        text: "The equation $A\\mathbf{x} = \\lambda\\mathbf{x}$ is the same as $(A - \\lambda I)\\mathbf{x} = \\mathbf{0}$. So $\\lambda$ is an eigenvalue exactly when this system has a nontrivial solution. The set of all solutions is $\\text{Nul}(A - \\lambda I)$, called the eigenspace of $\\lambda$. It holds every eigenvector for $\\lambda$ plus the zero vector.",
      },
      {
        type: "example",
        title: "Show that $7$ is an eigenvalue of $A = \\begin{bmatrix} 1 & 6 \\\\ 5 & 2 \\end{bmatrix}$ and find an eigenvector",
        steps: [
          "Compute $A - 7I = \\begin{bmatrix} -6 & 6 \\\\ 5 & -5 \\end{bmatrix}$.",
          "Row reduce: $\\begin{bmatrix} 1 & -1 \\\\ 0 & 0 \\end{bmatrix}$. There is a free variable, so $(A - 7I)\\mathbf{x} = \\mathbf{0}$ has nontrivial solutions and $7$ is an eigenvalue.",
          "The reduced system says $x_1 = x_2$. Take $x_2 = 1$ to get $\\mathbf{x} = \\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix}$.",
          "Check: $A\\mathbf{x} = \\begin{bmatrix} 1 + 6 \\\\ 5 + 2 \\end{bmatrix} = \\begin{bmatrix} 7 \\\\ 7 \\end{bmatrix} = 7\\mathbf{x}$.",
        ],
      },
      {
        type: "p",
        text: "For a triangular matrix the eigenvalues are the entries on the main diagonal. Also, $0$ is an eigenvalue of $A$ exactly when $A\\mathbf{x} = \\mathbf{0}$ has a nontrivial solution, which means $A$ is not invertible.",
      },
      {
        type: "note",
        text: "An eigenvector can never be the zero vector, because $A\\mathbf{0} = \\lambda\\mathbf{0}$ for every $\\lambda$. An eigenvalue, on the other hand, can be $0$. Also, any nonzero multiple of an eigenvector is another eigenvector for the same eigenvalue.",
      },
    ],
    keyIdeas: [
      "$A\\mathbf{x} = \\lambda\\mathbf{x}$ with $\\mathbf{x} \\neq \\mathbf{0}$ defines an eigenvector and eigenvalue.",
      "To find eigenvectors for $\\lambda$, solve $(A - \\lambda I)\\mathbf{x} = \\mathbf{0}$.",
      "The eigenspace of $\\lambda$ is $\\text{Nul}(A - \\lambda I)$.",
      "A triangular matrix has its diagonal entries as eigenvalues.",
      "$0$ is an eigenvalue exactly when $A$ is not invertible.",
    ],
    problems: [
      {
        id: "check-eigenvector",
        prompt:
          "Let $A = \\begin{bmatrix} 3 & 1 \\\\ 1 & 3 \\end{bmatrix}$ and $\\mathbf{v} = \\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix}$. Then $\\mathbf{v}$ is an eigenvector of $A$. What is its eigenvalue?",
        answer: { kind: "number", value: 4 },
        hint: "Compute $A\\mathbf{v}$ and compare it to $\\mathbf{v}$.",
        solution:
          "$A\\mathbf{v} = \\begin{bmatrix} 3 + 1 \\\\ 1 + 3 \\end{bmatrix} = \\begin{bmatrix} 4 \\\\ 4 \\end{bmatrix} = 4\\mathbf{v}$.\n\nSo the eigenvalue is $4$.",
        verify: () => multiply([[3, 1], [1, 3]], [[1], [1]])[0][0] / 1,
      },
      {
        id: "triangular-largest",
        prompt:
          "What is the largest eigenvalue of $A = \\begin{bmatrix} 2 & 5 & 1 \\\\ 0 & -1 & 4 \\\\ 0 & 0 & 3 \\end{bmatrix}$?",
        answer: { kind: "number", value: 3 },
        hint: "The matrix is upper triangular.",
        solution:
          "For a triangular matrix, the eigenvalues are the diagonal entries. Here they are $2$, $-1$, and $3$.\n\nThe largest is $3$.",
        verify: () => eigenvalues([[2, 5, 1], [0, -1, 4], [0, 0, 3]])[0],
      },
      {
        id: "find-eigenvector",
        prompt:
          "The matrix $A = \\begin{bmatrix} 1 & 2 \\\\ 4 & 3 \\end{bmatrix}$ has eigenvalue $\\lambda = 5$. Find an eigenvector for $\\lambda = 5$. Enter it as $(x_1, x_2)$. Any nonzero multiple is accepted.",
        answer: { kind: "vector", value: [1, 2], upToScale: true },
        hint: "Solve $(A - 5I)\\mathbf{x} = \\mathbf{0}$.",
        solution:
          "$A - 5I = \\begin{bmatrix} -4 & 2 \\\\ 4 & -2 \\end{bmatrix}$. Row 2 is $-1$ times row 1, so the system is just $-4x_1 + 2x_2 = 0$, or $x_2 = 2x_1$.\n\nTake $x_1 = 1$ to get $\\mathbf{x} = (1, 2)$.\n\nCheck: $A\\mathbf{x} = (1 + 4, 4 + 6) = (5, 10) = 5\\mathbf{x}$.",
        verify: () => eigenvectorNear([[1, 2], [4, 3]], 5),
      },
      {
        id: "eigenspace-dim",
        prompt:
          "Let $A = \\begin{bmatrix} 3 & 0 & 0 \\\\ 0 & 3 & 1 \\\\ 0 & 0 & 3 \\end{bmatrix}$. What is the dimension of the eigenspace for $\\lambda = 3$?",
        answer: { kind: "number", value: 2 },
        hint: "The eigenspace is $\\text{Nul}(A - 3I)$. Use the Rank Theorem.",
        solution:
          "$A - 3I = \\begin{bmatrix} 0 & 0 & 0 \\\\ 0 & 0 & 1 \\\\ 0 & 0 & 0 \\end{bmatrix}$. This matrix has one pivot, so its rank is $1$.\n\nBy the Rank Theorem, $\\dim \\text{Nul}(A - 3I) = 3 - 1 = 2$. The eigenspace is two dimensional. A basis is $(1, 0, 0)$ and $(0, 1, 0)$.",
        verify: () => 3 - rank(shift([[3, 0, 0], [0, 3, 1], [0, 0, 3]], 3)),
      },
      {
        id: "zero-eigenvalue",
        prompt: "True or false: $0$ is an eigenvalue of $A$ if and only if $A$ is not invertible.",
        answer: { kind: "choice", options: ["True", "False"], correct: 0 },
        hint: "What does $A\\mathbf{x} = 0\\mathbf{x}$ say?",
        solution:
          "True. $0$ is an eigenvalue exactly when $A\\mathbf{x} = \\mathbf{0}$ has a nonzero solution.\n\nBy the Invertible Matrix Theorem, that happens exactly when $A$ is not invertible.",
      },
    ],
  },

  "the-characteristic-equation": {
    summary:
      "The characteristic equation $\\det(A - \\lambda I) = 0$ turns the search for eigenvalues into finding the roots of a polynomial.",
    blocks: [
      {
        type: "p",
        text: "A scalar $\\lambda$ is an eigenvalue of $A$ when $A - \\lambda I$ is not invertible. A square matrix is not invertible exactly when its determinant is $0$. Putting these together gives a test you can actually compute.",
      },
      {
        type: "definition",
        term: "Characteristic equation",
        text: "For an $n \\times n$ matrix $A$, the characteristic polynomial is $\\det(A - \\lambda I)$, a polynomial of degree $n$ in $\\lambda$. The eigenvalues of $A$ are exactly the roots of the characteristic equation $\\det(A - \\lambda I) = 0$.",
      },
      {
        type: "p",
        text: "The algebraic multiplicity of an eigenvalue is the number of times it appears as a root. For example, $(\\lambda - 4)^2(\\lambda - 1)$ has $\\lambda = 4$ with multiplicity $2$. Two useful checks: the sum of the eigenvalues (with multiplicity) is the trace of $A$, and their product is $\\det A$.",
      },
      {
        type: "example",
        title: "Find the eigenvalues of $A = \\begin{bmatrix} 2 & 3 \\\\ 3 & -6 \\end{bmatrix}$",
        steps: [
          "Write $A - \\lambda I = \\begin{bmatrix} 2 - \\lambda & 3 \\\\ 3 & -6 - \\lambda \\end{bmatrix}$.",
          "Take the determinant: $(2 - \\lambda)(-6 - \\lambda) - 9 = \\lambda^2 + 4\\lambda - 12 - 9 = \\lambda^2 + 4\\lambda - 21$.",
          "Factor: $\\lambda^2 + 4\\lambda - 21 = (\\lambda + 7)(\\lambda - 3)$.",
          "The eigenvalues are $\\lambda = 3$ and $\\lambda = -7$. Check: $3 + (-7) = -4$ is the trace, and $3 \\cdot (-7) = -21$ is $\\det A$.",
        ],
      },
      {
        type: "definition",
        term: "Similar matrices",
        text: "$A$ and $B$ are similar if $B = P^{-1}AP$ for some invertible $P$. Similar matrices have the same characteristic polynomial, so they have the same eigenvalues with the same multiplicities.",
      },
      {
        type: "note",
        text: "Do not row reduce $A$ and then read eigenvalues off the diagonal. Row operations change the eigenvalues. Use $\\det(A - \\lambda I)$ on the original matrix, and only read eigenvalues off the diagonal when $A$ itself is triangular.",
      },
    ],
    keyIdeas: [
      "$\\lambda$ is an eigenvalue exactly when $\\det(A - \\lambda I) = 0$.",
      "The characteristic polynomial of an $n \\times n$ matrix has degree $n$.",
      "Sum of eigenvalues equals the trace; product equals the determinant.",
      "Similar matrices share the same eigenvalues, but usually not the same eigenvectors.",
    ],
    problems: [
      {
        id: "largest-2x2",
        prompt:
          "Find the largest eigenvalue of $A = \\begin{bmatrix} 5 & 2 \\\\ 2 & 2 \\end{bmatrix}$.",
        answer: { kind: "number", value: 6 },
        hint: "Expand $\\det(A - \\lambda I)$ and factor the quadratic.",
        solution:
          "$\\det(A - \\lambda I) = (5 - \\lambda)(2 - \\lambda) - 4 = \\lambda^2 - 7\\lambda + 10 - 4 = \\lambda^2 - 7\\lambda + 6$.\n\nThis factors as $(\\lambda - 1)(\\lambda - 6)$, so the eigenvalues are $1$ and $6$.\n\nThe largest is $6$.",
        verify: () => eigenvalues([[5, 2], [2, 2]])[0],
      },
      {
        id: "char-poly-coeffs",
        prompt:
          "Write the characteristic polynomial of $A = \\begin{bmatrix} 4 & 1 \\\\ 2 & 3 \\end{bmatrix}$ as $\\lambda^2 + b\\lambda + c$. Enter the vector $(b, c)$.",
        answer: { kind: "vector", value: [-7, 10] },
        hint: "For a $2 \\times 2$ matrix the polynomial is $\\lambda^2 - (\\text{trace})\\lambda + \\det A$.",
        solution:
          "$\\det(A - \\lambda I) = (4 - \\lambda)(3 - \\lambda) - 2 = \\lambda^2 - 7\\lambda + 12 - 2 = \\lambda^2 - 7\\lambda + 10$.\n\nSo $b = -7$ and $c = 10$. This matches the shortcut: the trace is $7$ and $\\det A = 10$.",
        // p(0) = det A gives c; p(1) = det(A - I) = 1 + b + c gives b.
        verify: () => {
          const A = [[4, 1], [2, 3]];
          const c = determinant(A);
          const b = determinant(shift(A, 1)) - 1 - c;
          return [b, c];
        },
      },
      {
        id: "product-3x3",
        prompt:
          "Find the product of the eigenvalues of $A = \\begin{bmatrix} 1 & 2 & 0 \\\\ 0 & 3 & 0 \\\\ 2 & -4 & 2 \\end{bmatrix}$.",
        answer: { kind: "number", value: 6 },
        hint: "Expand $\\det(A - \\lambda I)$ down the third column.",
        solution:
          "The third column of $A - \\lambda I$ has only one nonzero entry, $2 - \\lambda$, in position $(3, 3)$. Expanding down that column gives $\\det(A - \\lambda I) = (2 - \\lambda)\\det\\begin{bmatrix} 1 - \\lambda & 2 \\\\ 0 & 3 - \\lambda \\end{bmatrix} = (2 - \\lambda)(1 - \\lambda)(3 - \\lambda)$.\n\nThe eigenvalues are $1$, $2$, and $3$, and their product is $6$.\n\nCheck: the product of the eigenvalues should equal $\\det A$, which is the polynomial at $\\lambda = 0$: $2 \\cdot 1 \\cdot 3 = 6$.",
        verify: () => eigenvalues([[1, 2, 0], [0, 3, 0], [2, -4, 2]]).reduce((p, x) => p * x, 1),
      },
      {
        id: "multiplicity",
        prompt:
          "Let $A = \\begin{bmatrix} 4 & 0 & 0 \\\\ 1 & 4 & 0 \\\\ 0 & 2 & 1 \\end{bmatrix}$. What is the algebraic multiplicity of the eigenvalue $\\lambda = 4$?",
        answer: { kind: "number", value: 2 },
        hint: "$A$ is lower triangular, so $\\det(A - \\lambda I)$ is the product of the diagonal entries of $A - \\lambda I$.",
        solution:
          "$A - \\lambda I$ is lower triangular, so $\\det(A - \\lambda I) = (4 - \\lambda)(4 - \\lambda)(1 - \\lambda) = (\\lambda - 4)^2(1 - \\lambda)$.\n\nThe factor $(\\lambda - 4)$ appears twice, so $\\lambda = 4$ has algebraic multiplicity $2$.",
        verify: () =>
          eigenvalues([[4, 0, 0], [1, 4, 0], [0, 2, 1]]).filter((x) => Math.abs(x - 4) < 1e-4).length,
      },
      {
        id: "similar-share",
        prompt: "Suppose $B = P^{-1}AP$ for an invertible matrix $P$. Which statement is always true?",
        answer: {
          kind: "choice",
          options: [
            "$A$ and $B$ have the same eigenvalues",
            "$A$ and $B$ have the same eigenvectors",
            "$A$ and $B$ are equal",
          ],
          correct: 0,
        },
        hint: "Compare $\\det(B - \\lambda I)$ with $\\det(A - \\lambda I)$.",
        solution:
          "$B - \\lambda I = P^{-1}AP - \\lambda P^{-1}P = P^{-1}(A - \\lambda I)P$. Taking determinants, $\\det(B - \\lambda I) = \\det(P^{-1})\\det(A - \\lambda I)\\det(P) = \\det(A - \\lambda I)$.\n\nSo $A$ and $B$ have the same characteristic polynomial and the same eigenvalues. Their eigenvectors are usually different: if $A\\mathbf{x} = \\lambda\\mathbf{x}$, then the eigenvector of $B$ is $P^{-1}\\mathbf{x}$.",
      },
    ],
  },

  diagonalization: {
    summary:
      "A matrix is diagonalizable when it can be written as $A = PDP^{-1}$ with $D$ diagonal. This makes powers of $A$ easy to compute.",
    blocks: [
      {
        type: "p",
        text: "Powers of a diagonal matrix are easy: just raise each diagonal entry to the power. If $A = PDP^{-1}$, then $A^k = PD^kP^{-1}$, because each inner $P^{-1}P$ cancels. So the goal is to find a good $P$ and $D$.",
      },
      {
        type: "definition",
        term: "Diagonalizable",
        text: "An $n \\times n$ matrix $A$ is diagonalizable if $A = PDP^{-1}$ for some invertible $P$ and diagonal $D$. This happens exactly when $A$ has $n$ linearly independent eigenvectors. In that case the columns of $P$ are the eigenvectors, and the diagonal entries of $D$ are the matching eigenvalues in the same order.",
      },
      {
        type: "p",
        text: "If $A$ has $n$ distinct eigenvalues, it is diagonalizable. If some eigenvalues repeat, check the eigenspaces. $A$ is diagonalizable exactly when the eigenspace dimensions add up to $n$, which means each eigenspace dimension equals the algebraic multiplicity of its eigenvalue.",
      },
      {
        type: "example",
        title: "Diagonalize $A = \\begin{bmatrix} 7 & 2 \\\\ -4 & 1 \\end{bmatrix}$ and find $A^2$",
        steps: [
          "Characteristic polynomial: $(7 - \\lambda)(1 - \\lambda) + 8 = \\lambda^2 - 8\\lambda + 15 = (\\lambda - 5)(\\lambda - 3)$. The eigenvalues are $5$ and $3$.",
          "For $\\lambda = 5$: $A - 5I = \\begin{bmatrix} 2 & 2 \\\\ -4 & -4 \\end{bmatrix}$, so $x_2 = -x_1$ and an eigenvector is $(1, -1)$. For $\\lambda = 3$: $A - 3I = \\begin{bmatrix} 4 & 2 \\\\ -4 & -2 \\end{bmatrix}$, so $x_2 = -2x_1$ and an eigenvector is $(1, -2)$.",
          "Set $P = \\begin{bmatrix} 1 & 1 \\\\ -1 & -2 \\end{bmatrix}$ and $D = \\begin{bmatrix} 5 & 0 \\\\ 0 & 3 \\end{bmatrix}$. Then $\\det P = -1$ and $P^{-1} = \\begin{bmatrix} 2 & 1 \\\\ -1 & -1 \\end{bmatrix}$.",
          "$A^2 = PD^2P^{-1} = \\begin{bmatrix} 1 & 1 \\\\ -1 & -2 \\end{bmatrix}\\begin{bmatrix} 25 & 0 \\\\ 0 & 9 \\end{bmatrix}\\begin{bmatrix} 2 & 1 \\\\ -1 & -1 \\end{bmatrix} = \\begin{bmatrix} 41 & 16 \\\\ -32 & -7 \\end{bmatrix}$. Multiplying $A$ by itself gives the same result.",
        ],
      },
      {
        type: "note",
        text: "Diagonalizable and invertible are different ideas. A matrix with eigenvalue $0$ can be diagonalizable but not invertible, and $\\begin{bmatrix} 1 & 1 \\\\ 0 & 1 \\end{bmatrix}$ is invertible but not diagonalizable. Also make sure the order of the eigenvectors in $P$ matches the order of the eigenvalues in $D$.",
      },
    ],
    keyIdeas: [
      "$A = PDP^{-1}$ needs $n$ linearly independent eigenvectors as the columns of $P$.",
      "$n$ distinct eigenvalues guarantee that $A$ is diagonalizable.",
      "With repeated eigenvalues, compare each eigenspace dimension with the multiplicity.",
      "Once $A = PDP^{-1}$, $A^k = PD^kP^{-1}$.",
    ],
    problems: [
      {
        id: "distinct-eigenvalues",
        prompt: "A $3 \\times 3$ matrix $A$ has eigenvalues $1$, $4$, and $6$. Must $A$ be diagonalizable?",
        answer: { kind: "choice", options: ["Yes", "No", "Not enough information"], correct: 0 },
        hint: "How many distinct eigenvalues are there, compared with $n$?",
        solution:
          "Yes. Eigenvectors for distinct eigenvalues are linearly independent. Three distinct eigenvalues give three linearly independent eigenvectors in $\\mathbb{R}^3$, so $A$ is diagonalizable.",
      },
      {
        id: "build-a",
        prompt:
          "Let $P = \\begin{bmatrix} 1 & 1 \\\\ 1 & 2 \\end{bmatrix}$ and $D = \\begin{bmatrix} 2 & 0 \\\\ 0 & 3 \\end{bmatrix}$. Find $A = PDP^{-1}$.",
        answer: { kind: "matrix", value: [[1, 1], [-2, 4]] },
        hint: "$\\det P = 1$, so $P^{-1} = \\begin{bmatrix} 2 & -1 \\\\ -1 & 1 \\end{bmatrix}$.",
        solution:
          "$\\det P = 2 - 1 = 1$, so $P^{-1} = \\begin{bmatrix} 2 & -1 \\\\ -1 & 1 \\end{bmatrix}$.\n\n$PD = \\begin{bmatrix} 2 & 3 \\\\ 2 & 6 \\end{bmatrix}$, since each column of $P$ is scaled by its eigenvalue.\n\n$A = (PD)P^{-1} = \\begin{bmatrix} 4 - 3 & -2 + 3 \\\\ 4 - 6 & -2 + 6 \\end{bmatrix} = \\begin{bmatrix} 1 & 1 \\\\ -2 & 4 \\end{bmatrix}$.\n\nCheck: the trace is $5 = 2 + 3$ and the determinant is $4 + 2 = 6 = 2 \\cdot 3$.",
        verify: () => {
          const P = [[1, 1], [1, 2]];
          const D = [[2, 0], [0, 3]];
          return multiply(multiply(P, D), inverse(P));
        },
      },
      {
        id: "eigenspace-defect",
        prompt:
          "Let $A = \\begin{bmatrix} 2 & 0 & 0 \\\\ 1 & 2 & 0 \\\\ 0 & 0 & 3 \\end{bmatrix}$. The eigenvalue $\\lambda = 2$ has algebraic multiplicity $2$. What is the dimension of its eigenspace?",
        answer: { kind: "number", value: 1 },
        hint: "Find the rank of $A - 2I$ and use the Rank Theorem.",
        solution:
          "$A - 2I = \\begin{bmatrix} 0 & 0 & 0 \\\\ 1 & 0 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}$. It has pivots in columns 1 and 3, so its rank is $2$.\n\nThe eigenspace has dimension $3 - 2 = 1$. That is less than the multiplicity $2$, so the eigenspaces only give $1 + 1 = 2$ independent eigenvectors, and $A$ is not diagonalizable.",
        verify: () => 3 - rank(shift([[2, 0, 0], [1, 2, 0], [0, 0, 3]], 2)),
      },
      {
        id: "power-a5",
        prompt:
          "Let $A = \\begin{bmatrix} 4 & -3 \\\\ 2 & -1 \\end{bmatrix}$. Diagonalize $A$ and use it to find $A^5$.",
        answer: { kind: "matrix", value: [[94, -93], [62, -61]] },
        hint: "The eigenvalues are $1$ and $2$. Find an eigenvector for each, then use $A^5 = PD^5P^{-1}$.",
        solution:
          "$\\det(A - \\lambda I) = (4 - \\lambda)(-1 - \\lambda) + 6 = \\lambda^2 - 3\\lambda + 2 = (\\lambda - 1)(\\lambda - 2)$.\n\nFor $\\lambda = 2$: $A - 2I = \\begin{bmatrix} 2 & -3 \\\\ 2 & -3 \\end{bmatrix}$, so an eigenvector is $(3, 2)$. For $\\lambda = 1$: $A - I = \\begin{bmatrix} 3 & -3 \\\\ 2 & -2 \\end{bmatrix}$, so an eigenvector is $(1, 1)$.\n\nTake $P = \\begin{bmatrix} 3 & 1 \\\\ 2 & 1 \\end{bmatrix}$ and $D = \\begin{bmatrix} 2 & 0 \\\\ 0 & 1 \\end{bmatrix}$. Then $\\det P = 1$ and $P^{-1} = \\begin{bmatrix} 1 & -1 \\\\ -2 & 3 \\end{bmatrix}$.\n\n$PD^5 = \\begin{bmatrix} 96 & 1 \\\\ 64 & 1 \\end{bmatrix}$, so $A^5 = \\begin{bmatrix} 96 & 1 \\\\ 64 & 1 \\end{bmatrix}\\begin{bmatrix} 1 & -1 \\\\ -2 & 3 \\end{bmatrix} = \\begin{bmatrix} 94 & -93 \\\\ 62 & -61 \\end{bmatrix}$.",
        verify: () => power([[4, -3], [2, -1]], 5),
      },
      {
        id: "diag-implies-invertible",
        prompt: "True or false: if $A$ is diagonalizable, then $A$ is invertible.",
        answer: { kind: "choice", options: ["True", "False"], correct: 1 },
        hint: "Think about a diagonal matrix with a $0$ on the diagonal.",
        solution:
          "False. The matrix $\\begin{bmatrix} 1 & 0 \\\\ 0 & 0 \\end{bmatrix}$ is already diagonal, so it is diagonalizable with $P = I$. But it has eigenvalue $0$, so it is not invertible.\n\nDiagonalizable depends on having enough eigenvectors. Invertible depends on whether $0$ is an eigenvalue.",
      },
    ],
  },
};
