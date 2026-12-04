// Chapter 1: Fundamental Concepts in Linear Algebra
import {
  determinant,
  inverse,
  linearIndependence,
  multiply,
  rank,
  rref,
  transpose,
} from "../../calculators/lib/linalg";
import type { ChapterLessons } from "./types";

export const CH1: ChapterLessons = {
  "row-reductions-and-echelon-forms": {
    summary:
      "Row reduction turns any system of linear equations into a simpler system with the same solutions. Its end result, reduced echelon form, lets you read the solutions straight off the matrix.",
    blocks: [
      {
        type: "p",
        text: "A system of linear equations can be stored as an augmented matrix: one row per equation, one column per variable, and a last column for the constants. Three row operations never change the solution set: swapping two rows, multiplying a row by a nonzero number, and adding a multiple of one row to another.",
      },
      {
        type: "definition",
        term: "Echelon form",
        text: "A matrix is in echelon form when every nonzero row is above every zero row, and each leading entry (the first nonzero entry of a row) is to the right of the leading entry in the row above it. It is in reduced echelon form when, in addition, every leading entry is $1$ and is the only nonzero entry in its column.",
      },
      {
        type: "p",
        text: "The positions of the leading entries are called pivot positions, and their columns are pivot columns. Variables that match pivot columns are basic variables. The rest are free variables, and they can take any value.",
      },
      {
        type: "example",
        title: "Solve $x + 2y = 5$ and $3x + 4y = 6$",
        steps: [
          "Write the augmented matrix $\\begin{bmatrix} 1 & 2 & 5 \\\\ 3 & 4 & 6 \\end{bmatrix}$.",
          "Replace $R_2$ with $R_2 - 3R_1$ to get $\\begin{bmatrix} 1 & 2 & 5 \\\\ 0 & -2 & -9 \\end{bmatrix}$. This is echelon form.",
          "Scale $R_2$ by $-\\tfrac{1}{2}$, then replace $R_1$ with $R_1 - 2R_2$ to get $\\begin{bmatrix} 1 & 0 & -4 \\\\ 0 & 1 & 4.5 \\end{bmatrix}$.",
          "Read off the answer: $x = -4$ and $y = 4.5$.",
        ],
      },
      {
        type: "note",
        text: "A system is inconsistent exactly when row reduction produces a row like $[\\,0 \\; 0 \\; \\cdots \\; 0 \\mid b\\,]$ with $b \\neq 0$. That row says $0 = b$.",
      },
    ],
    keyIdeas: [
      "Row operations change the matrix but never the solution set.",
      "Every matrix has exactly one reduced echelon form.",
      "Pivot columns give basic variables; the other columns give free variables.",
      "A pivot in the last (augmented) column means no solution.",
    ],
    problems: [
      {
        id: "solve-2x2",
        prompt:
          "Solve the system $x + y = 3$ and $2x - y = 0$. Enter the solution as the vector $(x, y)$.",
        answer: { kind: "vector", value: [1, 2] },
        hint: "Add the two equations to eliminate $y$.",
        solution:
          "Adding the equations gives $3x = 3$, so $x = 1$. Then $y = 3 - x = 2$.\n\nThe solution is $(x, y) = (1, 2)$.",
        verify: () => rref([[1, 1, 3], [2, -1, 0]]).rref.map((r) => r[2]),
      },
      {
        id: "pivot-count",
        prompt:
          "How many pivot columns does $\\begin{bmatrix} 1 & 2 & 3 \\\\ 2 & 4 & 6 \\\\ 1 & 0 & 1 \\end{bmatrix}$ have?",
        answer: { kind: "number", value: 2 },
        hint: "Row 2 is a multiple of row 1. Row reduce and count the leading entries.",
        solution:
          "Replace $R_2$ with $R_2 - 2R_1$, which gives a zero row. Replace $R_3$ with $R_3 - R_1$ to get $[\\,0 \\; -2 \\; -2\\,]$.\n\nAfter moving the zero row to the bottom there are leading entries in columns 1 and 2, so there are $2$ pivot columns.",
        verify: () => rank([[1, 2, 3], [2, 4, 6], [1, 0, 1]]),
      },
      {
        id: "rref-3x4",
        prompt:
          "Find the reduced echelon form of $\\begin{bmatrix} 1 & 1 & 1 & 6 \\\\ 0 & 1 & 2 & 8 \\\\ 1 & 0 & 1 & 4 \\end{bmatrix}$.",
        answer: { kind: "matrix", value: [[1, 0, 0, 1], [0, 1, 0, 2], [0, 0, 1, 3]] },
        hint: "Start with $R_3 \\leftarrow R_3 - R_1$.",
        solution:
          "$R_3 \\leftarrow R_3 - R_1$ gives $[\\,0 \\; -1 \\; 0 \\; -2\\,]$. Then $R_3 \\leftarrow R_3 + R_2$ gives $[\\,0 \\; 0 \\; 2 \\; 6\\,]$, so $R_3 \\leftarrow \\tfrac12 R_3$ gives $[\\,0 \\; 0 \\; 1 \\; 3\\,]$.\n\nClear column 3: $R_2 \\leftarrow R_2 - 2R_3$ gives $[\\,0 \\; 1 \\; 0 \\; 2\\,]$ and $R_1 \\leftarrow R_1 - R_3$ gives $[\\,1 \\; 1 \\; 0 \\; 3\\,]$. Finally $R_1 \\leftarrow R_1 - R_2$ gives $[\\,1 \\; 0 \\; 0 \\; 1\\,]$.\n\nThe result is $\\begin{bmatrix} 1 & 0 & 0 & 1 \\\\ 0 & 1 & 0 & 2 \\\\ 0 & 0 & 1 & 3 \\end{bmatrix}$.",
        verify: () => rref([[1, 1, 1, 6], [0, 1, 2, 8], [1, 0, 1, 4]]).rref,
      },
      {
        id: "inconsistent",
        prompt:
          "An augmented matrix row reduces to $\\begin{bmatrix} 1 & 3 & 2 \\\\ 0 & 0 & 5 \\end{bmatrix}$. How many solutions does the system have?",
        answer: { kind: "choice", options: ["None", "Exactly one", "Infinitely many"], correct: 0 },
        hint: "Write the second row back out as an equation.",
        solution:
          "The second row says $0x_1 + 0x_2 = 5$, which is $0 = 5$. No values of $x_1, x_2$ make that true, so the system has no solution.",
      },
      {
        id: "free-variables",
        prompt:
          "True or false: if a consistent system has a free variable, then it has infinitely many solutions.",
        answer: { kind: "choice", options: ["True", "False"], correct: 0 },
        solution:
          "True. Each value you pick for the free variable gives a different solution, and there are infinitely many values to pick from.",
      },
    ],
  },

  "vector-equations": {
    summary:
      "A vector equation asks which weights combine a list of vectors into a target vector. It is the same question as a linear system, written in terms of columns.",
    blocks: [
      {
        type: "p",
        text: "A vector in $\\mathbb{R}^n$ is a list of $n$ numbers written as a column. You add two vectors entry by entry, and you multiply a vector by a scalar by multiplying every entry. These two operations are all you need to build linear combinations.",
      },
      {
        type: "definition",
        term: "Linear combination and span",
        text: "Given vectors $\\mathbf{v}_1, \\dots, \\mathbf{v}_p$ and scalars $c_1, \\dots, c_p$, the vector $c_1\\mathbf{v}_1 + \\cdots + c_p\\mathbf{v}_p$ is a linear combination with weights $c_1, \\dots, c_p$. The span of $\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_p\\}$ is the set of all such linear combinations.",
      },
      {
        type: "p",
        text: "The vector equation $x_1\\mathbf{a}_1 + x_2\\mathbf{a}_2 + \\cdots + x_n\\mathbf{a}_n = \\mathbf{b}$ has the same solution set as the linear system whose augmented matrix is $[\\,\\mathbf{a}_1 \\; \\mathbf{a}_2 \\; \\cdots \\; \\mathbf{a}_n \\; \\mathbf{b}\\,]$. So $\\mathbf{b}$ is in the span of the $\\mathbf{a}_i$ exactly when that system is consistent.",
      },
      {
        type: "example",
        title: "Write $\\mathbf{b} = (5, 5)$ as a combination of $\\mathbf{a}_1 = (1, 2)$ and $\\mathbf{a}_2 = (3, 1)$",
        steps: [
          "Set up $x_1\\mathbf{a}_1 + x_2\\mathbf{a}_2 = \\mathbf{b}$. The augmented matrix is $\\begin{bmatrix} 1 & 3 & 5 \\\\ 2 & 1 & 5 \\end{bmatrix}$.",
          "Replace $R_2$ with $R_2 - 2R_1$ to get $\\begin{bmatrix} 1 & 3 & 5 \\\\ 0 & -5 & -5 \\end{bmatrix}$, so $x_2 = 1$.",
          "Back substitute: $x_1 + 3(1) = 5$, so $x_1 = 2$.",
          "Check: $2\\begin{bmatrix} 1 \\\\ 2 \\end{bmatrix} + 1\\begin{bmatrix} 3 \\\\ 1 \\end{bmatrix} = \\begin{bmatrix} 5 \\\\ 5 \\end{bmatrix}$. So $\\mathbf{b}$ is in $\\operatorname{Span}\\{\\mathbf{a}_1, \\mathbf{a}_2\\}$.",
        ],
      },
      {
        type: "note",
        text: "Put the vectors in as columns of the augmented matrix, not rows. Each row of the matrix is one entry position, so row $i$ says the $i$th entries of the combination must match the $i$th entry of $\\mathbf{b}$.",
      },
    ],
    keyIdeas: [
      "A linear combination is a sum of scalar multiples of vectors.",
      "The span of a set is every linear combination of its vectors.",
      "Asking whether $\\mathbf{b}$ is in a span is the same as asking whether a linear system is consistent.",
      "The zero vector is in every span, using all weights equal to $0$.",
    ],
    problems: [
      {
        id: "combo-compute",
        prompt:
          "Let $\\mathbf{u} = \\begin{bmatrix} 1 \\\\ -2 \\end{bmatrix}$ and $\\mathbf{v} = \\begin{bmatrix} 4 \\\\ 1 \\end{bmatrix}$. Compute $3\\mathbf{u} - 2\\mathbf{v}$. Enter it as (first entry, second entry).",
        answer: { kind: "vector", value: [-5, -8] },
        hint: "Scale each vector first, then subtract entry by entry.",
        solution:
          "$3\\mathbf{u} = (3, -6)$ and $2\\mathbf{v} = (8, 2)$.\n\nSubtract entry by entry: $(3 - 8, -6 - 2) = (-5, -8)$.",
        verify: () => multiply([[1, 4], [-2, 1]], [[3], [-2]]).map((r) => r[0]),
      },
      {
        id: "find-weights",
        prompt:
          "Find weights $c_1, c_2$ so that $c_1\\begin{bmatrix} 1 \\\\ 2 \\end{bmatrix} + c_2\\begin{bmatrix} 3 \\\\ 1 \\end{bmatrix} = \\begin{bmatrix} 1 \\\\ 7 \\end{bmatrix}$. Enter $(c_1, c_2)$.",
        answer: { kind: "vector", value: [4, -1] },
        hint: "Row reduce the augmented matrix $\\begin{bmatrix} 1 & 3 & 1 \\\\ 2 & 1 & 7 \\end{bmatrix}$.",
        solution:
          "The augmented matrix is $\\begin{bmatrix} 1 & 3 & 1 \\\\ 2 & 1 & 7 \\end{bmatrix}$. Replace $R_2$ with $R_2 - 2R_1$ to get $[\\,0 \\; -5 \\; 5\\,]$, so $c_2 = -1$.\n\nThen $c_1 + 3(-1) = 1$, so $c_1 = 4$.\n\nCheck: $4(1, 2) - (3, 1) = (1, 7)$. The answer is $(c_1, c_2) = (4, -1)$.",
        verify: () => rref([[1, 3, 1], [2, 1, 7]]).rref.map((r) => r[2]),
      },
      {
        id: "span-h",
        prompt:
          "Let $\\mathbf{a}_1 = \\begin{bmatrix} 1 \\\\ 0 \\\\ 2 \\end{bmatrix}$, $\\mathbf{a}_2 = \\begin{bmatrix} 0 \\\\ 1 \\\\ 1 \\end{bmatrix}$, and $\\mathbf{b} = \\begin{bmatrix} 3 \\\\ -2 \\\\ h \\end{bmatrix}$. For what value of $h$ is $\\mathbf{b}$ in $\\operatorname{Span}\\{\\mathbf{a}_1, \\mathbf{a}_2\\}$?",
        answer: { kind: "number", value: 4 },
        hint: "The first two entries force the weights. Then see what the third entry must be.",
        solution:
          "We need $x_1\\mathbf{a}_1 + x_2\\mathbf{a}_2 = \\mathbf{b}$. The first entry gives $x_1 = 3$ and the second entry gives $x_2 = -2$.\n\nThe third entry of the combination is $2x_1 + x_2 = 2(3) + (-2) = 4$. So the system is consistent only when $h = 4$.",
        verify: () => {
          const w = rref([[1, 0, 3], [0, 1, -2]]).rref.map((r) => r[2]);
          return multiply([[2, 1]], [[w[0]], [w[1]]])[0][0];
        },
      },
      {
        id: "zero-in-span",
        prompt:
          "True or false: for any vectors $\\mathbf{u}$ and $\\mathbf{v}$ in $\\mathbb{R}^n$, the zero vector is in $\\operatorname{Span}\\{\\mathbf{u}, \\mathbf{v}\\}$.",
        answer: { kind: "choice", options: ["True", "False"], correct: 0 },
        hint: "Try weights of $0$.",
        solution:
          "True. The combination $0\\mathbf{u} + 0\\mathbf{v}$ equals $\\mathbf{0}$, so the zero vector is always in the span.",
      },
      {
        id: "span-shape",
        prompt:
          "In $\\mathbb{R}^2$, what does $\\operatorname{Span}\\left\\{\\begin{bmatrix} 1 \\\\ 2 \\end{bmatrix}, \\begin{bmatrix} 2 \\\\ 4 \\end{bmatrix}\\right\\}$ look like?",
        answer: {
          kind: "choice",
          options: ["Just the origin", "A line through the origin", "All of $\\mathbb{R}^2$"],
          correct: 1,
        },
        hint: "Is one vector a multiple of the other?",
        solution:
          "The second vector is $2$ times the first. So any combination $c_1(1, 2) + c_2(2, 4)$ equals $(c_1 + 2c_2)(1, 2)$, which is a multiple of $(1, 2)$.\n\nThe span is every multiple of $(1, 2)$, which is a line through the origin.",
      },
    ],
  },

  "matrix-equation-axb": {
    summary:
      "The product $A\\mathbf{x}$ is a linear combination of the columns of $A$, using the entries of $\\mathbf{x}$ as weights. This lets you write any linear system compactly as $A\\mathbf{x} = \\mathbf{b}$.",
    blocks: [
      {
        type: "definition",
        term: "Matrix times vector",
        text: "If $A$ is an $m \\times n$ matrix with columns $\\mathbf{a}_1, \\dots, \\mathbf{a}_n$ and $\\mathbf{x}$ is in $\\mathbb{R}^n$, then $A\\mathbf{x} = x_1\\mathbf{a}_1 + x_2\\mathbf{a}_2 + \\cdots + x_n\\mathbf{a}_n$. The result is a vector in $\\mathbb{R}^m$.",
      },
      {
        type: "p",
        text: "So the matrix equation $A\\mathbf{x} = \\mathbf{b}$, the vector equation $x_1\\mathbf{a}_1 + \\cdots + x_n\\mathbf{a}_n = \\mathbf{b}$, and the system with augmented matrix $[\\,A \\; \\mathbf{b}\\,]$ all have the same solutions. You solve any of them by row reducing $[\\,A \\; \\mathbf{b}\\,]$.",
      },
      {
        type: "p",
        text: "A key theorem ties this together. For an $m \\times n$ matrix $A$, these statements are either all true or all false: $A\\mathbf{x} = \\mathbf{b}$ has a solution for every $\\mathbf{b}$ in $\\mathbb{R}^m$; the columns of $A$ span $\\mathbb{R}^m$; $A$ has a pivot position in every row.",
      },
      {
        type: "example",
        title: "Compute $A\\mathbf{x}$ for $A = \\begin{bmatrix} 1 & 2 & -1 \\\\ 0 & -5 & 3 \\end{bmatrix}$ and $\\mathbf{x} = (4, 3, 7)$",
        steps: [
          "Use the entries of $\\mathbf{x}$ as weights on the columns: $A\\mathbf{x} = 4\\begin{bmatrix} 1 \\\\ 0 \\end{bmatrix} + 3\\begin{bmatrix} 2 \\\\ -5 \\end{bmatrix} + 7\\begin{bmatrix} -1 \\\\ 3 \\end{bmatrix}$.",
          "Scale each column: $\\begin{bmatrix} 4 \\\\ 0 \\end{bmatrix} + \\begin{bmatrix} 6 \\\\ -15 \\end{bmatrix} + \\begin{bmatrix} -7 \\\\ 21 \\end{bmatrix}$.",
          "Add: $A\\mathbf{x} = \\begin{bmatrix} 3 \\\\ 6 \\end{bmatrix}$.",
          "Row by row gives the same thing: $1(4) + 2(3) - 1(7) = 3$ and $0(4) - 5(3) + 3(7) = 6$.",
        ],
      },
      {
        type: "note",
        text: "The product $A\\mathbf{x}$ is only defined when the number of columns of $A$ equals the number of entries in $\\mathbf{x}$. Also, the pivot test in the theorem uses the coefficient matrix $A$, not the augmented matrix $[\\,A \\; \\mathbf{b}\\,]$.",
      },
    ],
    keyIdeas: [
      "$A\\mathbf{x}$ is a linear combination of the columns of $A$ with weights from $\\mathbf{x}$.",
      "$A\\mathbf{x} = \\mathbf{b}$ is solved by row reducing $[\\,A \\; \\mathbf{b}\\,]$.",
      "$A\\mathbf{x} = \\mathbf{b}$ is consistent for every $\\mathbf{b}$ exactly when $A$ has a pivot in every row.",
      "An $m \\times n$ matrix times a vector in $\\mathbb{R}^n$ gives a vector in $\\mathbb{R}^m$.",
    ],
    problems: [
      {
        id: "compute-ax",
        prompt:
          "Let $A = \\begin{bmatrix} 2 & 1 \\\\ -1 & 3 \\\\ 0 & 4 \\end{bmatrix}$ and $\\mathbf{x} = \\begin{bmatrix} 3 \\\\ -2 \\end{bmatrix}$. Compute $A\\mathbf{x}$ and enter its three entries from top to bottom.",
        answer: { kind: "vector", value: [4, -9, -8] },
        hint: "Take $3$ times column 1 plus $-2$ times column 2.",
        solution:
          "$A\\mathbf{x} = 3(2, -1, 0) + (-2)(1, 3, 4) = (6, -3, 0) + (-2, -6, -8)$.\n\nAdding gives $(4, -9, -8)$.",
        verify: () => multiply([[2, 1], [-1, 3], [0, 4]], [[3], [-2]]).map((r) => r[0]),
      },
      {
        id: "solve-ax-b",
        prompt:
          "Solve $A\\mathbf{x} = \\mathbf{b}$ for $A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 5 \\end{bmatrix}$ and $\\mathbf{b} = \\begin{bmatrix} 4 \\\\ 11 \\end{bmatrix}$. Enter $\\mathbf{x}$ as $(x_1, x_2)$.",
        answer: { kind: "vector", value: [2, 1] },
        hint: "Row reduce $\\begin{bmatrix} 1 & 2 & 4 \\\\ 3 & 5 & 11 \\end{bmatrix}$.",
        solution:
          "Replace $R_2$ with $R_2 - 3R_1$ to get $[\\,0 \\; -1 \\; -1\\,]$, so $x_2 = 1$.\n\nThen $x_1 + 2(1) = 4$, so $x_1 = 2$.\n\nCheck: $2(1, 3) + 1(2, 5) = (4, 11)$. So $\\mathbf{x} = (2, 1)$.",
        verify: () => rref([[1, 2, 4], [3, 5, 11]]).rref.map((r) => r[2]),
      },
      {
        id: "pivot-rows",
        prompt:
          "How many pivot positions does $A = \\begin{bmatrix} 1 & 2 & 0 \\\\ 0 & 1 & 1 \\\\ 1 & 3 & 1 \\end{bmatrix}$ have?",
        answer: { kind: "number", value: 2 },
        hint: "Replace $R_3$ with $R_3 - R_1$ and compare it to $R_2$.",
        solution:
          "Replace $R_3$ with $R_3 - R_1$ to get $[\\,0 \\; 1 \\; 1\\,]$. That matches $R_2$, so $R_3 - R_2$ is a zero row.\n\nThe echelon form has leading entries in rows 1 and 2 only, so $A$ has $2$ pivot positions.\n\nSince row 3 has no pivot, $A\\mathbf{x} = \\mathbf{b}$ is not consistent for every $\\mathbf{b}$ in $\\mathbb{R}^3$.",
        verify: () => rank([[1, 2, 0], [0, 1, 1], [1, 3, 1]]),
      },
      {
        id: "span-fails-h",
        prompt:
          "Let $A = \\begin{bmatrix} 1 & 3 \\\\ -2 & h \\end{bmatrix}$. For which value of $h$ do the columns of $A$ fail to span $\\mathbb{R}^2$?",
        answer: { kind: "number", value: -6 },
        hint: "The columns span $\\mathbb{R}^2$ exactly when there is a pivot in both rows. Row reduce and look at row 2.",
        solution:
          "Replace $R_2$ with $R_2 + 2R_1$ to get $[\\,0 \\; h + 6\\,]$.\n\nRow 2 has a pivot unless $h + 6 = 0$. So the columns fail to span $\\mathbb{R}^2$ only when $h = -6$. In that case column 2 is $3$ times column 1.",
        verify: () => {
          // Entry (2,2) after elimination is h + 6, which is h + det(A at h = 0).
          const h = -determinant([[1, 3], [-2, 0]]);
          return rank([[1, 3], [-2, h]]) === 1 ? h : NaN;
        },
      },
      {
        id: "tall-span",
        prompt: "True or false: if $A$ is a $4 \\times 3$ matrix, then the columns of $A$ can span $\\mathbb{R}^4$.",
        answer: { kind: "choice", options: ["True", "False"], correct: 1 },
        hint: "How many pivots can a matrix with $3$ columns have?",
        solution:
          "False. Each pivot is in a different column, so $A$ has at most $3$ pivots. Spanning $\\mathbb{R}^4$ needs a pivot in all $4$ rows, so at least one row is always missing a pivot.",
      },
    ],
  },

  "solution-sets-of-linear-systems": {
    summary:
      "Solution sets of linear systems can be written in parametric vector form, which shows their shape. The solutions of $A\\mathbf{x} = \\mathbf{b}$ are the solutions of $A\\mathbf{x} = \\mathbf{0}$ shifted by one particular solution.",
    blocks: [
      {
        type: "definition",
        term: "Homogeneous system",
        text: "A system is homogeneous if it can be written $A\\mathbf{x} = \\mathbf{0}$. It always has the trivial solution $\\mathbf{x} = \\mathbf{0}$. It has a nontrivial (nonzero) solution exactly when the system has at least one free variable.",
      },
      {
        type: "p",
        text: "To write a solution set in parametric vector form, row reduce to reduced echelon form, solve for the basic variables in terms of the free ones, and then split the solution vector into a constant part plus one vector for each free variable.",
      },
      {
        type: "p",
        text: "If $A\\mathbf{x} = \\mathbf{b}$ is consistent and $\\mathbf{p}$ is one solution, then every solution has the form $\\mathbf{x} = \\mathbf{p} + \\mathbf{v}_h$, where $\\mathbf{v}_h$ is any solution of $A\\mathbf{x} = \\mathbf{0}$. Geometrically, the solution set of $A\\mathbf{x} = \\mathbf{b}$ is the solution set of $A\\mathbf{x} = \\mathbf{0}$ translated by $\\mathbf{p}$.",
      },
      {
        type: "example",
        title: "Solve $A\\mathbf{x} = \\mathbf{0}$ and $A\\mathbf{x} = \\mathbf{b}$ for $A = \\begin{bmatrix} 1 & 2 & 4 \\\\ 2 & 5 & 11 \\end{bmatrix}$, $\\mathbf{b} = (1, 3)$",
        steps: [
          "Row reduce $[\\,A \\; \\mathbf{b}\\,]$. $R_2 \\leftarrow R_2 - 2R_1$ gives $[\\,0 \\; 1 \\; 3 \\; 1\\,]$. Then $R_1 \\leftarrow R_1 - 2R_2$ gives $[\\,1 \\; 0 \\; -2 \\; -1\\,]$.",
          "So $x_1 = -1 + 2x_3$ and $x_2 = 1 - 3x_3$, with $x_3$ free.",
          "In vector form, $\\mathbf{x} = \\begin{bmatrix} -1 \\\\ 1 \\\\ 0 \\end{bmatrix} + x_3\\begin{bmatrix} 2 \\\\ -3 \\\\ 1 \\end{bmatrix}$.",
          "For $A\\mathbf{x} = \\mathbf{0}$ the last column stays zero, so $\\mathbf{x} = x_3(2, -3, 1)$. This is a line through the origin, and the solutions of $A\\mathbf{x} = \\mathbf{b}$ are the parallel line through $(-1, 1, 0)$.",
        ],
      },
      {
        type: "note",
        text: "Do not forget the free variables when you build the vector. Write $x_3 = x_3$ as its own line so the solution vector has all $n$ entries. Leaving it out gives a vector that is too short.",
      },
    ],
    keyIdeas: [
      "$A\\mathbf{x} = \\mathbf{0}$ always has the trivial solution.",
      "$A\\mathbf{x} = \\mathbf{0}$ has a nontrivial solution exactly when there is a free variable.",
      "Parametric vector form writes every solution as a fixed vector plus free variables times direction vectors.",
      "Solutions of $A\\mathbf{x} = \\mathbf{b}$ are one particular solution plus the solutions of $A\\mathbf{x} = \\mathbf{0}$.",
    ],
    problems: [
      {
        id: "count-free",
        prompt:
          "How many free variables does $A\\mathbf{x} = \\mathbf{0}$ have, where $A = \\begin{bmatrix} 1 & 2 & 0 & 1 \\\\ 2 & 4 & 1 & 3 \\\\ 3 & 6 & 1 & 4 \\end{bmatrix}$?",
        answer: { kind: "number", value: 2 },
        hint: "Free variables are the columns without pivots. Count pivots, then subtract from the number of columns.",
        solution:
          "$R_2 \\leftarrow R_2 - 2R_1$ gives $[\\,0 \\; 0 \\; 1 \\; 1\\,]$ and $R_3 \\leftarrow R_3 - 3R_1$ gives $[\\,0 \\; 0 \\; 1 \\; 1\\,]$. Then $R_3 \\leftarrow R_3 - R_2$ gives a zero row.\n\nThe pivots are in columns 1 and 3. There are $4$ columns, so there are $4 - 2 = 2$ free variables, namely $x_2$ and $x_4$.",
        verify: () => 4 - rank([[1, 2, 0, 1], [2, 4, 1, 3], [3, 6, 1, 4]]),
      },
      {
        id: "homogeneous-direction",
        prompt:
          "The solutions of $A\\mathbf{x} = \\mathbf{0}$ for $A = \\begin{bmatrix} 1 & -1 & 2 \\\\ 2 & -1 & 5 \\end{bmatrix}$ form a line $\\mathbf{x} = x_3\\mathbf{v}$. Find a direction vector $\\mathbf{v}$ and enter it as $(v_1, v_2, v_3)$. Any nonzero multiple is accepted.",
        answer: { kind: "vector", value: [-3, -1, 1], upToScale: true },
        hint: "Row reduce $A$ and solve for $x_1$ and $x_2$ in terms of $x_3$.",
        solution:
          "$R_2 \\leftarrow R_2 - 2R_1$ gives $[\\,0 \\; 1 \\; 1\\,]$. Then $R_1 \\leftarrow R_1 + R_2$ gives $[\\,1 \\; 0 \\; 3\\,]$.\n\nSo $x_1 = -3x_3$ and $x_2 = -x_3$, which means $\\mathbf{x} = x_3(-3, -1, 1)$.\n\nCheck: $-3 + 1 + 2 = 0$ and $-6 + 1 + 5 = 0$. So $\\mathbf{v} = (-3, -1, 1)$.",
        verify: () => {
          const r = rref([[1, -1, 2], [2, -1, 5]]).rref;
          return [-r[0][2], -r[1][2], 1];
        },
      },
      {
        id: "particular-solution",
        prompt:
          "With the same $A = \\begin{bmatrix} 1 & -1 & 2 \\\\ 2 & -1 & 5 \\end{bmatrix}$, solve $A\\mathbf{x} = \\begin{bmatrix} 1 \\\\ 4 \\end{bmatrix}$. Enter the solution with $x_3 = 0$ as $(x_1, x_2, x_3)$.",
        answer: { kind: "vector", value: [3, 2, 0] },
        hint: "Row reduce the augmented matrix $\\begin{bmatrix} 1 & -1 & 2 & 1 \\\\ 2 & -1 & 5 & 4 \\end{bmatrix}$.",
        solution:
          "$R_2 \\leftarrow R_2 - 2R_1$ gives $[\\,0 \\; 1 \\; 1 \\; 2\\,]$. Then $R_1 \\leftarrow R_1 + R_2$ gives $[\\,1 \\; 0 \\; 3 \\; 3\\,]$.\n\nSo $x_1 = 3 - 3x_3$ and $x_2 = 2 - x_3$. Setting $x_3 = 0$ gives $(3, 2, 0)$.\n\nThe full solution set is $\\mathbf{x} = (3, 2, 0) + x_3(-3, -1, 1)$, the line from the last problem shifted by $(3, 2, 0)$.",
        verify: () => {
          const r = rref([[1, -1, 2, 1], [2, -1, 5, 4]]).rref;
          return [r[0][3], r[1][3], 0];
        },
      },
      {
        id: "wide-homogeneous",
        prompt: "Let $A$ be a $3 \\times 5$ matrix. What can you say about the solutions of $A\\mathbf{x} = \\mathbf{0}$?",
        answer: {
          kind: "choice",
          options: [
            "It has only the trivial solution",
            "It always has a nontrivial solution",
            "It depends on the entries of $A$",
          ],
          correct: 1,
        },
        hint: "At most how many pivots can a matrix with $3$ rows have?",
        solution:
          "A $3 \\times 5$ matrix has at most $3$ pivots, one per row. With $5$ columns, at least $2$ columns have no pivot, so there are at least $2$ free variables.\n\nA free variable means a nontrivial solution, so $A\\mathbf{x} = \\mathbf{0}$ always has one.",
      },
      {
        id: "unique-from-homogeneous",
        prompt:
          "True or false: if $A\\mathbf{x} = \\mathbf{b}$ is consistent and $A\\mathbf{x} = \\mathbf{0}$ has only the trivial solution, then $A\\mathbf{x} = \\mathbf{b}$ has exactly one solution.",
        answer: { kind: "choice", options: ["True", "False"], correct: 0 },
        hint: "Every solution of $A\\mathbf{x} = \\mathbf{b}$ is $\\mathbf{p} + \\mathbf{v}_h$.",
        solution:
          "True. Every solution has the form $\\mathbf{p} + \\mathbf{v}_h$ where $\\mathbf{v}_h$ solves $A\\mathbf{x} = \\mathbf{0}$.\n\nThe only choice is $\\mathbf{v}_h = \\mathbf{0}$, so $\\mathbf{p}$ is the only solution.",
      },
    ],
  },

  "linear-independence": {
    summary:
      "A set of vectors is linearly independent when none of them is redundant, meaning no vector can be built from the others. You test it by checking whether a homogeneous system has only the trivial solution.",
    blocks: [
      {
        type: "definition",
        term: "Linear independence",
        text: "Vectors $\\mathbf{v}_1, \\dots, \\mathbf{v}_p$ are linearly independent if the equation $c_1\\mathbf{v}_1 + \\cdots + c_p\\mathbf{v}_p = \\mathbf{0}$ has only the trivial solution $c_1 = \\cdots = c_p = 0$. Otherwise they are linearly dependent, and any nontrivial solution is called a linear dependence relation.",
      },
      {
        type: "p",
        text: "Put the vectors as the columns of a matrix $A$. The columns are independent exactly when $A\\mathbf{x} = \\mathbf{0}$ has only the trivial solution, which happens exactly when every column of $A$ is a pivot column.",
      },
      {
        type: "p",
        text: "Some shortcuts save time. Two vectors are dependent exactly when one is a multiple of the other. Any set that contains the zero vector is dependent. Any set of more than $n$ vectors in $\\mathbb{R}^n$ is dependent, because the matrix has more columns than rows and so must have a free variable.",
      },
      {
        type: "example",
        title: "Test $\\mathbf{v}_1 = (1, 2, 3)$, $\\mathbf{v}_2 = (4, 5, 6)$, $\\mathbf{v}_3 = (2, 1, 0)$",
        steps: [
          "Form $A = \\begin{bmatrix} 1 & 4 & 2 \\\\ 2 & 5 & 1 \\\\ 3 & 6 & 0 \\end{bmatrix}$ and row reduce. $R_2 - 2R_1$ gives $[\\,0 \\; -3 \\; -3\\,]$ and $R_3 - 3R_1$ gives $[\\,0 \\; -6 \\; -6\\,]$.",
          "Then $R_3 - 2R_2$ is a zero row. Column 3 has no pivot, so the set is linearly dependent.",
          "Finish the reduction: the reduced echelon form has rows $[\\,1 \\; 0 \\; -2\\,]$ and $[\\,0 \\; 1 \\; 1\\,]$, so $c_1 = 2c_3$ and $c_2 = -c_3$.",
          "Take $c_3 = 1$: $2\\mathbf{v}_1 - \\mathbf{v}_2 + \\mathbf{v}_3 = (2 - 4 + 2,\\; 4 - 5 + 1,\\; 6 - 6 + 0) = \\mathbf{0}$.",
        ],
      },
      {
        type: "note",
        text: "For three or more vectors, checking that no two are multiples of each other is not enough. In the example, no vector is a multiple of another, but the set is still dependent. Always row reduce.",
      },
    ],
    keyIdeas: [
      "Independent means $c_1\\mathbf{v}_1 + \\cdots + c_p\\mathbf{v}_p = \\mathbf{0}$ forces every $c_i = 0$.",
      "The columns of $A$ are independent exactly when every column is a pivot column.",
      "A set containing $\\mathbf{0}$ is always dependent.",
      "More than $n$ vectors in $\\mathbb{R}^n$ are always dependent.",
    ],
    problems: [
      {
        id: "zero-vector-set",
        prompt:
          "Is the set $\\left\\{\\begin{bmatrix} 1 \\\\ 2 \\\\ 3 \\end{bmatrix}, \\begin{bmatrix} 0 \\\\ 0 \\\\ 0 \\end{bmatrix}, \\begin{bmatrix} 4 \\\\ 1 \\\\ 2 \\end{bmatrix}\\right\\}$ linearly independent or linearly dependent?",
        answer: { kind: "choice", options: ["Linearly independent", "Linearly dependent"], correct: 1 },
        hint: "Look for an easy nonzero weight.",
        solution:
          "Linearly dependent. Take the weights $0, 1, 0$: $0\\mathbf{v}_1 + 1\\mathbf{0} + 0\\mathbf{v}_3 = \\mathbf{0}$. Not all weights are zero, so this is a dependence relation.",
      },
      {
        id: "max-independent",
        prompt:
          "What is the largest number of linearly independent vectors you can choose from $\\begin{bmatrix} 1 \\\\ 2 \\\\ 0 \\end{bmatrix}, \\begin{bmatrix} 2 \\\\ 4 \\\\ 0 \\end{bmatrix}, \\begin{bmatrix} 0 \\\\ 1 \\\\ 1 \\end{bmatrix}, \\begin{bmatrix} 1 \\\\ 3 \\\\ 1 \\end{bmatrix}$?",
        answer: { kind: "number", value: 2 },
        hint: "Put the vectors in a matrix as columns and count the pivot columns.",
        solution:
          "The second vector is $2$ times the first, and the fourth is the first plus the third. So those two add nothing new.\n\nThe first and third vectors are not multiples of each other, so they are independent. Row reducing $\\begin{bmatrix} 1 & 2 & 0 & 1 \\\\ 2 & 4 & 1 & 3 \\\\ 0 & 0 & 1 & 1 \\end{bmatrix}$ confirms there are exactly $2$ pivot columns. The answer is $2$.",
        verify: () =>
          linearIndependence([
            [1, 2, 0],
            [2, 4, 0],
            [0, 1, 1],
            [1, 3, 1],
          ]).rank,
      },
      {
        id: "dependence-relation",
        prompt:
          "Let $\\mathbf{v}_1 = \\begin{bmatrix} 1 \\\\ 0 \\\\ 1 \\end{bmatrix}$, $\\mathbf{v}_2 = \\begin{bmatrix} 0 \\\\ 1 \\\\ 1 \\end{bmatrix}$, $\\mathbf{v}_3 = \\begin{bmatrix} 2 \\\\ 3 \\\\ 5 \\end{bmatrix}$. Find weights, not all zero, with $c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + c_3\\mathbf{v}_3 = \\mathbf{0}$. Enter $(c_1, c_2, c_3)$. Any nonzero multiple is accepted.",
        answer: { kind: "vector", value: [-2, -3, 1], upToScale: true },
        hint: "Row reduce the matrix with columns $\\mathbf{v}_1, \\mathbf{v}_2, \\mathbf{v}_3$ and set $c_3 = 1$.",
        solution:
          "Row reduce $\\begin{bmatrix} 1 & 0 & 2 \\\\ 0 & 1 & 3 \\\\ 1 & 1 & 5 \\end{bmatrix}$. $R_3 \\leftarrow R_3 - R_1 - R_2$ gives a zero row, so the reduced form has rows $[\\,1 \\; 0 \\; 2\\,]$ and $[\\,0 \\; 1 \\; 3\\,]$.\n\nSo $c_1 = -2c_3$ and $c_2 = -3c_3$. With $c_3 = 1$ the weights are $(-2, -3, 1)$.\n\nCheck: $-2(1, 0, 1) - 3(0, 1, 1) + (2, 3, 5) = (0, 0, 0)$.",
        verify: () => {
          const r = rref([[1, 0, 2], [0, 1, 3], [1, 1, 5]]).rref;
          return [-r[0][2], -r[1][2], 1];
        },
      },
      {
        id: "dependent-h",
        prompt:
          "For what value of $h$ is $\\left\\{\\begin{bmatrix} 1 \\\\ -1 \\\\ 2 \\end{bmatrix}, \\begin{bmatrix} 2 \\\\ 1 \\\\ 1 \\end{bmatrix}, \\begin{bmatrix} 4 \\\\ -1 \\\\ h \\end{bmatrix}\\right\\}$ linearly dependent?",
        answer: { kind: "number", value: 5 },
        hint: "The first two vectors are independent, so the set is dependent exactly when $\\mathbf{v}_3 = a\\mathbf{v}_1 + b\\mathbf{v}_2$. Use the first two entries to find $a$ and $b$.",
        solution:
          "The first two vectors are not multiples of each other, so the set is dependent only if $\\mathbf{v}_3 = a\\mathbf{v}_1 + b\\mathbf{v}_2$.\n\nThe first two entries give $a + 2b = 4$ and $-a + b = -1$. Adding them gives $3b = 3$, so $b = 1$ and $a = 2$.\n\nThe third entry must then be $2a + b = 2(2) + 1 = 5$. So the set is dependent when $h = 5$.",
        verify: () => {
          const r = rref([[1, 2, 4], [-1, 1, -1]]).rref;
          return multiply([[2, 1]], [[r[0][2]], [r[1][2]]])[0][0];
        },
      },
      {
        id: "four-in-r3",
        prompt: "True or false: any set of $4$ vectors in $\\mathbb{R}^3$ is linearly dependent.",
        answer: { kind: "choice", options: ["True", "False"], correct: 0 },
        hint: "Think about the $3 \\times 4$ matrix with these vectors as columns.",
        solution:
          "True. The matrix with these vectors as columns is $3 \\times 4$, so it has at most $3$ pivots. At least one column has no pivot, which gives a free variable and a nontrivial solution of $A\\mathbf{x} = \\mathbf{0}$.",
      },
    ],
  },

  "matrix-of-a-linear-transformation": {
    summary:
      "Every linear transformation from $\\mathbb{R}^n$ to $\\mathbb{R}^m$ is multiplication by a matrix. You find that matrix by seeing where the transformation sends the standard basis vectors.",
    blocks: [
      {
        type: "p",
        text: "A transformation $T$ is linear if $T(\\mathbf{u} + \\mathbf{v}) = T(\\mathbf{u}) + T(\\mathbf{v})$ and $T(c\\mathbf{u}) = cT(\\mathbf{u})$ for all vectors and scalars. Since every $\\mathbf{x}$ in $\\mathbb{R}^n$ equals $x_1\\mathbf{e}_1 + \\cdots + x_n\\mathbf{e}_n$, linearity gives $T(\\mathbf{x}) = x_1T(\\mathbf{e}_1) + \\cdots + x_nT(\\mathbf{e}_n)$.",
      },
      {
        type: "definition",
        term: "Standard matrix",
        text: "The standard matrix of a linear transformation $T: \\mathbb{R}^n \\to \\mathbb{R}^m$ is the $m \\times n$ matrix $A = [\\,T(\\mathbf{e}_1) \\; \\cdots \\; T(\\mathbf{e}_n)\\,]$. It is the unique matrix with $T(\\mathbf{x}) = A\\mathbf{x}$ for every $\\mathbf{x}$.",
      },
      {
        type: "p",
        text: "The standard matrix also answers two big questions. $T$ is one-to-one exactly when the columns of $A$ are linearly independent. $T$ maps onto $\\mathbb{R}^m$ exactly when the columns of $A$ span $\\mathbb{R}^m$.",
      },
      {
        type: "example",
        title: "Rotation by $90^\\circ$ counterclockwise in $\\mathbb{R}^2$",
        steps: [
          "Rotating $\\mathbf{e}_1 = (1, 0)$ by $90^\\circ$ gives $(0, 1)$. Rotating $\\mathbf{e}_2 = (0, 1)$ gives $(-1, 0)$.",
          "Use these as the columns: $A = \\begin{bmatrix} 0 & -1 \\\\ 1 & 0 \\end{bmatrix}$.",
          "To rotate $\\mathbf{x} = (3, 2)$, compute $A\\mathbf{x} = 3\\begin{bmatrix} 0 \\\\ 1 \\end{bmatrix} + 2\\begin{bmatrix} -1 \\\\ 0 \\end{bmatrix} = \\begin{bmatrix} -2 \\\\ 3 \\end{bmatrix}$.",
          "The columns are independent and span $\\mathbb{R}^2$, so this rotation is both one-to-one and onto.",
        ],
      },
      {
        type: "note",
        text: "Each $T(\\mathbf{e}_j)$ goes in as a column of $A$, not a row. If you write them as rows you get $A^T$, which is a different transformation in general.",
      },
    ],
    keyIdeas: [
      "A linear transformation is determined by what it does to $\\mathbf{e}_1, \\dots, \\mathbf{e}_n$.",
      "The standard matrix has $T(\\mathbf{e}_j)$ as its $j$th column.",
      "$T: \\mathbb{R}^n \\to \\mathbb{R}^m$ has an $m \\times n$ standard matrix.",
      "$T$ is one-to-one when the columns are independent and onto when they span $\\mathbb{R}^m$.",
    ],
    problems: [
      {
        id: "build-standard",
        prompt:
          "A linear transformation $T: \\mathbb{R}^2 \\to \\mathbb{R}^3$ has $T(\\mathbf{e}_1) = \\begin{bmatrix} 1 \\\\ 3 \\\\ -1 \\end{bmatrix}$ and $T(\\mathbf{e}_2) = \\begin{bmatrix} 2 \\\\ 0 \\\\ 4 \\end{bmatrix}$. Find its $3 \\times 2$ standard matrix.",
        answer: { kind: "matrix", value: [[1, 2], [3, 0], [-1, 4]] },
        hint: "The images of $\\mathbf{e}_1$ and $\\mathbf{e}_2$ are the columns.",
        solution:
          "The standard matrix is $[\\,T(\\mathbf{e}_1) \\; T(\\mathbf{e}_2)\\,]$. Put $(1, 3, -1)$ in column 1 and $(2, 0, 4)$ in column 2.\n\n$A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 0 \\\\ -1 & 4 \\end{bmatrix}$.",
        verify: () => transpose([[1, 3, -1], [2, 0, 4]]),
      },
      {
        id: "apply-t",
        prompt:
          "With the same $T$ ($T(\\mathbf{e}_1) = (1, 3, -1)$ and $T(\\mathbf{e}_2) = (2, 0, 4)$), compute $T\\left(\\begin{bmatrix} 2 \\\\ -1 \\end{bmatrix}\\right)$. Enter its three entries from top to bottom.",
        answer: { kind: "vector", value: [0, 6, -6] },
        hint: "$T(2\\mathbf{e}_1 - \\mathbf{e}_2) = 2T(\\mathbf{e}_1) - T(\\mathbf{e}_2)$.",
        solution:
          "By linearity, $T(2, -1) = 2T(\\mathbf{e}_1) - T(\\mathbf{e}_2) = (2, 6, -2) - (2, 0, 4)$.\n\nThat gives $(0, 6, -6)$.",
        verify: () => multiply(transpose([[1, 3, -1], [2, 0, 4]]), [[2], [-1]]).map((r) => r[0]),
      },
      {
        id: "rotate-then-reflect",
        prompt:
          "$T: \\mathbb{R}^2 \\to \\mathbb{R}^2$ first rotates by $90^\\circ$ counterclockwise, then reflects across the $x_1$ axis. Find its $2 \\times 2$ standard matrix.",
        answer: { kind: "matrix", value: [[0, -1], [-1, 0]] },
        hint: "Follow $\\mathbf{e}_1$ and $\\mathbf{e}_2$ through both steps. Reflecting across the $x_1$ axis flips the sign of the second entry.",
        solution:
          "Track $\\mathbf{e}_1 = (1, 0)$: rotating gives $(0, 1)$, and reflecting gives $(0, -1)$.\n\nTrack $\\mathbf{e}_2 = (0, 1)$: rotating gives $(-1, 0)$, and reflecting leaves it as $(-1, 0)$.\n\nSo $A = \\begin{bmatrix} 0 & -1 \\\\ -1 & 0 \\end{bmatrix}$. This is the reflection across the line $x_2 = -x_1$.",
        verify: () => multiply([[1, 0], [0, -1]], [[0, -1], [1, 0]]),
      },
      {
        id: "from-other-inputs",
        prompt:
          "A linear transformation $T: \\mathbb{R}^2 \\to \\mathbb{R}^2$ satisfies $T\\left(\\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix}\\right) = \\begin{bmatrix} 3 \\\\ 1 \\end{bmatrix}$ and $T\\left(\\begin{bmatrix} 1 \\\\ -1 \\end{bmatrix}\\right) = \\begin{bmatrix} 1 \\\\ 5 \\end{bmatrix}$. Find its $2 \\times 2$ standard matrix.",
        answer: { kind: "matrix", value: [[2, 1], [3, -2]] },
        hint: "Write $\\mathbf{e}_1$ and $\\mathbf{e}_2$ as combinations of $(1, 1)$ and $(1, -1)$, then use linearity.",
        solution:
          "Note that $\\mathbf{e}_1 = \\tfrac12(1, 1) + \\tfrac12(1, -1)$ and $\\mathbf{e}_2 = \\tfrac12(1, 1) - \\tfrac12(1, -1)$.\n\nSo $T(\\mathbf{e}_1) = \\tfrac12(3, 1) + \\tfrac12(1, 5) = (2, 3)$ and $T(\\mathbf{e}_2) = \\tfrac12(3, 1) - \\tfrac12(1, 5) = (1, -2)$.\n\nThe standard matrix is $\\begin{bmatrix} 2 & 1 \\\\ 3 & -2 \\end{bmatrix}$. Check: it sends $(1, 1)$ to $(3, 1)$ and $(1, -1)$ to $(1, 5)$.",
        verify: () => multiply([[3, 1], [1, 5]], inverse([[1, 1], [1, -1]])),
      },
      {
        id: "r3-to-r2-one-to-one",
        prompt: "True or false: some linear transformation $T: \\mathbb{R}^3 \\to \\mathbb{R}^2$ is one-to-one.",
        answer: { kind: "choice", options: ["True", "False"], correct: 1 },
        hint: "Can $3$ vectors in $\\mathbb{R}^2$ be linearly independent?",
        solution:
          "False. The standard matrix is $2 \\times 3$, so it has at most $2$ pivots and at least one free variable.\n\nThat means $T(\\mathbf{x}) = \\mathbf{0}$ has a nonzero solution, so two different inputs ($\\mathbf{x}$ and $\\mathbf{0}$) map to the same output. $T$ cannot be one-to-one.",
      },
    ],
  },
};
