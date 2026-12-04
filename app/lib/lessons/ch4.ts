// Chapter 4: Orthogonality, Least Squares, and Symmetric Matrices
import {
  dot,
  eigen,
  inverse,
  multiply,
  projection,
  subtract,
  transpose,
} from "../../calculators/lib/linalg";
import type { ChapterLessons } from "./types";

/** x minus its projections onto each vector in vs (one Gram-Schmidt step). */
const gsStep = (x: number[], vs: number[][]): number[] =>
  vs.reduce((acc, v) => subtract([acc], [projection(x, v).vector])[0], x);

/** Least-squares solution of Ax = b from the normal equations. */
const lsq = (a: number[][], b: number[]): number[] => {
  const at = transpose(a);
  return multiply(inverse(multiply(at, a)), multiply(at, b.map((x) => [x]))).map((r) => r[0]);
};

/** Eigenvector of a for the real eigenvalue closest to lambda. */
const eigvec = (a: number[][], lambda: number): number[] => {
  const pair = eigen(a).pairs.find((p) => Math.abs(p.value.re - lambda) < 1e-6 && p.vector);
  if (!pair || !pair.vector) throw new Error(`no eigenvector for ${lambda}`);
  return pair.vector;
};

export const CH4: ChapterLessons = {
  orthogonality: {
    summary:
      "The dot product measures length, distance, and angle in $\\mathbb{R}^n$. It lets you split any vector into a piece inside a subspace and a piece perpendicular to it.",
    blocks: [
      {
        type: "definition",
        term: "Inner product and length",
        text: "The inner product (dot product) of $\\mathbf{u}$ and $\\mathbf{v}$ in $\\mathbb{R}^n$ is $\\mathbf{u} \\cdot \\mathbf{v} = \\mathbf{u}^T\\mathbf{v} = u_1v_1 + \\cdots + u_nv_n$. The length of $\\mathbf{v}$ is $\\|\\mathbf{v}\\| = \\sqrt{\\mathbf{v} \\cdot \\mathbf{v}}$. Two vectors are orthogonal when $\\mathbf{u} \\cdot \\mathbf{v} = 0$.",
      },
      {
        type: "p",
        text: "A set of vectors is an orthogonal set when every pair of distinct vectors in it is orthogonal. An orthogonal set of nonzero vectors is always linearly independent, so it is a basis for the subspace it spans. If each vector also has length $1$, the set is orthonormal.",
      },
      {
        type: "definition",
        term: "Orthogonal projection",
        text: "The projection of $\\mathbf{y}$ onto a nonzero vector $\\mathbf{u}$ is $$\\hat{\\mathbf{y}} = \\frac{\\mathbf{y} \\cdot \\mathbf{u}}{\\mathbf{u} \\cdot \\mathbf{u}}\\,\\mathbf{u}.$$ If $\\{\\mathbf{u}_1, \\ldots, \\mathbf{u}_p\\}$ is an orthogonal basis for a subspace $W$, the projection of $\\mathbf{y}$ onto $W$ is the sum of the projections onto each $\\mathbf{u}_i$.",
      },
      {
        type: "p",
        text: "The Orthogonal Decomposition Theorem says every $\\mathbf{y}$ can be written in exactly one way as $\\mathbf{y} = \\hat{\\mathbf{y}} + \\mathbf{z}$, where $\\hat{\\mathbf{y}}$ is in $W$ and $\\mathbf{z}$ is orthogonal to every vector in $W$. The vector $\\hat{\\mathbf{y}}$ is also the point of $W$ closest to $\\mathbf{y}$.",
      },
      {
        type: "example",
        title: "Project $\\mathbf{y} = (5, 0)$ onto $\\mathbf{u} = (1, 2)$",
        steps: [
          "Compute $\\mathbf{y} \\cdot \\mathbf{u} = 5(1) + 0(2) = 5$ and $\\mathbf{u} \\cdot \\mathbf{u} = 1 + 4 = 5$.",
          "The projection is $\\hat{\\mathbf{y}} = \\tfrac{5}{5}\\mathbf{u} = (1, 2)$.",
          "The orthogonal piece is $\\mathbf{z} = \\mathbf{y} - \\hat{\\mathbf{y}} = (4, -2)$.",
          "Check: $\\mathbf{z} \\cdot \\mathbf{u} = 4 - 4 = 0$, so $\\mathbf{z}$ is orthogonal to $\\mathbf{u}$ and $\\mathbf{y} = (1,2) + (4,-2)$.",
        ],
      },
      {
        type: "note",
        text: "The projection formula for a subspace only works when the basis $\\{\\mathbf{u}_1, \\ldots, \\mathbf{u}_p\\}$ is orthogonal. If the basis is not orthogonal, adding up the separate projections gives the wrong answer. Check the dot products between basis vectors first.",
      },
    ],
    keyIdeas: [
      "$\\mathbf{u} \\cdot \\mathbf{v} = 0$ means $\\mathbf{u}$ and $\\mathbf{v}$ are orthogonal.",
      "$\\|\\mathbf{v}\\|^2 = \\mathbf{v} \\cdot \\mathbf{v}$.",
      "An orthogonal set of nonzero vectors is linearly independent.",
      "The projection of $\\mathbf{y}$ onto $\\mathbf{u}$ is $\\frac{\\mathbf{y} \\cdot \\mathbf{u}}{\\mathbf{u} \\cdot \\mathbf{u}}\\mathbf{u}$.",
      "$\\mathbf{y} = \\hat{\\mathbf{y}} + \\mathbf{z}$ with $\\hat{\\mathbf{y}}$ in $W$ and $\\mathbf{z}$ orthogonal to $W$, and $\\hat{\\mathbf{y}}$ is the closest point in $W$ to $\\mathbf{y}$.",
    ],
    problems: [
      {
        id: "dot-product",
        prompt:
          "Compute $\\mathbf{u} \\cdot \\mathbf{v}$ for $\\mathbf{u} = (1, 2, -1)$ and $\\mathbf{v} = (3, 0, 4)$.",
        answer: { kind: "number", value: -1 },
        hint: "Multiply matching entries and add.",
        solution:
          "$\\mathbf{u} \\cdot \\mathbf{v} = 1(3) + 2(0) + (-1)(4) = 3 + 0 - 4 = -1$.",
        verify: () => dot([1, 2, -1], [3, 0, 4]),
      },
      {
        id: "orthogonal-k",
        prompt:
          "Find the number $k$ that makes $(1, k, 3)$ orthogonal to $(2, -1, 1)$.",
        answer: { kind: "number", value: 5 },
        hint: "Set the dot product equal to $0$ and solve for $k$.",
        solution:
          "The dot product is $1(2) + k(-1) + 3(1) = 5 - k$.\n\nSetting $5 - k = 0$ gives $k = 5$.",
        // dot([1,0,3], b) + k * b[1] = 0, so k = dot([1,0,3], b) / -b[1]
        verify: () => {
          const b = [2, -1, 1];
          return dot([1, 0, 3], b) / -b[1];
        },
      },
      {
        id: "project-onto-line",
        prompt:
          "Find the orthogonal projection of $\\mathbf{y} = (7, 6)$ onto $\\mathbf{u} = (4, 2)$. Enter $\\hat{\\mathbf{y}}$ as $(y_1, y_2)$.",
        answer: { kind: "vector", value: [8, 4] },
        hint: "Use $\\hat{\\mathbf{y}} = \\frac{\\mathbf{y} \\cdot \\mathbf{u}}{\\mathbf{u} \\cdot \\mathbf{u}}\\mathbf{u}$.",
        solution:
          "$\\mathbf{y} \\cdot \\mathbf{u} = 28 + 12 = 40$ and $\\mathbf{u} \\cdot \\mathbf{u} = 16 + 4 = 20$.\n\nSo $\\hat{\\mathbf{y}} = \\tfrac{40}{20}\\mathbf{u} = 2(4, 2) = (8, 4)$.\n\nCheck: $\\mathbf{y} - \\hat{\\mathbf{y}} = (-1, 2)$ and $(-1, 2) \\cdot (4, 2) = 0$.",
        verify: () => projection([7, 6], [4, 2]).vector,
      },
      {
        id: "project-onto-plane",
        prompt:
          "Let $\\mathbf{u}_1 = (1, 1, 1)$, $\\mathbf{u}_2 = (1, -1, 0)$, and $W = \\text{Span}\\{\\mathbf{u}_1, \\mathbf{u}_2\\}$. Find the orthogonal projection of $\\mathbf{y} = (4, 2, 0)$ onto $W$. Enter $\\hat{\\mathbf{y}}$ as $(y_1, y_2, y_3)$.",
        answer: { kind: "vector", value: [3, 1, 2] },
        hint: "First check that $\\mathbf{u}_1 \\cdot \\mathbf{u}_2 = 0$. Then add the projections of $\\mathbf{y}$ onto $\\mathbf{u}_1$ and onto $\\mathbf{u}_2$.",
        solution:
          "$\\mathbf{u}_1 \\cdot \\mathbf{u}_2 = 1 - 1 + 0 = 0$, so the basis is orthogonal and the sum formula works.\n\n$\\frac{\\mathbf{y} \\cdot \\mathbf{u}_1}{\\mathbf{u}_1 \\cdot \\mathbf{u}_1} = \\frac{6}{3} = 2$ and $\\frac{\\mathbf{y} \\cdot \\mathbf{u}_2}{\\mathbf{u}_2 \\cdot \\mathbf{u}_2} = \\frac{2}{2} = 1$.\n\n$\\hat{\\mathbf{y}} = 2(1, 1, 1) + 1(1, -1, 0) = (3, 1, 2)$.\n\nCheck: $\\mathbf{z} = \\mathbf{y} - \\hat{\\mathbf{y}} = (1, 1, -2)$, and $\\mathbf{z} \\cdot \\mathbf{u}_1 = 0$ and $\\mathbf{z} \\cdot \\mathbf{u}_2 = 0$.",
        verify: () => {
          const y = [4, 2, 0];
          const p1 = projection(y, [1, 1, 1]).vector;
          const p2 = projection(y, [1, -1, 0]).vector;
          return p1.map((x, i) => x + p2[i]);
        },
      },
      {
        id: "orthogonal-independent",
        prompt:
          "True or false: every orthogonal set of nonzero vectors in $\\mathbb{R}^n$ is linearly independent.",
        answer: { kind: "choice", options: ["True", "False"], correct: 0 },
        hint: "Suppose $c_1\\mathbf{u}_1 + \\cdots + c_p\\mathbf{u}_p = \\mathbf{0}$ and take the dot product of both sides with $\\mathbf{u}_1$.",
        solution:
          "True. If $c_1\\mathbf{u}_1 + \\cdots + c_p\\mathbf{u}_p = \\mathbf{0}$, dot both sides with $\\mathbf{u}_i$. Every term except one is zero, which leaves $c_i(\\mathbf{u}_i \\cdot \\mathbf{u}_i) = 0$.\n\nSince $\\mathbf{u}_i \\neq \\mathbf{0}$, $\\mathbf{u}_i \\cdot \\mathbf{u}_i > 0$, so $c_i = 0$. This holds for every $i$, so the set is linearly independent.",
      },
    ],
  },

  "gram-schmidt-process": {
    summary:
      "The Gram-Schmidt process turns any basis of a subspace into an orthogonal basis of the same subspace. Writing the result as $A = QR$ gives a factorization used in least squares and numerical work.",
    blocks: [
      {
        type: "p",
        text: "Orthogonal bases make projections easy, but most bases you meet are not orthogonal. Gram-Schmidt fixes this one vector at a time. Each new vector has its projections onto the earlier vectors subtracted off, so what is left is orthogonal to all of them.",
      },
      {
        type: "definition",
        term: "Gram-Schmidt process",
        text: "Given a basis $\\{\\mathbf{x}_1, \\ldots, \\mathbf{x}_p\\}$ for $W$, set $$\\mathbf{v}_1 = \\mathbf{x}_1, \\qquad \\mathbf{v}_k = \\mathbf{x}_k - \\sum_{j<k} \\frac{\\mathbf{x}_k \\cdot \\mathbf{v}_j}{\\mathbf{v}_j \\cdot \\mathbf{v}_j}\\,\\mathbf{v}_j.$$ Then $\\{\\mathbf{v}_1, \\ldots, \\mathbf{v}_p\\}$ is an orthogonal basis for $W$. Dividing each $\\mathbf{v}_k$ by its length gives an orthonormal basis.",
      },
      {
        type: "example",
        title: "Orthogonalize $\\mathbf{x}_1 = (3, 6, 0)$ and $\\mathbf{x}_2 = (1, 2, 2)$",
        steps: [
          "Set $\\mathbf{v}_1 = \\mathbf{x}_1 = (3, 6, 0)$.",
          "Compute $\\mathbf{x}_2 \\cdot \\mathbf{v}_1 = 3 + 12 + 0 = 15$ and $\\mathbf{v}_1 \\cdot \\mathbf{v}_1 = 9 + 36 = 45$.",
          "Subtract the projection: $\\mathbf{v}_2 = (1, 2, 2) - \\tfrac{15}{45}(3, 6, 0) = (1, 2, 2) - (1, 2, 0) = (0, 0, 2)$.",
          "Check: $\\mathbf{v}_1 \\cdot \\mathbf{v}_2 = 0$. So $\\{(3, 6, 0), (0, 0, 2)\\}$ is an orthogonal basis for the same plane.",
        ],
      },
      {
        type: "definition",
        term: "QR factorization",
        text: "If $A$ is $m \\times n$ with linearly independent columns, then $A = QR$, where $Q$ is $m \\times n$ with orthonormal columns (from Gram-Schmidt on the columns of $A$) and $R$ is an $n \\times n$ upper triangular invertible matrix with positive diagonal entries. Since $Q^TQ = I$, you can find $R$ as $R = Q^TA$.",
      },
      {
        type: "note",
        text: "A common mistake is to subtract the projection of $\\mathbf{x}_k$ onto the original $\\mathbf{x}_j$ instead of onto the new $\\mathbf{v}_j$. Always project onto the vectors you have already made orthogonal.",
      },
    ],
    keyIdeas: [
      "Each $\\mathbf{v}_k$ is $\\mathbf{x}_k$ minus its projections onto $\\mathbf{v}_1, \\ldots, \\mathbf{v}_{k-1}$.",
      "Gram-Schmidt keeps the span the same at every step.",
      "Normalize at the end to get an orthonormal basis.",
      "$A = QR$ with orthonormal columns in $Q$ and $R = Q^TA$ upper triangular.",
    ],
    problems: [
      {
        id: "gs-2d",
        prompt:
          "Apply Gram-Schmidt to $\\mathbf{x}_1 = (1, 1)$ and $\\mathbf{x}_2 = (2, 0)$ without normalizing. Enter $\\mathbf{v}_2$ as $(a, b)$.",
        answer: { kind: "vector", value: [1, -1] },
        hint: "$\\mathbf{v}_1 = \\mathbf{x}_1$. Subtract the projection of $\\mathbf{x}_2$ onto $\\mathbf{v}_1$.",
        solution:
          "$\\mathbf{x}_2 \\cdot \\mathbf{v}_1 = 2$ and $\\mathbf{v}_1 \\cdot \\mathbf{v}_1 = 2$, so the coefficient is $1$.\n\n$\\mathbf{v}_2 = (2, 0) - 1(1, 1) = (1, -1)$.\n\nCheck: $(1, 1) \\cdot (1, -1) = 0$.",
        verify: () => gsStep([2, 0], [[1, 1]]),
      },
      {
        id: "gs-3d-second",
        prompt:
          "Apply Gram-Schmidt to $\\mathbf{x}_1 = (1, 1, 0)$ and $\\mathbf{x}_2 = (3, 1, 2)$ without normalizing. Enter $\\mathbf{v}_2$ as $(a, b, c)$.",
        answer: { kind: "vector", value: [1, -1, 2] },
        hint: "Compute $\\frac{\\mathbf{x}_2 \\cdot \\mathbf{v}_1}{\\mathbf{v}_1 \\cdot \\mathbf{v}_1}$ with $\\mathbf{v}_1 = \\mathbf{x}_1$.",
        solution:
          "$\\mathbf{x}_2 \\cdot \\mathbf{v}_1 = 3 + 1 + 0 = 4$ and $\\mathbf{v}_1 \\cdot \\mathbf{v}_1 = 2$, so the coefficient is $2$.\n\n$\\mathbf{v}_2 = (3, 1, 2) - 2(1, 1, 0) = (1, -1, 2)$.\n\nCheck: $(1, 1, 0) \\cdot (1, -1, 2) = 1 - 1 + 0 = 0$.",
        verify: () => gsStep([3, 1, 2], [[1, 1, 0]]),
      },
      {
        id: "gs-third-vector",
        prompt:
          "Apply Gram-Schmidt to $\\mathbf{x}_1 = (1, 1, 1)$, $\\mathbf{x}_2 = (1, 2, 3)$, $\\mathbf{x}_3 = (1, -1, 3)$ without normalizing. Enter $\\mathbf{v}_3$ as $(a, b, c)$.",
        answer: { kind: "vector", value: [1, -2, 1] },
        hint: "First find $\\mathbf{v}_2$. Then subtract from $\\mathbf{x}_3$ its projections onto both $\\mathbf{v}_1$ and $\\mathbf{v}_2$.",
        solution:
          "$\\mathbf{v}_1 = (1, 1, 1)$. For $\\mathbf{v}_2$: $\\mathbf{x}_2 \\cdot \\mathbf{v}_1 = 6$ and $\\mathbf{v}_1 \\cdot \\mathbf{v}_1 = 3$, so $\\mathbf{v}_2 = (1, 2, 3) - 2(1, 1, 1) = (-1, 0, 1)$.\n\nFor $\\mathbf{v}_3$: $\\mathbf{x}_3 \\cdot \\mathbf{v}_1 = 1 - 1 + 3 = 3$, so the first coefficient is $\\tfrac{3}{3} = 1$. Also $\\mathbf{x}_3 \\cdot \\mathbf{v}_2 = -1 + 0 + 3 = 2$ and $\\mathbf{v}_2 \\cdot \\mathbf{v}_2 = 2$, so the second coefficient is $1$.\n\n$\\mathbf{v}_3 = (1, -1, 3) - (1, 1, 1) - (-1, 0, 1) = (1, -2, 1)$.\n\nCheck: $\\mathbf{v}_3 \\cdot \\mathbf{v}_1 = 0$ and $\\mathbf{v}_3 \\cdot \\mathbf{v}_2 = -1 + 0 + 1 = 0$.",
        verify: () => {
          const v1 = [1, 1, 1];
          const v2 = gsStep([1, 2, 3], [v1]);
          return gsStep([1, -1, 3], [v1, v2]);
        },
      },
      {
        id: "qr-find-r",
        prompt:
          "Let $A = \\begin{bmatrix} 1 & 3 \\\\ 1 & 3 \\\\ 1 & 1 \\\\ 1 & 1 \\end{bmatrix}$. Gram-Schmidt on its columns gives $Q = \\frac{1}{2}\\begin{bmatrix} 1 & 1 \\\\ 1 & 1 \\\\ 1 & -1 \\\\ 1 & -1 \\end{bmatrix}$. Find the $2 \\times 2$ matrix $R$ with $A = QR$.",
        answer: { kind: "matrix", value: [[2, 4], [0, 2]] },
        hint: "The columns of $Q$ are orthonormal, so $R = Q^TA$.",
        solution:
          "Since $Q^TQ = I$, multiply $A = QR$ on the left by $Q^T$ to get $R = Q^TA$.\n\nLet $\\mathbf{q}_1 = \\tfrac12(1,1,1,1)$ and $\\mathbf{q}_2 = \\tfrac12(1,1,-1,-1)$. The entries of $R$ are dot products: $\\mathbf{q}_1 \\cdot \\mathbf{a}_1 = \\tfrac12(4) = 2$, $\\mathbf{q}_1 \\cdot \\mathbf{a}_2 = \\tfrac12(8) = 4$, $\\mathbf{q}_2 \\cdot \\mathbf{a}_1 = \\tfrac12(0) = 0$, and $\\mathbf{q}_2 \\cdot \\mathbf{a}_2 = \\tfrac12(3 + 3 - 1 - 1) = 2$.\n\nSo $R = \\begin{bmatrix} 2 & 4 \\\\ 0 & 2 \\end{bmatrix}$, which is upper triangular as expected.",
        verify: () => {
          const a = [[1, 3], [1, 3], [1, 1], [1, 1]];
          const q = [[0.5, 0.5], [0.5, 0.5], [0.5, -0.5], [0.5, -0.5]];
          return multiply(transpose(q), a);
        },
      },
      {
        id: "gs-dependent",
        prompt:
          "True or false: if you apply Gram-Schmidt to $\\mathbf{x}_1, \\mathbf{x}_2$ where $\\mathbf{x}_2$ is a multiple of $\\mathbf{x}_1$, you still get two nonzero orthogonal vectors.",
        answer: { kind: "choice", options: ["True", "False"], correct: 1 },
        hint: "What is the projection of $\\mathbf{x}_2$ onto $\\mathbf{v}_1$ when $\\mathbf{x}_2$ already lies on the line through $\\mathbf{v}_1$?",
        solution:
          "False. If $\\mathbf{x}_2 = c\\mathbf{x}_1$, then $\\mathbf{x}_2$ lies on the line spanned by $\\mathbf{v}_1$, so its projection onto $\\mathbf{v}_1$ is $\\mathbf{x}_2$ itself.\n\nThat makes $\\mathbf{v}_2 = \\mathbf{x}_2 - \\mathbf{x}_2 = \\mathbf{0}$. Gram-Schmidt needs a linearly independent starting set to produce a basis.",
      },
    ],
  },

  "least-squares": {
    summary:
      "When $A\\mathbf{x} = \\mathbf{b}$ has no solution, a least-squares solution makes $A\\mathbf{x}$ as close to $\\mathbf{b}$ as possible. You find it by solving the normal equations $A^TA\\mathbf{x} = A^T\\mathbf{b}$.",
    blocks: [
      {
        type: "p",
        text: "Real data rarely fits a model exactly, so systems like $A\\mathbf{x} = \\mathbf{b}$ with more equations than unknowns are usually inconsistent. Instead of giving up, we look for the $\\mathbf{x}$ that makes the error $\\|\\mathbf{b} - A\\mathbf{x}\\|$ as small as possible.",
      },
      {
        type: "definition",
        term: "Least-squares solution",
        text: "A least-squares solution of $A\\mathbf{x} = \\mathbf{b}$ is a vector $\\hat{\\mathbf{x}}$ with $\\|\\mathbf{b} - A\\hat{\\mathbf{x}}\\| \\le \\|\\mathbf{b} - A\\mathbf{x}\\|$ for every $\\mathbf{x}$. The least-squares solutions are exactly the solutions of the normal equations $$A^TA\\mathbf{x} = A^T\\mathbf{b}.$$",
      },
      {
        type: "p",
        text: "Why this works: $A\\hat{\\mathbf{x}}$ must be the projection of $\\mathbf{b}$ onto $\\text{Col}\\,A$, so the residual $\\mathbf{b} - A\\hat{\\mathbf{x}}$ is orthogonal to every column of $A$. That is the statement $A^T(\\mathbf{b} - A\\hat{\\mathbf{x}}) = \\mathbf{0}$. When the columns of $A$ are linearly independent, $A^TA$ is invertible and $\\hat{\\mathbf{x}} = (A^TA)^{-1}A^T\\mathbf{b}$ is the only solution.",
      },
      {
        type: "example",
        title: "Least squares for $A = \\begin{bmatrix} 4 & 0 \\\\ 0 & 2 \\\\ 1 & 1 \\end{bmatrix}$, $\\mathbf{b} = (2, 0, 11)$",
        steps: [
          "Compute $A^TA = \\begin{bmatrix} 17 & 1 \\\\ 1 & 5 \\end{bmatrix}$ and $A^T\\mathbf{b} = (8 + 11, 0 + 11) = (19, 11)$.",
          "Solve $\\begin{bmatrix} 17 & 1 \\\\ 1 & 5 \\end{bmatrix}\\hat{\\mathbf{x}} = \\begin{bmatrix} 19 \\\\ 11 \\end{bmatrix}$. The determinant is $84$, so $\\hat{\\mathbf{x}} = \\frac{1}{84}\\begin{bmatrix} 5 & -1 \\\\ -1 & 17 \\end{bmatrix}\\begin{bmatrix} 19 \\\\ 11 \\end{bmatrix} = \\frac{1}{84}\\begin{bmatrix} 84 \\\\ 168 \\end{bmatrix}$.",
          "So $\\hat{\\mathbf{x}} = (1, 2)$.",
          "Then $A\\hat{\\mathbf{x}} = (4, 4, 3)$ and the residual is $\\mathbf{b} - A\\hat{\\mathbf{x}} = (-2, -4, 8)$, which is orthogonal to both columns of $A$.",
        ],
      },
      {
        type: "note",
        text: "Do not try to solve $A\\mathbf{x} = \\mathbf{b}$ by computing $A^{-1}$. A tall matrix has no inverse. Multiply both sides by $A^T$ first so you get a square system.",
      },
    ],
    keyIdeas: [
      "Least squares minimizes $\\|\\mathbf{b} - A\\mathbf{x}\\|$.",
      "Solve the normal equations $A^TA\\mathbf{x} = A^T\\mathbf{b}$.",
      "$A\\hat{\\mathbf{x}}$ is the projection of $\\mathbf{b}$ onto $\\text{Col}\\,A$.",
      "The solution is unique exactly when the columns of $A$ are linearly independent.",
      "Fitting a line $y = \\beta_0 + \\beta_1 x$ is a least-squares problem with a column of ones in $A$.",
    ],
    problems: [
      {
        id: "ata",
        prompt:
          "Compute $A^TA$ for $A = \\begin{bmatrix} 1 & 0 \\\\ 1 & 1 \\\\ 1 & 2 \\end{bmatrix}$.",
        answer: { kind: "matrix", value: [[3, 3], [3, 5]] },
        hint: "Entry $(i, j)$ of $A^TA$ is the dot product of column $i$ and column $j$ of $A$.",
        solution:
          "Column 1 is $(1, 1, 1)$ and column 2 is $(0, 1, 2)$.\n\n$\\mathbf{a}_1 \\cdot \\mathbf{a}_1 = 3$, $\\mathbf{a}_1 \\cdot \\mathbf{a}_2 = 0 + 1 + 2 = 3$, and $\\mathbf{a}_2 \\cdot \\mathbf{a}_2 = 0 + 1 + 4 = 5$.\n\nSo $A^TA = \\begin{bmatrix} 3 & 3 \\\\ 3 & 5 \\end{bmatrix}$.",
        verify: () => {
          const a = [[1, 0], [1, 1], [1, 2]];
          return multiply(transpose(a), a);
        },
      },
      {
        id: "lsq-solution",
        prompt:
          "Find the least-squares solution of $A\\mathbf{x} = \\mathbf{b}$ for $A = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\\\ 1 & 1 \\end{bmatrix}$ and $\\mathbf{b} = (2, 1, 0)$. Enter $\\hat{\\mathbf{x}}$ as $(x_1, x_2)$.",
        answer: { kind: "vector", value: [1, 0] },
        hint: "Form $A^TA$ and $A^T\\mathbf{b}$, then solve the $2 \\times 2$ system.",
        solution:
          "$A^TA = \\begin{bmatrix} 2 & 1 \\\\ 1 & 2 \\end{bmatrix}$ and $A^T\\mathbf{b} = (2 + 0, 1 + 0) = (2, 1)$.\n\nThe determinant of $A^TA$ is $3$, so $\\hat{\\mathbf{x}} = \\frac{1}{3}\\begin{bmatrix} 2 & -1 \\\\ -1 & 2 \\end{bmatrix}\\begin{bmatrix} 2 \\\\ 1 \\end{bmatrix} = \\frac{1}{3}\\begin{bmatrix} 3 \\\\ 0 \\end{bmatrix} = \\begin{bmatrix} 1 \\\\ 0 \\end{bmatrix}$.",
        verify: () => lsq([[1, 0], [0, 1], [1, 1]], [2, 1, 0]),
      },
      {
        id: "lsq-error",
        prompt:
          "For the same $A = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\\\ 1 & 1 \\end{bmatrix}$ and $\\mathbf{b} = (2, 1, 0)$, the least-squares solution is $\\hat{\\mathbf{x}} = (1, 0)$. Find the squared error $\\|\\mathbf{b} - A\\hat{\\mathbf{x}}\\|^2$.",
        answer: { kind: "number", value: 3 },
        hint: "Compute $A\\hat{\\mathbf{x}}$, subtract it from $\\mathbf{b}$, then add the squares of the entries.",
        solution:
          "$A\\hat{\\mathbf{x}} = (1, 0, 1)$, so the residual is $\\mathbf{b} - A\\hat{\\mathbf{x}} = (1, 1, -1)$.\n\nIts squared length is $1 + 1 + 1 = 3$.\n\nCheck: the residual is orthogonal to the columns $(1, 0, 1)$ and $(0, 1, 1)$, as it should be.",
        verify: () => {
          const a = [[1, 0], [0, 1], [1, 1]];
          const b = [2, 1, 0];
          const x = lsq(a, b);
          const ax = multiply(a, x.map((v) => [v])).map((r) => r[0]);
          const r = b.map((v, i) => v - ax[i]);
          return dot(r, r);
        },
      },
      {
        id: "line-fit",
        prompt:
          "Find the least-squares line $y = \\beta_0 + \\beta_1 x$ for the points $(0, 2)$, $(1, 0)$, $(2, 4)$. Enter $(\\beta_0, \\beta_1)$.",
        answer: { kind: "vector", value: [1, 1] },
        hint: "The design matrix has rows $[\\,1 \\;\\; x_i\\,]$ and the observation vector is the list of $y$ values.",
        solution:
          "Set $X = \\begin{bmatrix} 1 & 0 \\\\ 1 & 1 \\\\ 1 & 2 \\end{bmatrix}$ and $\\mathbf{y} = (2, 0, 4)$.\n\n$X^TX = \\begin{bmatrix} 3 & 3 \\\\ 3 & 5 \\end{bmatrix}$ and $X^T\\mathbf{y} = (2 + 0 + 4, 0 + 0 + 8) = (6, 8)$.\n\nThe determinant is $6$, so $\\hat{\\boldsymbol{\\beta}} = \\frac{1}{6}\\begin{bmatrix} 5 & -3 \\\\ -3 & 3 \\end{bmatrix}\\begin{bmatrix} 6 \\\\ 8 \\end{bmatrix} = \\frac{1}{6}\\begin{bmatrix} 6 \\\\ 6 \\end{bmatrix} = \\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix}$.\n\nThe line is $y = 1 + x$.",
        verify: () => lsq([[1, 0], [1, 1], [1, 2]], [2, 0, 4]),
      },
      {
        id: "lsq-unique",
        prompt: "True or false: every system $A\\mathbf{x} = \\mathbf{b}$ has exactly one least-squares solution.",
        answer: { kind: "choice", options: ["True", "False"], correct: 1 },
        hint: "What happens to the normal equations when the columns of $A$ are linearly dependent?",
        solution:
          "False. The normal equations always have at least one solution, but the solution is unique only when the columns of $A$ are linearly independent.\n\nIf the columns are dependent, $A^TA$ is not invertible and the normal equations have a free variable, so there are infinitely many least-squares solutions.",
      },
    ],
  },

  "diagonalization-of-symmetric-matrices": {
    summary:
      "A symmetric matrix can always be diagonalized using an orthogonal matrix of eigenvectors. This result is the Spectral Theorem.",
    blocks: [
      {
        type: "p",
        text: "A matrix is symmetric when $A^T = A$. Symmetric matrices show up everywhere: $A^TA$, covariance matrices, and quadratic forms are all symmetric. Their eigenvalues and eigenvectors behave much better than those of a general matrix.",
      },
      {
        type: "definition",
        term: "Orthogonally diagonalizable",
        text: "A square matrix $A$ is orthogonally diagonalizable if $A = PDP^T$ for an orthogonal matrix $P$ (so $P^{-1} = P^T$) and a diagonal matrix $D$. The columns of $P$ are orthonormal eigenvectors of $A$ and the diagonal of $D$ holds the matching eigenvalues.",
      },
      {
        type: "definition",
        term: "The Spectral Theorem",
        text: "An $n \\times n$ matrix $A$ is orthogonally diagonalizable if and only if $A$ is symmetric. In that case all eigenvalues of $A$ are real, and eigenvectors from different eigenspaces are orthogonal.",
      },
      {
        type: "example",
        title: "Orthogonally diagonalize $A = \\begin{bmatrix} 3 & 1 \\\\ 1 & 3 \\end{bmatrix}$",
        steps: [
          "The characteristic equation is $(3 - \\lambda)^2 - 1 = 0$, so $\\lambda = 4$ or $\\lambda = 2$.",
          "For $\\lambda = 4$, $A - 4I = \\begin{bmatrix} -1 & 1 \\\\ 1 & -1 \\end{bmatrix}$ gives $\\mathbf{v}_1 = (1, 1)$. For $\\lambda = 2$, $A - 2I = \\begin{bmatrix} 1 & 1 \\\\ 1 & 1 \\end{bmatrix}$ gives $\\mathbf{v}_2 = (1, -1)$.",
          "The eigenvectors are orthogonal: $(1, 1) \\cdot (1, -1) = 0$. Normalize each one by dividing by $\\sqrt{2}$.",
          "So $P = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 1 & 1 \\\\ 1 & -1 \\end{bmatrix}$, $D = \\begin{bmatrix} 4 & 0 \\\\ 0 & 2 \\end{bmatrix}$, and $A = PDP^T$.",
        ],
      },
      {
        type: "note",
        text: "Remember to normalize the eigenvectors before putting them in $P$. With unnormalized columns, $P$ is not orthogonal, $P^{-1} \\neq P^T$, and $PDP^T$ will not equal $A$. If an eigenspace has dimension 2 or more, run Gram-Schmidt inside it first.",
      },
    ],
    keyIdeas: [
      "$A$ is orthogonally diagonalizable exactly when $A^T = A$.",
      "Symmetric matrices have only real eigenvalues.",
      "Eigenvectors for different eigenvalues of a symmetric matrix are orthogonal.",
      "Write $A = PDP^T$ with orthonormal eigenvectors as the columns of $P$.",
    ],
    problems: [
      {
        id: "largest-eigenvalue",
        prompt:
          "Find the largest eigenvalue of the symmetric matrix $A = \\begin{bmatrix} 2 & 2 \\\\ 2 & 5 \\end{bmatrix}$.",
        answer: { kind: "number", value: 6 },
        hint: "Solve $\\lambda^2 - (\\text{trace})\\lambda + \\det A = 0$.",
        solution:
          "The trace is $7$ and $\\det A = 10 - 4 = 6$, so the characteristic equation is $\\lambda^2 - 7\\lambda + 6 = 0$.\n\nThis factors as $(\\lambda - 6)(\\lambda - 1) = 0$, so the eigenvalues are $6$ and $1$. The largest is $6$.",
        verify: () => Math.max(...eigen([[2, 2], [2, 5]]).pairs.map((p) => p.value.re)),
      },
      {
        id: "eigenvector-small",
        prompt:
          "The matrix $A = \\begin{bmatrix} 2 & 2 \\\\ 2 & 5 \\end{bmatrix}$ has eigenvalues $6$ and $1$. Find an eigenvector for $\\lambda = 1$. Enter it as $(a, b)$; any nonzero multiple is accepted.",
        answer: { kind: "vector", value: [2, -1], upToScale: true },
        hint: "Row reduce $A - I$.",
        solution:
          "$A - I = \\begin{bmatrix} 1 & 2 \\\\ 2 & 4 \\end{bmatrix}$. Both rows say $x_1 + 2x_2 = 0$.\n\nTake $x_2 = -1$, so $x_1 = 2$. An eigenvector is $(2, -1)$.\n\nCheck: the eigenvector for $\\lambda = 6$ is $(1, 2)$, and $(2, -1) \\cdot (1, 2) = 0$, as the Spectral Theorem predicts.",
        verify: () => eigvec([[2, 2], [2, 5]], 1),
      },
      {
        id: "build-pdpt",
        prompt:
          "Let $P = \\frac{1}{5}\\begin{bmatrix} 3 & -4 \\\\ 4 & 3 \\end{bmatrix}$ and $D = \\begin{bmatrix} 25 & 0 \\\\ 0 & 0 \\end{bmatrix}$. Compute $A = PDP^T$.",
        answer: { kind: "matrix", value: [[9, 12], [12, 16]] },
        hint: "Only the first eigenvalue is nonzero, so $A = 25\\,\\mathbf{u}_1\\mathbf{u}_1^T$ where $\\mathbf{u}_1$ is the first column of $P$.",
        solution:
          "Write $A = \\lambda_1\\mathbf{u}_1\\mathbf{u}_1^T + \\lambda_2\\mathbf{u}_2\\mathbf{u}_2^T$. Since $\\lambda_2 = 0$, only the first term remains.\n\n$\\mathbf{u}_1 = \\tfrac15(3, 4)$, so $\\mathbf{u}_1\\mathbf{u}_1^T = \\frac{1}{25}\\begin{bmatrix} 9 & 12 \\\\ 12 & 16 \\end{bmatrix}$.\n\nMultiply by $25$: $A = \\begin{bmatrix} 9 & 12 \\\\ 12 & 16 \\end{bmatrix}$. It is symmetric, as every $PDP^T$ must be.",
        verify: () => {
          const p = [[0.6, -0.8], [0.8, 0.6]];
          const d = [[25, 0], [0, 0]];
          return multiply(multiply(p, d), transpose(p));
        },
      },
      {
        id: "eigenvector-3x3",
        prompt:
          "The symmetric matrix $A = \\begin{bmatrix} 5 & -4 & -2 \\\\ -4 & 5 & 2 \\\\ -2 & 2 & 2 \\end{bmatrix}$ has eigenvalues $10$ and $1$. Find an eigenvector for $\\lambda = 10$. Enter it as $(a, b, c)$; any nonzero multiple is accepted.",
        answer: { kind: "vector", value: [-2, 2, 1], upToScale: true },
        hint: "Row reduce $A - 10I$. Its null space is one-dimensional.",
        solution:
          "$A - 10I = \\begin{bmatrix} -5 & -4 & -2 \\\\ -4 & -5 & 2 \\\\ -2 & 2 & -8 \\end{bmatrix}$.\n\nDivide row 3 by $-2$ to get $[\\,1 \\; -1 \\; 4\\,]$ and move it to the top. Then $R_2 + 4R_1$ gives $[\\,0 \\; -9 \\; 18\\,]$ and $R_3 + 5R_1$ gives $[\\,0 \\; -9 \\; 18\\,]$. So $x_2 = 2x_3$ and $x_1 = x_2 - 4x_3 = -2x_3$.\n\nWith $x_3 = 1$, an eigenvector is $(-2, 2, 1)$.\n\nCheck: $A(-2, 2, 1) = (-10 - 8 - 2,\\; 8 + 10 + 2,\\; 4 + 4 + 2) = (-20, 20, 10) = 10(-2, 2, 1)$.",
        verify: () => eigvec([[5, -4, -2], [-4, 5, 2], [-2, 2, 2]], 10),
      },
      {
        id: "diagonalizable-vs-orthogonal",
        prompt:
          "True or false: every diagonalizable matrix is orthogonally diagonalizable.",
        answer: { kind: "choice", options: ["True", "False"], correct: 1 },
        hint: "By the Spectral Theorem, which matrices are orthogonally diagonalizable?",
        solution:
          "False. Only symmetric matrices are orthogonally diagonalizable.\n\nFor example, $\\begin{bmatrix} 1 & 1 \\\\ 0 & 2 \\end{bmatrix}$ has distinct eigenvalues $1$ and $2$, so it is diagonalizable. Its eigenvectors $(1, 0)$ and $(1, 1)$ are not orthogonal, and the matrix is not symmetric, so no orthogonal $P$ works.",
      },
    ],
  },
};
