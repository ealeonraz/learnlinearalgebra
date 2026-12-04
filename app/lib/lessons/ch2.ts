// Chapter 2: Matrices and Determinants
import { add, determinant, inverse, multiply, rank, rref, transpose } from "../../calculators/lib/linalg";
import type { ChapterLessons } from "./types";

const zeros = (r: number, c: number) => Array.from({ length: r }, () => new Array(c).fill(0));

export const CH2: ChapterLessons = {
  "matrix-operations": {
    summary:
      "Matrices can be added, scaled, multiplied, and transposed. Matrix multiplication is the most important of these, because it describes doing one linear transformation after another.",
    blocks: [
      {
        type: "p",
        text: "Two matrices of the same size are added entry by entry. Multiplying a matrix by a scalar $c$ multiplies every entry by $c$. These operations follow the usual rules of arithmetic, such as $A + B = B + A$.",
      },
      {
        type: "definition",
        term: "Matrix product",
        text: "If $A$ is $m \\times n$ and $B$ is $n \\times p$, then $AB$ is the $m \\times p$ matrix whose $(i, j)$ entry is the dot product of row $i$ of $A$ with column $j$ of $B$. The product is only defined when the number of columns of $A$ equals the number of rows of $B$.",
      },
      {
        type: "p",
        text: "Another way to see it: column $j$ of $AB$ is $A\\mathbf{b}_j$, where $\\mathbf{b}_j$ is column $j$ of $B$. So each column of $AB$ is a linear combination of the columns of $A$.",
      },
      {
        type: "definition",
        term: "Transpose",
        text: "The transpose $A^T$ is the matrix whose rows are the columns of $A$. If $A$ is $m \\times n$, then $A^T$ is $n \\times m$. The transpose of a product reverses the order: $(AB)^T = B^T A^T$.",
      },
      {
        type: "example",
        title: "Multiply $A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ by $B = \\begin{bmatrix} 2 & 0 \\\\ 1 & 3 \\end{bmatrix}$",
        steps: [
          "Both matrices are $2 \\times 2$, so $AB$ is defined and is $2 \\times 2$.",
          "Row 1 of $A$ times column 1 of $B$: $1 \\cdot 2 + 2 \\cdot 1 = 4$. Row 1 times column 2: $1 \\cdot 0 + 2 \\cdot 3 = 6$.",
          "Row 2 of $A$ times column 1 of $B$: $3 \\cdot 2 + 4 \\cdot 1 = 10$. Row 2 times column 2: $3 \\cdot 0 + 4 \\cdot 3 = 12$.",
          "So $AB = \\begin{bmatrix} 4 & 6 \\\\ 10 & 12 \\end{bmatrix}$.",
        ],
      },
      {
        type: "note",
        text: "Matrix multiplication is not commutative. In general $AB \\neq BA$, and one of them may not even be defined. Also, $AB = 0$ does not force $A = 0$ or $B = 0$.",
      },
    ],
    keyIdeas: [
      "An $m \\times n$ matrix times an $n \\times p$ matrix gives an $m \\times p$ matrix.",
      "The $(i, j)$ entry of $AB$ is row $i$ of $A$ dotted with column $j$ of $B$.",
      "Order matters: $AB$ and $BA$ are usually different.",
      "The transpose of a product reverses the order: $(AB)^T = B^T A^T$.",
    ],
    problems: [
      {
        id: "product-size",
        prompt:
          "$A$ is a $3 \\times 2$ matrix and $B$ is a $2 \\times 4$ matrix. How many columns does $AB$ have?",
        answer: { kind: "number", value: 4 },
        hint: "The outer sizes give the size of the product.",
        solution:
          "The inner sizes match ($2$ and $2$), so $AB$ is defined. The outer sizes give its shape, $3 \\times 4$.\n\nSo $AB$ has $4$ columns.",
        verify: () => multiply(zeros(3, 2), zeros(2, 4))[0].length,
      },
      {
        id: "linear-combo",
        prompt:
          "Let $A = \\begin{bmatrix} 1 & -1 \\\\ 0 & 2 \\end{bmatrix}$ and $B = \\begin{bmatrix} 3 & 1 \\\\ 4 & -2 \\end{bmatrix}$. Compute the $2 \\times 2$ matrix $2A + B$.",
        answer: { kind: "matrix", value: [[5, -1], [4, 2]] },
        hint: "Double every entry of $A$, then add entry by entry.",
        solution:
          "First $2A = \\begin{bmatrix} 2 & -2 \\\\ 0 & 4 \\end{bmatrix}$.\n\nAdding $B$ entry by entry gives $2A + B = \\begin{bmatrix} 5 & -1 \\\\ 4 & 2 \\end{bmatrix}$.",
        verify: () => {
          const A = [[1, -1], [0, 2]];
          return add(add(A, A), [[3, 1], [4, -2]]);
        },
      },
      {
        id: "product-2x3-3x2",
        prompt:
          "Let $A = \\begin{bmatrix} 1 & 2 & 0 \\\\ 0 & 1 & -1 \\end{bmatrix}$ and $B = \\begin{bmatrix} 2 & 1 \\\\ 0 & 3 \\\\ 1 & 1 \\end{bmatrix}$. Compute the $2 \\times 2$ matrix $AB$.",
        answer: { kind: "matrix", value: [[2, 7], [-1, 2]] },
        hint: "Each entry is a row of $A$ dotted with a column of $B$.",
        solution:
          "Row 1 of $A$ with column 1 of $B$: $1 \\cdot 2 + 2 \\cdot 0 + 0 \\cdot 1 = 2$. Row 1 with column 2: $1 \\cdot 1 + 2 \\cdot 3 + 0 \\cdot 1 = 7$.\n\nRow 2 with column 1: $0 \\cdot 2 + 1 \\cdot 0 + (-1) \\cdot 1 = -1$. Row 2 with column 2: $0 \\cdot 1 + 1 \\cdot 3 + (-1) \\cdot 1 = 2$.\n\nSo $AB = \\begin{bmatrix} 2 & 7 \\\\ -1 & 2 \\end{bmatrix}$.",
        verify: () => multiply([[1, 2, 0], [0, 1, -1]], [[2, 1], [0, 3], [1, 1]]),
      },
      {
        id: "transpose-product",
        prompt:
          "Let $A = \\begin{bmatrix} 1 & 2 \\\\ 0 & 1 \\end{bmatrix}$ and $B = \\begin{bmatrix} 3 & 0 \\\\ 1 & 2 \\end{bmatrix}$. Compute the $2 \\times 2$ matrix $B^T A^T$.",
        answer: { kind: "matrix", value: [[5, 1], [4, 2]] },
        hint: "$B^T A^T = (AB)^T$, so you can compute $AB$ first and then transpose it.",
        solution:
          "Since $B^T A^T = (AB)^T$, start with $AB$. Row 1 of $A$ gives $[\\,1 \\cdot 3 + 2 \\cdot 1 \\;\\; 1 \\cdot 0 + 2 \\cdot 2\\,] = [\\,5 \\;\\; 4\\,]$. Row 2 gives $[\\,0 \\cdot 3 + 1 \\cdot 1 \\;\\; 0 \\cdot 0 + 1 \\cdot 2\\,] = [\\,1 \\;\\; 2\\,]$.\n\nSo $AB = \\begin{bmatrix} 5 & 4 \\\\ 1 & 2 \\end{bmatrix}$, and its transpose is $B^T A^T = \\begin{bmatrix} 5 & 1 \\\\ 4 & 2 \\end{bmatrix}$.",
        verify: () => multiply(transpose([[3, 0], [1, 2]]), transpose([[1, 2], [0, 1]])),
      },
      {
        id: "commute",
        prompt: "True or false: for any two $n \\times n$ matrices $A$ and $B$, $AB = BA$.",
        answer: { kind: "choice", options: ["True", "False"], correct: 1 },
        hint: "Try $A = \\begin{bmatrix} 0 & 1 \\\\ 0 & 0 \\end{bmatrix}$ and $B = \\begin{bmatrix} 0 & 0 \\\\ 1 & 0 \\end{bmatrix}$.",
        solution:
          "False. With $A = \\begin{bmatrix} 0 & 1 \\\\ 0 & 0 \\end{bmatrix}$ and $B = \\begin{bmatrix} 0 & 0 \\\\ 1 & 0 \\end{bmatrix}$, we get $AB = \\begin{bmatrix} 1 & 0 \\\\ 0 & 0 \\end{bmatrix}$ but $BA = \\begin{bmatrix} 0 & 0 \\\\ 0 & 1 \\end{bmatrix}$.\n\nSome pairs do commute, such as $A$ and $I$, but it is not true in general.",
      },
    ],
  },

  "inverse-of-a-matrix": {
    summary:
      "An invertible matrix $A$ has a partner $A^{-1}$ that undoes it. When $A^{-1}$ exists, the system $A\\mathbf{x} = \\mathbf{b}$ has exactly one solution, $\\mathbf{x} = A^{-1}\\mathbf{b}$.",
    blocks: [
      {
        type: "definition",
        term: "Inverse",
        text: "An $n \\times n$ matrix $A$ is invertible if there is an $n \\times n$ matrix $C$ with $CA = I$ and $AC = I$. This $C$ is unique, and we call it $A^{-1}$. A matrix that is not invertible is called singular.",
      },
      {
        type: "p",
        text: "For a $2 \\times 2$ matrix there is a formula. If $A = \\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}$ and $ad - bc \\neq 0$, then $$A^{-1} = \\frac{1}{ad - bc}\\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix}.$$ If $ad - bc = 0$, then $A$ is not invertible.",
      },
      {
        type: "p",
        text: "For larger matrices, row reduce the augmented matrix $[\\,A \\mid I\\,]$. If $A$ reduces to $I$, the right side becomes $A^{-1}$. If $A$ does not reduce to $I$, then $A$ has no inverse.",
      },
      {
        type: "p",
        text: "Two useful rules: $(AB)^{-1} = B^{-1}A^{-1}$ and $(A^T)^{-1} = (A^{-1})^T$.",
      },
      {
        type: "example",
        title: "Invert $A = \\begin{bmatrix} 2 & 5 \\\\ 1 & 3 \\end{bmatrix}$ and solve $A\\mathbf{x} = \\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix}$",
        steps: [
          "Compute $ad - bc = 2 \\cdot 3 - 5 \\cdot 1 = 1$. It is not zero, so $A$ is invertible.",
          "Swap $a$ and $d$, negate $b$ and $c$, and divide by $1$: $A^{-1} = \\begin{bmatrix} 3 & -5 \\\\ -1 & 2 \\end{bmatrix}$.",
          "Then $\\mathbf{x} = A^{-1}\\mathbf{b} = \\begin{bmatrix} 3 - 5 \\\\ -1 + 2 \\end{bmatrix} = \\begin{bmatrix} -2 \\\\ 1 \\end{bmatrix}$.",
          "Check: $2(-2) + 5(1) = 1$ and $1(-2) + 3(1) = 1$.",
        ],
      },
      {
        type: "note",
        text: "The inverse of a product reverses the order. $(AB)^{-1}$ equals $B^{-1}A^{-1}$, not $A^{-1}B^{-1}$. Think of putting on socks then shoes: to undo it, you take off the shoes first.",
      },
    ],
    keyIdeas: [
      "$A^{-1}$ exists only for square matrices, and only when $A$ row reduces to $I$.",
      "For a $2 \\times 2$ matrix, $A$ is invertible exactly when $ad - bc \\neq 0$.",
      "Row reducing $[\\,A \\mid I\\,]$ to $[\\,I \\mid A^{-1}\\,]$ finds the inverse.",
      "If $A$ is invertible, $A\\mathbf{x} = \\mathbf{b}$ has the unique solution $\\mathbf{x} = A^{-1}\\mathbf{b}$.",
      "$(AB)^{-1} = B^{-1}A^{-1}$.",
    ],
    problems: [
      {
        id: "inverse-2x2",
        prompt: "Find the $2 \\times 2$ inverse of $A = \\begin{bmatrix} 3 & 1 \\\\ 5 & 2 \\end{bmatrix}$.",
        answer: { kind: "matrix", value: [[2, -1], [-5, 3]] },
        hint: "Use $\\frac{1}{ad - bc}\\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix}$.",
        solution:
          "Here $ad - bc = 3 \\cdot 2 - 1 \\cdot 5 = 1$.\n\nSwap the diagonal entries and negate the other two: $A^{-1} = \\begin{bmatrix} 2 & -1 \\\\ -5 & 3 \\end{bmatrix}$.\n\nCheck: $AA^{-1} = \\begin{bmatrix} 6 - 5 & -3 + 3 \\\\ 10 - 10 & -5 + 6 \\end{bmatrix} = I$.",
        verify: () => inverse([[3, 1], [5, 2]]),
      },
      {
        id: "solve-with-inverse",
        prompt:
          "Use an inverse to solve $x_1 + 2x_2 = 4$ and $3x_1 + 7x_2 = 11$. Enter the solution as the vector $(x_1, x_2)$.",
        answer: { kind: "vector", value: [6, -1] },
        hint: "The coefficient matrix has $ad - bc = 1$.",
        solution:
          "The coefficient matrix is $A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 7 \\end{bmatrix}$ with $ad - bc = 7 - 6 = 1$, so $A^{-1} = \\begin{bmatrix} 7 & -2 \\\\ -3 & 1 \\end{bmatrix}$.\n\nThen $\\mathbf{x} = A^{-1}\\mathbf{b} = \\begin{bmatrix} 7 \\cdot 4 - 2 \\cdot 11 \\\\ -3 \\cdot 4 + 1 \\cdot 11 \\end{bmatrix} = \\begin{bmatrix} 6 \\\\ -1 \\end{bmatrix}$.\n\nCheck: $6 + 2(-1) = 4$ and $18 + 7(-1) = 11$.",
        verify: () => multiply(inverse([[1, 2], [3, 7]]), [[4], [11]]).map((r) => r[0]),
      },
      {
        id: "inverse-of-product",
        prompt:
          "Suppose $A^{-1} = \\begin{bmatrix} 1 & 2 \\\\ 0 & 1 \\end{bmatrix}$ and $B^{-1} = \\begin{bmatrix} 1 & 0 \\\\ 3 & 1 \\end{bmatrix}$. Find the $2 \\times 2$ matrix $(AB)^{-1}$.",
        answer: { kind: "matrix", value: [[1, 2], [3, 7]] },
        hint: "$(AB)^{-1} = B^{-1}A^{-1}$. Watch the order.",
        solution:
          "The inverse of a product reverses the order, so $(AB)^{-1} = B^{-1}A^{-1}$.\n\n$B^{-1}A^{-1} = \\begin{bmatrix} 1 & 0 \\\\ 3 & 1 \\end{bmatrix}\\begin{bmatrix} 1 & 2 \\\\ 0 & 1 \\end{bmatrix} = \\begin{bmatrix} 1 & 2 \\\\ 3 & 6 + 1 \\end{bmatrix} = \\begin{bmatrix} 1 & 2 \\\\ 3 & 7 \\end{bmatrix}$.",
        verify: () => {
          const A = inverse([[1, 2], [0, 1]]);
          const B = inverse([[1, 0], [3, 1]]);
          return inverse(multiply(A, B));
        },
      },
      {
        id: "inverse-3x3",
        prompt:
          "Find the $3 \\times 3$ inverse of $A = \\begin{bmatrix} 1 & 0 & 0 \\\\ 2 & 1 & 0 \\\\ 0 & 3 & 1 \\end{bmatrix}$.",
        answer: { kind: "matrix", value: [[1, 0, 0], [-2, 1, 0], [6, -3, 1]] },
        hint: "Row reduce $[\\,A \\mid I\\,]$. Start with $R_2 \\leftarrow R_2 - 2R_1$.",
        solution:
          "Start with $[\\,A \\mid I\\,] = \\left[\\begin{array}{ccc|ccc} 1 & 0 & 0 & 1 & 0 & 0 \\\\ 2 & 1 & 0 & 0 & 1 & 0 \\\\ 0 & 3 & 1 & 0 & 0 & 1 \\end{array}\\right]$.\n\n$R_2 \\leftarrow R_2 - 2R_1$ turns row 2 into $[\\,0 \\; 1 \\; 0 \\mid -2 \\; 1 \\; 0\\,]$.\n\n$R_3 \\leftarrow R_3 - 3R_2$ turns row 3 into $[\\,0 \\; 0 \\; 1 \\mid 6 \\; -3 \\; 1\\,]$.\n\nThe left side is now $I$, so $A^{-1} = \\begin{bmatrix} 1 & 0 & 0 \\\\ -2 & 1 & 0 \\\\ 6 & -3 & 1 \\end{bmatrix}$.",
        verify: () => inverse([[1, 0, 0], [2, 1, 0], [0, 3, 1]]),
      },
      {
        id: "product-inverse-order",
        prompt:
          "True or false: if $A$ and $B$ are invertible $n \\times n$ matrices, then $(AB)^{-1} = A^{-1}B^{-1}$.",
        answer: { kind: "choice", options: ["True", "False"], correct: 1 },
        hint: "Multiply $AB$ by each candidate and see which one gives $I$.",
        solution:
          "False. The correct rule is $(AB)^{-1} = B^{-1}A^{-1}$, because $(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = AA^{-1} = I$.\n\nThe product $A^{-1}B^{-1}$ only works when $A$ and $B$ happen to commute.",
      },
    ],
  },

  "characterizations-of-invertible-matrices": {
    summary:
      "The Invertible Matrix Theorem ties together many facts about a square matrix. For an $n \\times n$ matrix, they are either all true or all false, so checking one tells you about all of them.",
    blocks: [
      {
        type: "definition",
        term: "The Invertible Matrix Theorem",
        text: "Let $A$ be an $n \\times n$ matrix. The following are equivalent: (a) $A$ is invertible. (b) $A$ is row equivalent to $I_n$. (c) $A$ has $n$ pivot positions. (d) $A\\mathbf{x} = \\mathbf{0}$ has only the trivial solution. (e) The columns of $A$ are linearly independent. (f) $A\\mathbf{x} = \\mathbf{b}$ has at least one solution for every $\\mathbf{b}$ in $\\mathbb{R}^n$. (g) The columns of $A$ span $\\mathbb{R}^n$. (h) The transformation $\\mathbf{x} \\mapsto A\\mathbf{x}$ is one to one and onto. (i) $A^T$ is invertible.",
      },
      {
        type: "p",
        text: "The easiest condition to check by hand is usually (c). Row reduce $A$ and count the pivots. If there are $n$, every statement is true. If there are fewer, every statement is false.",
      },
      {
        type: "example",
        title: "Is $A = \\begin{bmatrix} 1 & 2 & 1 \\\\ 2 & 5 & 3 \\\\ 1 & 3 & 2 \\end{bmatrix}$ invertible?",
        steps: [
          "$R_2 \\leftarrow R_2 - 2R_1$ gives $[\\,0 \\; 1 \\; 1\\,]$. $R_3 \\leftarrow R_3 - R_1$ gives $[\\,0 \\; 1 \\; 1\\,]$.",
          "$R_3 \\leftarrow R_3 - R_2$ gives a zero row. The echelon form has only $2$ pivots.",
          "A $3 \\times 3$ matrix needs $3$ pivots to be invertible, so $A$ is not invertible.",
          "By the theorem, the columns of $A$ are linearly dependent, $A\\mathbf{x} = \\mathbf{0}$ has nontrivial solutions, and some $\\mathbf{b}$ in $\\mathbb{R}^3$ is not a combination of the columns.",
        ],
      },
      {
        type: "note",
        text: "The theorem only applies to square matrices. A $3 \\times 2$ matrix can have linearly independent columns, but it is never invertible and its columns never span $\\mathbb{R}^3$.",
      },
    ],
    keyIdeas: [
      "For a square matrix, all the statements in the theorem stand or fall together.",
      "Counting pivots is the quickest test: $n$ pivots means invertible.",
      "One to one and onto are the same thing for a square matrix.",
      "If $A\\mathbf{x} = \\mathbf{0}$ has a nontrivial solution, $A$ is not invertible.",
    ],
    problems: [
      {
        id: "count-pivots",
        prompt:
          "How many pivot positions does $A = \\begin{bmatrix} 1 & 1 & 2 \\\\ 2 & 3 & 5 \\\\ 1 & 2 & 3 \\end{bmatrix}$ have?",
        answer: { kind: "number", value: 2 },
        hint: "Clear column 1 below the first pivot and compare the two new rows.",
        solution:
          "$R_2 \\leftarrow R_2 - 2R_1$ gives $[\\,0 \\; 1 \\; 1\\,]$, and $R_3 \\leftarrow R_3 - R_1$ gives $[\\,0 \\; 1 \\; 1\\,]$.\n\nThen $R_3 \\leftarrow R_3 - R_2$ gives a zero row. There are pivots in columns 1 and 2 only, so $A$ has $2$ pivot positions. This also tells us $A$ is not invertible.",
        verify: () => rank([[1, 1, 2], [2, 3, 5], [1, 2, 3]]),
      },
      {
        id: "nontrivial-solution",
        prompt:
          "The matrix $A = \\begin{bmatrix} 1 & 1 & 2 \\\\ 2 & 3 & 5 \\\\ 1 & 2 & 3 \\end{bmatrix}$ is not invertible. Find a nonzero vector $\\mathbf{x} = (x_1, x_2, x_3)$ with $A\\mathbf{x} = \\mathbf{0}$. Any nonzero multiple is accepted.",
        answer: { kind: "vector", value: [-1, -1, 1], upToScale: true },
        hint: "Row reduce to reduced echelon form and let $x_3$ be free.",
        solution:
          "Row reduction gives the reduced echelon form $\\begin{bmatrix} 1 & 0 & 1 \\\\ 0 & 1 & 1 \\\\ 0 & 0 & 0 \\end{bmatrix}$.\n\nSo $x_1 = -x_3$ and $x_2 = -x_3$, with $x_3$ free. Taking $x_3 = 1$ gives $\\mathbf{x} = (-1, -1, 1)$.\n\nCheck row 2: $2(-1) + 3(-1) + 5(1) = 0$.",
        verify: () => {
          const R = rref([[1, 1, 2], [2, 3, 5], [1, 2, 3]]).rref;
          return [-R[0][2], -R[1][2], 1];
        },
      },
      {
        id: "singular-k",
        prompt:
          "For what value of $k$ is $A = \\begin{bmatrix} 1 & 2 & k \\\\ 0 & 1 & 1 \\\\ 2 & 3 & 1 \\end{bmatrix}$ not invertible?",
        answer: { kind: "number", value: 1 },
        hint: "Row reduce and find when the third row has no pivot.",
        solution:
          "$R_3 \\leftarrow R_3 - 2R_1$ gives $[\\,0 \\; -1 \\; 1 - 2k\\,]$. Then $R_3 \\leftarrow R_3 + R_2$ gives $[\\,0 \\; 0 \\; 2 - 2k\\,]$.\n\nThe third pivot is missing exactly when $2 - 2k = 0$, so $k = 1$. For every other $k$ the matrix has $3$ pivots and is invertible.",
        verify: () => {
          // det A is linear in k; find where it is zero.
          const f = (k: number) => determinant([[1, 2, k], [0, 1, 1], [2, 3, 1]]);
          return -f(0) / (f(1) - f(0));
        },
      },
      {
        id: "trivial-implies-onto",
        prompt:
          "True or false: if $A$ is $n \\times n$ and $A\\mathbf{x} = \\mathbf{0}$ has only the trivial solution, then $A\\mathbf{x} = \\mathbf{b}$ has a solution for every $\\mathbf{b}$ in $\\mathbb{R}^n$.",
        answer: { kind: "choice", options: ["True", "False"], correct: 0 },
        hint: "Both statements are in the Invertible Matrix Theorem.",
        solution:
          "True. Only the trivial solution means there are no free variables, so $A$ has $n$ pivots. For a square matrix that means a pivot in every row too, so $A\\mathbf{x} = \\mathbf{b}$ is consistent for every $\\mathbf{b}$.\n\nThis only works because $A$ is square.",
      },
      {
        id: "dependent-columns",
        prompt:
          "$A$ is a $4 \\times 4$ matrix whose columns are linearly dependent. Which statement must be true?",
        answer: {
          kind: "choice",
          options: [
            "$A$ has $4$ pivot positions.",
            "$A\\mathbf{x} = \\mathbf{0}$ has a nontrivial solution.",
            "The columns of $A$ span $\\mathbb{R}^4$.",
            "$A^T$ is invertible.",
          ],
          correct: 1,
        },
        hint: "Dependent columns means the theorem's statements are all false. Which option is the negation of one of them?",
        solution:
          "Linearly dependent columns means some nontrivial combination of the columns is $\\mathbf{0}$. That combination is a nontrivial solution of $A\\mathbf{x} = \\mathbf{0}$.\n\nThe other three options are statements from the Invertible Matrix Theorem. Since $A$ is not invertible, all three are false.",
      },
    ],
  },

  "properties-of-determinants": {
    summary:
      "Row operations change a determinant in simple, predictable ways. That makes row reduction a fast way to compute determinants, and it leads to the rule $\\det(AB) = (\\det A)(\\det B)$.",
    blocks: [
      {
        type: "definition",
        term: "Row operations and determinants",
        text: "Let $A$ be square. If a multiple of one row is added to another row, the determinant does not change. If two rows are swapped, the determinant changes sign. If one row is multiplied by $k$, the determinant is multiplied by $k$.",
      },
      {
        type: "p",
        text: "The determinant of a triangular matrix is the product of its diagonal entries. So you can row reduce $A$ to an echelon form $U$, keep track of swaps and scalings, and multiply the diagonal of $U$.",
      },
      {
        type: "p",
        text: "Other key facts: $A$ is invertible exactly when $\\det A \\neq 0$. Also $\\det A^T = \\det A$, $\\det(AB) = (\\det A)(\\det B)$, and $\\det(A^{-1}) = 1 / \\det A$.",
      },
      {
        type: "example",
        title: "Find $\\det A$ for $A = \\begin{bmatrix} 1 & 2 & 3 \\\\ 2 & 5 & 7 \\\\ 3 & 7 & 12 \\end{bmatrix}$",
        steps: [
          "$R_2 \\leftarrow R_2 - 2R_1$ gives $[\\,0 \\; 1 \\; 1\\,]$, and $R_3 \\leftarrow R_3 - 3R_1$ gives $[\\,0 \\; 1 \\; 3\\,]$. Row replacements do not change the determinant.",
          "$R_3 \\leftarrow R_3 - R_2$ gives $[\\,0 \\; 0 \\; 2\\,]$. Again no change.",
          "The result is triangular with diagonal $1, 1, 2$, and we used no swaps or scalings.",
          "So $\\det A = 1 \\cdot 1 \\cdot 2 = 2$.",
        ],
      },
      {
        type: "note",
        text: "Scaling the whole matrix scales every row. For an $n \\times n$ matrix, $\\det(kA) = k^n \\det A$, not $k \\det A$. Also, $\\det(A + B)$ is usually not $\\det A + \\det B$.",
      },
    ],
    keyIdeas: [
      "Row replacement keeps the determinant, a swap flips its sign, and scaling a row scales it.",
      "The determinant of a triangular matrix is the product of the diagonal.",
      "$A$ is invertible exactly when $\\det A \\neq 0$.",
      "$\\det(AB) = (\\det A)(\\det B)$ and $\\det A^T = \\det A$.",
    ],
    problems: [
      {
        id: "triangular-det",
        prompt:
          "Find $\\det \\begin{bmatrix} 2 & 5 & -1 \\\\ 0 & 3 & 4 \\\\ 0 & 0 & -1 \\end{bmatrix}$.",
        answer: { kind: "number", value: -6 },
        hint: "The matrix is upper triangular.",
        solution:
          "For a triangular matrix, the determinant is the product of the diagonal entries.\n\n$\\det = 2 \\cdot 3 \\cdot (-1) = -6$.",
        verify: () => determinant([[2, 5, -1], [0, 3, 4], [0, 0, -1]]),
      },
      {
        id: "det-by-row-reduction",
        prompt:
          "Use row reduction to find $\\det \\begin{bmatrix} 1 & 2 & 1 \\\\ 2 & 3 & 4 \\\\ -1 & 1 & 2 \\end{bmatrix}$.",
        answer: { kind: "number", value: -9 },
        hint: "Only use row replacements, then multiply the diagonal.",
        solution:
          "$R_2 \\leftarrow R_2 - 2R_1$ gives $[\\,0 \\; -1 \\; 2\\,]$, and $R_3 \\leftarrow R_3 + R_1$ gives $[\\,0 \\; 3 \\; 3\\,]$.\n\n$R_3 \\leftarrow R_3 + 3R_2$ gives $[\\,0 \\; 0 \\; 9\\,]$. Row replacements do not change the determinant.\n\nThe triangular result has diagonal $1, -1, 9$, so the determinant is $1 \\cdot (-1) \\cdot 9 = -9$.",
        verify: () => determinant([[1, 2, 1], [2, 3, 4], [-1, 1, 2]]),
      },
      {
        id: "det-scalar-multiple",
        prompt: "$A$ is a $3 \\times 3$ matrix with $\\det A = 5$. Find $\\det(2A)$.",
        answer: { kind: "number", value: 40 },
        hint: "$2A$ multiplies each of the three rows by $2$.",
        solution:
          "Multiplying $A$ by $2$ multiplies each of its $3$ rows by $2$. Each row scaling multiplies the determinant by $2$.\n\nSo $\\det(2A) = 2^3 \\det A = 8 \\cdot 5 = 40$.",
        verify: () => {
          // Any 3x3 matrix with determinant 5 works.
          const A = [[5, 0, 0], [0, 1, 0], [0, 0, 1]];
          return determinant(add(A, A));
        },
      },
      {
        id: "det-product-rule",
        prompt:
          "$A$ and $B$ are $3 \\times 3$ matrices with $\\det A = -3$ and $\\det B = 2$. Find $\\det(A^T B^2)$.",
        answer: { kind: "number", value: -12 },
        hint: "Use $\\det(XY) = (\\det X)(\\det Y)$ and $\\det A^T = \\det A$.",
        solution:
          "By the product rule, $\\det(A^T B^2) = (\\det A^T)(\\det B)(\\det B)$.\n\nSince $\\det A^T = \\det A = -3$, this is $(-3)(2)(2) = -12$.",
        verify: () => {
          // Any matrices with these determinants work.
          const A = [[-3, 0, 0], [0, 1, 0], [0, 0, 1]];
          const B = [[2, 0, 0], [0, 1, 0], [0, 0, 1]];
          return determinant(multiply(transpose(A), multiply(B, B)));
        },
      },
      {
        id: "det-of-sum",
        prompt: "True or false: for any $n \\times n$ matrices $A$ and $B$, $\\det(A + B) = \\det A + \\det B$.",
        answer: { kind: "choice", options: ["True", "False"], correct: 1 },
        hint: "Try $A = B = I_2$.",
        solution:
          "False. Take $A = B = I_2$. Then $\\det A + \\det B = 1 + 1 = 2$.\n\nBut $A + B = 2I_2$, and $\\det(2I_2) = 2 \\cdot 2 = 4$. The determinant works well with products, not sums.",
      },
    ],
  },

  "cramers-rules-volume-and-linear-transformations": {
    summary:
      "Determinants give a formula for each entry of the solution of $A\\mathbf{x} = \\mathbf{b}$, called Cramer's rule. They also measure area and volume, and they tell you how much a linear transformation stretches regions.",
    blocks: [
      {
        type: "definition",
        term: "Cramer's rule",
        text: "Let $A$ be an invertible $n \\times n$ matrix. For any $\\mathbf{b}$, the unique solution of $A\\mathbf{x} = \\mathbf{b}$ has entries $$x_i = \\frac{\\det A_i(\\mathbf{b})}{\\det A},$$ where $A_i(\\mathbf{b})$ is $A$ with column $i$ replaced by $\\mathbf{b}$.",
      },
      {
        type: "definition",
        term: "Area and volume",
        text: "If $A$ is $2 \\times 2$, the area of the parallelogram formed by its columns is $|\\det A|$. If $A$ is $3 \\times 3$, the volume of the parallelepiped formed by its columns is $|\\det A|$.",
      },
      {
        type: "p",
        text: "For a linear transformation $T(\\mathbf{x}) = A\\mathbf{x}$, every region gets its area (or volume) multiplied by the same factor: $$\\text{area of } T(S) = |\\det A| \\cdot \\text{area of } S.$$",
      },
      {
        type: "example",
        title: "Solve $3x_1 - 2x_2 = 6$ and $-5x_1 + 4x_2 = 8$ with Cramer's rule",
        steps: [
          "$A = \\begin{bmatrix} 3 & -2 \\\\ -5 & 4 \\end{bmatrix}$ and $\\det A = 12 - 10 = 2$.",
          "Replace column 1 with $\\mathbf{b}$: $\\det \\begin{bmatrix} 6 & -2 \\\\ 8 & 4 \\end{bmatrix} = 24 + 16 = 40$, so $x_1 = 40 / 2 = 20$.",
          "Replace column 2 with $\\mathbf{b}$: $\\det \\begin{bmatrix} 3 & 6 \\\\ -5 & 8 \\end{bmatrix} = 24 + 30 = 54$, so $x_2 = 54 / 2 = 27$.",
          "Check: $3(20) - 2(27) = 6$ and $-5(20) + 4(27) = 8$.",
        ],
      },
      {
        type: "note",
        text: "Area is $|\\det A|$, with absolute value. A negative determinant only means the transformation flips orientation. Also, Cramer's rule is good for small systems and theory, but row reduction is much faster for large ones.",
      },
    ],
    keyIdeas: [
      "Cramer's rule: $x_i = \\det A_i(\\mathbf{b}) / \\det A$, valid only when $\\det A \\neq 0$.",
      "$|\\det A|$ is the area or volume spanned by the columns of $A$.",
      "The map $\\mathbf{x} \\mapsto A\\mathbf{x}$ multiplies every area or volume by $|\\det A|$.",
      "The sign of $\\det A$ tells you about orientation, not size.",
    ],
    problems: [
      {
        id: "parallelogram-area",
        prompt:
          "Find the area of the parallelogram determined by $\\begin{bmatrix} 3 \\\\ 1 \\end{bmatrix}$ and $\\begin{bmatrix} 1 \\\\ 2 \\end{bmatrix}$.",
        answer: { kind: "number", value: 5 },
        hint: "Put the vectors in the columns of a matrix and take $|\\det|$.",
        solution:
          "Form $A = \\begin{bmatrix} 3 & 1 \\\\ 1 & 2 \\end{bmatrix}$. Then $\\det A = 3 \\cdot 2 - 1 \\cdot 1 = 5$.\n\nThe area is $|\\det A| = 5$.",
        verify: () => Math.abs(determinant([[3, 1], [1, 2]])),
      },
      {
        id: "cramer-2x2",
        prompt:
          "Use Cramer's rule to solve $2x_1 + x_2 = 7$ and $x_1 + 3x_2 = 11$. Enter the solution as the vector $(x_1, x_2)$.",
        answer: { kind: "vector", value: [2, 3] },
        hint: "$\\det A = 5$. Replace one column of $A$ at a time with $\\mathbf{b}$.",
        solution:
          "$A = \\begin{bmatrix} 2 & 1 \\\\ 1 & 3 \\end{bmatrix}$, so $\\det A = 6 - 1 = 5$.\n\n$\\det A_1(\\mathbf{b}) = \\det \\begin{bmatrix} 7 & 1 \\\\ 11 & 3 \\end{bmatrix} = 21 - 11 = 10$, so $x_1 = 10 / 5 = 2$.\n\n$\\det A_2(\\mathbf{b}) = \\det \\begin{bmatrix} 2 & 7 \\\\ 1 & 11 \\end{bmatrix} = 22 - 7 = 15$, so $x_2 = 15 / 5 = 3$.\n\nCheck: $2(2) + 3 = 7$ and $2 + 3(3) = 11$.",
        verify: () => {
          const d = determinant([[2, 1], [1, 3]]);
          return [determinant([[7, 1], [11, 3]]) / d, determinant([[2, 7], [1, 11]]) / d];
        },
      },
      {
        id: "parallelepiped-volume",
        prompt:
          "Find the volume of the parallelepiped determined by $\\begin{bmatrix} 1 \\\\ 0 \\\\ 2 \\end{bmatrix}$, $\\begin{bmatrix} 0 \\\\ 3 \\\\ 1 \\end{bmatrix}$, and $\\begin{bmatrix} 2 \\\\ 1 \\\\ 1 \\end{bmatrix}$.",
        answer: { kind: "number", value: 10 },
        hint: "Put the vectors in the columns of a $3 \\times 3$ matrix and take $|\\det|$.",
        solution:
          "Form $A = \\begin{bmatrix} 1 & 0 & 2 \\\\ 0 & 3 & 1 \\\\ 2 & 1 & 1 \\end{bmatrix}$.\n\nExpand along row 1: $\\det A = 1(3 \\cdot 1 - 1 \\cdot 1) - 0 + 2(0 \\cdot 1 - 3 \\cdot 2) = 2 - 12 = -10$.\n\nThe volume is $|\\det A| = 10$.",
        verify: () => Math.abs(determinant([[1, 0, 2], [0, 3, 1], [2, 1, 1]])),
      },
      {
        id: "transformed-area",
        prompt:
          "Let $T(\\mathbf{x}) = A\\mathbf{x}$ with $A = \\begin{bmatrix} 2 & 1 \\\\ 1 & 3 \\end{bmatrix}$. A region $S$ in the plane has area $4$. What is the area of $T(S)$?",
        answer: { kind: "number", value: 20 },
        hint: "$T$ multiplies every area by $|\\det A|$.",
        solution:
          "$\\det A = 2 \\cdot 3 - 1 \\cdot 1 = 5$.\n\nSo the area of $T(S)$ is $|\\det A| \\cdot 4 = 5 \\cdot 4 = 20$.",
        verify: () => Math.abs(determinant([[2, 1], [1, 3]])) * 4,
      },
      {
        id: "cramer-when",
        prompt:
          "True or false: Cramer's rule can be used to solve $A\\mathbf{x} = \\mathbf{b}$ whenever $A$ is a square matrix.",
        answer: { kind: "choice", options: ["True", "False"], correct: 1 },
        hint: "Look at the denominator in the formula.",
        solution:
          "False. Cramer's rule divides by $\\det A$, so it needs $\\det A \\neq 0$. That means $A$ must be invertible, not just square.\n\nIf $\\det A = 0$, the system has either no solution or infinitely many, and Cramer's rule does not apply.",
      },
    ],
  },
};
