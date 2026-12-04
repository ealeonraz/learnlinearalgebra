// Chapter 3 (part 1): Vector Spaces
import {
  determinant,
  inverse,
  multiply,
  rank,
  rref,
  spanBasis,
} from "../../calculators/lib/linalg";
import type { ChapterLessons } from "./types";

export const CH3A: ChapterLessons = {
  "vector-spaces-and-sub-spaces": {
    summary:
      "A vector space is any set where you can add objects and scale them by numbers and the usual rules of algebra still hold. A subspace is a smaller vector space sitting inside a bigger one, and checking for one takes only three tests.",
    blocks: [
      {
        type: "p",
        text: "So far our vectors have been lists of numbers in $\\mathbb{R}^n$. Many other objects behave the same way. Polynomials can be added and scaled, and so can matrices and functions. A vector space collects all of these under one set of rules, so every theorem we prove works for all of them at once.",
      },
      {
        type: "definition",
        term: "Vector space",
        text: "A vector space is a nonempty set $V$ of objects called vectors, with an addition and a scalar multiplication, that satisfies ten axioms. The key ones are: $\\mathbf{u} + \\mathbf{v}$ and $c\\mathbf{u}$ are in $V$, addition is commutative and associative, there is a zero vector $\\mathbf{0}$ with $\\mathbf{u} + \\mathbf{0} = \\mathbf{u}$, every $\\mathbf{u}$ has a negative $-\\mathbf{u}$, and the distributive laws hold.",
      },
      {
        type: "definition",
        term: "Subspace",
        text: "A subspace of $V$ is a subset $H$ with three properties: (a) the zero vector of $V$ is in $H$; (b) $H$ is closed under addition, so $\\mathbf{u} + \\mathbf{v}$ is in $H$ whenever $\\mathbf{u}$ and $\\mathbf{v}$ are; (c) $H$ is closed under scalar multiplication, so $c\\mathbf{u}$ is in $H$ whenever $\\mathbf{u}$ is.",
      },
      {
        type: "p",
        text: "The most useful fact in this section is that a span is always a subspace. If $\\mathbf{v}_1, \\dots, \\mathbf{v}_p$ are in $V$, then $\\operatorname{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_p\\}$ is a subspace of $V$. So one quick way to prove a set is a subspace is to write it as a span.",
      },
      {
        type: "example",
        title: "Is $\\mathbf{w} = (2, -1, 1)$ in $H = \\operatorname{Span}\\{(1, 0, 2), (0, 1, 3)\\}$?",
        steps: [
          "We need weights $c_1, c_2$ with $c_1(1, 0, 2) + c_2(0, 1, 3) = (2, -1, 1)$.",
          "The first entry gives $c_1 = 2$. The second entry gives $c_2 = -1$.",
          "Check the third entry: $2c_1 + 3c_2 = 4 - 3 = 1$. It matches.",
          "So $\\mathbf{w} = 2\\mathbf{v}_1 - \\mathbf{v}_2$, and $\\mathbf{w}$ is in the subspace $H$.",
        ],
      },
      {
        type: "note",
        text: "Check the zero vector first. A line or plane that misses the origin, such as $x + y = 1$, is never a subspace. Also remember that one example never proves closure. To show a set is not a subspace you need one specific failure; to show it is, you must argue for all vectors and all scalars.",
      },
    ],
    keyIdeas: [
      "A vector space is any set where addition and scalar multiplication follow the usual rules.",
      "A subspace must contain $\\mathbf{0}$ and be closed under addition and scalar multiplication.",
      "Every span is a subspace.",
      "Sets that miss the origin are never subspaces.",
    ],
    problems: [
      {
        id: "line-off-origin",
        prompt:
          "Is the set of all vectors $(x, y)$ in $\\mathbb{R}^2$ with $x + y = 1$ a subspace of $\\mathbb{R}^2$?",
        answer: {
          kind: "choice",
          options: [
            "Yes, it is a subspace",
            "No, it does not contain the zero vector",
            "No, but it does contain the zero vector",
          ],
          correct: 1,
        },
        hint: "Plug in $(0, 0)$.",
        solution:
          "For $(0, 0)$ we get $0 + 0 = 0$, not $1$. So the zero vector is not in the set.\n\nA subspace must contain the zero vector, so this set is not a subspace. Geometrically it is a line that does not pass through the origin.",
      },
      {
        id: "span-find-h",
        prompt:
          "Let $\\mathbf{v}_1 = (1, 0, 2)$ and $\\mathbf{v}_2 = (0, 1, 3)$. Find the value of $h$ so that $\\mathbf{w} = (4, -2, h)$ is in $\\operatorname{Span}\\{\\mathbf{v}_1, \\mathbf{v}_2\\}$.",
        answer: { kind: "number", value: 2 },
        hint: "The first two entries of $\\mathbf{w}$ force the weights. Then the third entry is fixed.",
        solution:
          "We need $c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 = \\mathbf{w}$. The first entry gives $c_1 = 4$ and the second entry gives $c_2 = -2$.\n\nThe third entry is then $2c_1 + 3c_2 = 8 - 6 = 2$. So $h = 2$.",
        verify: () => multiply([[1, 0], [0, 1], [2, 3]], [[4], [-2]])[2][0],
      },
      {
        id: "span-weights",
        prompt:
          "Let $\\mathbf{v}_1 = (1, 1, 2)$, $\\mathbf{v}_2 = (2, -1, 1)$, and $\\mathbf{w} = (5, 2, 7)$. The vector $\\mathbf{w}$ is in $\\operatorname{Span}\\{\\mathbf{v}_1, \\mathbf{v}_2\\}$. Find the weights with $\\mathbf{w} = c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2$ and enter $(c_1, c_2)$.",
        answer: { kind: "vector", value: [3, 1] },
        hint: "Row reduce the augmented matrix $[\\,\\mathbf{v}_1 \\; \\mathbf{v}_2 \\mid \\mathbf{w}\\,]$.",
        solution:
          "The augmented matrix is $\\begin{bmatrix} 1 & 2 & 5 \\\\ 1 & -1 & 2 \\\\ 2 & 1 & 7 \\end{bmatrix}$.\n\n$R_2 \\leftarrow R_2 - R_1$ gives $[\\,0 \\; -3 \\; -3\\,]$ and $R_3 \\leftarrow R_3 - 2R_1$ gives $[\\,0 \\; -3 \\; -3\\,]$. Then $R_3 \\leftarrow R_3 - R_2$ gives a zero row, so the system is consistent.\n\nFrom $-3c_2 = -3$ we get $c_2 = 1$. Then $c_1 + 2(1) = 5$, so $c_1 = 3$.\n\nCheck: $3(1, 1, 2) + 1(2, -1, 1) = (5, 2, 7)$. The answer is $(c_1, c_2) = (3, 1)$.",
        verify: () =>
          rref([[1, 2, 5], [1, -1, 2], [2, 1, 7]])
            .rref.slice(0, 2)
            .map((r) => r[2]),
      },
      {
        id: "poly-zero-at-zero",
        prompt:
          "Let $H$ be the set of all polynomials $\\mathbf{p}$ in $\\mathbb{P}_2$ with $\\mathbf{p}(0) = 0$. Is $H$ a subspace of $\\mathbb{P}_2$?",
        answer: {
          kind: "choice",
          options: [
            "Yes",
            "No, it is not closed under addition",
            "No, it is not closed under scalar multiplication",
          ],
          correct: 0,
        },
        hint: "Check the three subspace conditions. What is $(\\mathbf{p} + \\mathbf{q})(0)$?",
        solution:
          "The zero polynomial has value $0$ at $t = 0$, so it is in $H$.\n\nIf $\\mathbf{p}(0) = 0$ and $\\mathbf{q}(0) = 0$, then $(\\mathbf{p} + \\mathbf{q})(0) = 0 + 0 = 0$, so $H$ is closed under addition.\n\nFor any scalar $c$, $(c\\mathbf{p})(0) = c \\cdot 0 = 0$, so $H$ is closed under scalar multiplication.\n\nAll three conditions hold, so $H$ is a subspace. In fact $H = \\operatorname{Span}\\{t, t^2\\}$.",
      },
      {
        id: "singular-matrices",
        prompt:
          "True or false: the set of all $2 \\times 2$ matrices with determinant $0$ is a subspace of the space of $2 \\times 2$ matrices.",
        answer: { kind: "choice", options: ["True", "False"], correct: 1 },
        hint: "Try adding $\\begin{bmatrix} 1 & 0 \\\\ 0 & 0 \\end{bmatrix}$ and $\\begin{bmatrix} 0 & 0 \\\\ 0 & 1 \\end{bmatrix}$.",
        solution:
          "False. Both $\\begin{bmatrix} 1 & 0 \\\\ 0 & 0 \\end{bmatrix}$ and $\\begin{bmatrix} 0 & 0 \\\\ 0 & 1 \\end{bmatrix}$ have determinant $0$.\n\nTheir sum is the identity matrix, which has determinant $1$. So the set is not closed under addition, and it is not a subspace. It does contain the zero matrix, which shows that passing the zero test alone is not enough.",
      },
    ],
  },

  "null-spaces-column-spaces-and-linear-transformations": {
    summary:
      "Every matrix comes with two subspaces: the null space, which holds the solutions of $A\\mathbf{x} = \\mathbf{0}$, and the column space, which holds every possible output $A\\mathbf{x}$. These are the kernel and range of the transformation $\\mathbf{x} \\mapsto A\\mathbf{x}$.",
    blocks: [
      {
        type: "definition",
        term: "Null space",
        text: "The null space of an $m \\times n$ matrix $A$ is $\\operatorname{Nul} A = \\{\\mathbf{x} \\in \\mathbb{R}^n : A\\mathbf{x} = \\mathbf{0}\\}$. It is a subspace of $\\mathbb{R}^n$.",
      },
      {
        type: "definition",
        term: "Column space",
        text: "The column space of $A = [\\,\\mathbf{a}_1 \\; \\cdots \\; \\mathbf{a}_n\\,]$ is $\\operatorname{Col} A = \\operatorname{Span}\\{\\mathbf{a}_1, \\dots, \\mathbf{a}_n\\}$. It is the set of all $\\mathbf{b}$ for which $A\\mathbf{x} = \\mathbf{b}$ has a solution, and it is a subspace of $\\mathbb{R}^m$.",
      },
      {
        type: "p",
        text: "The two spaces are described in opposite ways. $\\operatorname{Nul} A$ is given by a test: a vector is in it if $A\\mathbf{x} = \\mathbf{0}$. To list its vectors you must solve a system. $\\operatorname{Col} A$ is given by a list: its spanning set is just the columns. To test a vector $\\mathbf{b}$ you must solve $A\\mathbf{x} = \\mathbf{b}$.",
      },
      {
        type: "p",
        text: "For a linear transformation $T: V \\to W$, the kernel is the set of $\\mathbf{u}$ with $T(\\mathbf{u}) = \\mathbf{0}$ and the range is the set of all outputs $T(\\mathbf{x})$. When $T(\\mathbf{x}) = A\\mathbf{x}$, the kernel is $\\operatorname{Nul} A$ and the range is $\\operatorname{Col} A$.",
      },
      {
        type: "example",
        title: "Find a spanning set for $\\operatorname{Nul} A$ with $A = \\begin{bmatrix} 1 & 2 & 3 \\\\ 2 & 4 & 7 \\end{bmatrix}$",
        steps: [
          "Row reduce. $R_2 \\leftarrow R_2 - 2R_1$ gives $[\\,0 \\; 0 \\; 1\\,]$. Then $R_1 \\leftarrow R_1 - 3R_2$ gives $\\begin{bmatrix} 1 & 2 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}$.",
          "The equations are $x_1 + 2x_2 = 0$ and $x_3 = 0$. The free variable is $x_2$.",
          "Write the general solution: $\\mathbf{x} = x_2(-2, 1, 0)$.",
          "So $\\operatorname{Nul} A = \\operatorname{Span}\\{(-2, 1, 0)\\}$, a line in $\\mathbb{R}^3$. Since $A$ has a pivot in every row, $\\operatorname{Col} A = \\mathbb{R}^2$.",
        ],
      },
      {
        type: "note",
        text: "Watch which space each one lives in. For an $m \\times n$ matrix, $\\operatorname{Nul} A$ is inside $\\mathbb{R}^n$ (it holds inputs) and $\\operatorname{Col} A$ is inside $\\mathbb{R}^m$ (it holds outputs). Mixing these up is the most common error in this section.",
      },
    ],
    keyIdeas: [
      "$\\operatorname{Nul} A$ is the solution set of $A\\mathbf{x} = \\mathbf{0}$; it lives in $\\mathbb{R}^n$.",
      "$\\operatorname{Col} A$ is the span of the columns; it lives in $\\mathbb{R}^m$.",
      "To test membership in $\\operatorname{Nul} A$, compute $A\\mathbf{u}$. To test membership in $\\operatorname{Col} A$, solve $A\\mathbf{x} = \\mathbf{b}$.",
      "The kernel and range of $\\mathbf{x} \\mapsto A\\mathbf{x}$ are $\\operatorname{Nul} A$ and $\\operatorname{Col} A$.",
    ],
    problems: [
      {
        id: "test-null-vector",
        prompt:
          "Let $A = \\begin{bmatrix} 1 & -1 & 2 \\\\ 3 & 1 & -2 \\end{bmatrix}$ and $\\mathbf{u} = (0, 2, 1)$. Compute $A\\mathbf{u}$ and enter it as a vector with 2 entries. Is $\\mathbf{u}$ in $\\operatorname{Nul} A$?",
        answer: { kind: "vector", value: [0, 0] },
        hint: "Take the dot product of each row of $A$ with $\\mathbf{u}$.",
        solution:
          "Row 1: $1(0) + (-1)(2) + 2(1) = 0$. Row 2: $3(0) + 1(2) + (-2)(1) = 0$.\n\nSo $A\\mathbf{u} = (0, 0)$. Since $A\\mathbf{u} = \\mathbf{0}$, the vector $\\mathbf{u}$ is in $\\operatorname{Nul} A$.",
        verify: () =>
          multiply([[1, -1, 2], [3, 1, -2]], [[0], [2], [1]]).map((r) => r[0]),
      },
      {
        id: "col-space-home",
        prompt:
          "$A$ is a $4 \\times 6$ matrix. $\\operatorname{Col} A$ is a subspace of which space?",
        answer: { kind: "choice", options: ["$\\mathbb{R}^4$", "$\\mathbb{R}^6$", "$\\mathbb{R}^{24}$"], correct: 0 },
        hint: "How many entries does each column of $A$ have?",
        solution:
          "Each column of a $4 \\times 6$ matrix has $4$ entries, so every column is a vector in $\\mathbb{R}^4$. Their span, $\\operatorname{Col} A$, is a subspace of $\\mathbb{R}^4$.\n\n(By contrast, $\\operatorname{Nul} A$ is a subspace of $\\mathbb{R}^6$, because $\\mathbf{x}$ must have $6$ entries for $A\\mathbf{x}$ to make sense.)",
      },
      {
        id: "null-space-vector",
        prompt:
          "Let $A = \\begin{bmatrix} 1 & 2 & 3 \\\\ 0 & 1 & 4 \\end{bmatrix}$. $\\operatorname{Nul} A$ is a line through the origin. Enter a nonzero vector $(x_1, x_2, x_3)$ that spans it.",
        answer: { kind: "vector", value: [5, -4, 1], upToScale: true },
        hint: "Row reduce to reduced echelon form, then solve for the basic variables in terms of $x_3$.",
        solution:
          "$R_1 \\leftarrow R_1 - 2R_2$ gives $\\begin{bmatrix} 1 & 0 & -5 \\\\ 0 & 1 & 4 \\end{bmatrix}$.\n\nThe equations are $x_1 - 5x_3 = 0$ and $x_2 + 4x_3 = 0$, so $x_1 = 5x_3$ and $x_2 = -4x_3$ with $x_3$ free.\n\nThe general solution is $x_3(5, -4, 1)$, so $\\operatorname{Nul} A = \\operatorname{Span}\\{(5, -4, 1)\\}$. Any nonzero multiple of $(5, -4, 1)$ is correct.",
        verify: () => {
          const r = rref([[1, 2, 3], [0, 1, 4]]).rref;
          return [-r[0][2], -r[1][2], 1];
        },
      },
      {
        id: "col-space-find-h",
        prompt:
          "Let $A = \\begin{bmatrix} 1 & 2 \\\\ 2 & 3 \\\\ 3 & 5 \\end{bmatrix}$ and $\\mathbf{b} = (1, h, 5)$. Find the value of $h$ so that $\\mathbf{b}$ is in $\\operatorname{Col} A$.",
        answer: { kind: "number", value: 4 },
        hint: "Use rows 1 and 3 to find $x_1$ and $x_2$, then see what row 2 must equal.",
        solution:
          "We need $A\\mathbf{x} = \\mathbf{b}$ to be consistent. Rows 1 and 3 give $x_1 + 2x_2 = 1$ and $3x_1 + 5x_2 = 5$.\n\nSubtract $3$ times the first from the second: $-x_2 = 2$, so $x_2 = -2$. Then $x_1 = 1 - 2(-2) = 5$.\n\nRow 2 must now hold: $h = 2x_1 + 3x_2 = 10 - 6 = 4$.\n\nAnother way to see it: row 3 of $A$ is row 1 plus row 2, so $\\mathbf{b}$ needs $5 = 1 + h$, which again gives $h = 4$.",
        verify: () => {
          const x = multiply(inverse([[1, 2], [3, 5]]), [[1], [5]]);
          return multiply([[2, 3]], x)[0][0];
        },
      },
      {
        id: "col-all-of-rm",
        prompt:
          "True or false: if $A$ is $m \\times n$ and $\\operatorname{Col} A = \\mathbb{R}^m$, then $A\\mathbf{x} = \\mathbf{b}$ has a solution for every $\\mathbf{b}$ in $\\mathbb{R}^m$.",
        answer: { kind: "choice", options: ["True", "False"], correct: 0 },
        hint: "Recall what it means for $\\mathbf{b}$ to be in $\\operatorname{Col} A$.",
        solution:
          "True. $\\operatorname{Col} A$ is exactly the set of $\\mathbf{b}$ for which $A\\mathbf{x} = \\mathbf{b}$ is consistent. If that set is all of $\\mathbb{R}^m$, then every $\\mathbf{b}$ gives a consistent system.",
      },
    ],
  },

  "linearly-independent-sets-bases": {
    summary:
      "A basis is a spanning set with no extra vectors: it spans the space and is linearly independent. Bases let us describe a whole subspace with the fewest vectors possible.",
    blocks: [
      {
        type: "p",
        text: "Linear independence works in any vector space the same way it did in $\\mathbb{R}^n$. The set $\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_p\\}$ is linearly independent if $c_1\\mathbf{v}_1 + \\cdots + c_p\\mathbf{v}_p = \\mathbf{0}$ only when every $c_i = 0$. Otherwise it is dependent, and some vector is a combination of the others.",
      },
      {
        type: "definition",
        term: "Basis",
        text: "Let $H$ be a subspace of $V$. A set $\\mathcal{B} = \\{\\mathbf{b}_1, \\dots, \\mathbf{b}_p\\}$ in $V$ is a basis for $H$ if (1) $\\mathcal{B}$ is linearly independent and (2) $\\operatorname{Span}\\{\\mathbf{b}_1, \\dots, \\mathbf{b}_p\\} = H$.",
      },
      {
        type: "p",
        text: "The Spanning Set Theorem says that if one vector in a spanning set is a combination of the others, you can remove it and the span does not change. Keep removing such vectors and you are left with a basis. For a matrix, this gives a simple rule: the pivot columns of $A$ form a basis for $\\operatorname{Col} A$.",
      },
      {
        type: "example",
        title: "Find a basis for $\\operatorname{Col} A$ with $A = \\begin{bmatrix} 1 & 2 & 0 & 1 \\\\ 2 & 4 & 1 & 4 \\\\ 3 & 6 & 1 & 5 \\end{bmatrix}$",
        steps: [
          "Row reduce. $R_2 \\leftarrow R_2 - 2R_1$ and $R_3 \\leftarrow R_3 - 3R_1$ both give $[\\,0 \\; 0 \\; 1 \\; 2\\,]$. Then $R_3 \\leftarrow R_3 - R_2$ gives a zero row.",
          "The echelon form is $\\begin{bmatrix} 1 & 2 & 0 & 1 \\\\ 0 & 0 & 1 & 2 \\\\ 0 & 0 & 0 & 0 \\end{bmatrix}$. The pivots are in columns 1 and 3.",
          "Take columns 1 and 3 of the original $A$: $\\{(1, 2, 3), (0, 1, 1)\\}$. This is a basis for $\\operatorname{Col} A$.",
          "Check: column 2 is $2$ times column 1, and column 4 is column 1 plus $2$ times column 3. Both extra columns are redundant.",
        ],
      },
      {
        type: "note",
        text: "Use the pivot columns of the original matrix $A$, not the columns of its echelon form. Row operations change the column space. In the example, every column of the echelon form has third entry $0$, but $\\operatorname{Col} A$ contains $(1, 2, 3)$.",
      },
    ],
    keyIdeas: [
      "A basis is a linearly independent spanning set.",
      "You can shrink a spanning set to a basis by removing vectors that depend on the others.",
      "The pivot columns of $A$ itself form a basis for $\\operatorname{Col} A$.",
      "A basis for $\\operatorname{Nul} A$ comes from the vectors in the general solution of $A\\mathbf{x} = \\mathbf{0}$, one per free variable.",
    ],
    problems: [
      {
        id: "dependent-h",
        prompt:
          "Find the value of $h$ for which $\\mathbf{v}_1 = (1, 2)$ and $\\mathbf{v}_2 = (3, h)$ are linearly dependent.",
        answer: { kind: "number", value: 6 },
        hint: "Two vectors are dependent exactly when one is a multiple of the other.",
        solution:
          "Two vectors in $\\mathbb{R}^2$ are dependent when one is a multiple of the other. Since the first entry of $\\mathbf{v}_2$ is $3$ times the first entry of $\\mathbf{v}_1$, we need $\\mathbf{v}_2 = 3\\mathbf{v}_1 = (3, 6)$.\n\nSo $h = 6$. You can also check with the determinant: $\\det \\begin{bmatrix} 1 & 3 \\\\ 2 & h \\end{bmatrix} = h - 6$, which is $0$ exactly when $h = 6$.",
        verify: () => -determinant([[1, 3], [2, 0]]),
      },
      {
        id: "dependence-weights",
        prompt:
          "Let $\\mathbf{v}_1 = (1, 2, 0)$, $\\mathbf{v}_2 = (0, 1, 1)$, and $\\mathbf{v}_3 = (2, 5, 1)$. The set is dependent because $\\mathbf{v}_3 = c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2$. Enter $(c_1, c_2)$.",
        answer: { kind: "vector", value: [2, 1] },
        hint: "The first entry gives $c_1$ right away, since $\\mathbf{v}_2$ has first entry $0$.",
        solution:
          "Compare entries of $c_1(1, 2, 0) + c_2(0, 1, 1) = (2, 5, 1)$.\n\nFirst entry: $c_1 = 2$. Third entry: $c_2 = 1$. Second entry check: $2(2) + 1 = 5$. It matches.\n\nSo $\\mathbf{v}_3 = 2\\mathbf{v}_1 + \\mathbf{v}_2$, and $(c_1, c_2) = (2, 1)$.",
        verify: () =>
          rref([[1, 0, 2], [2, 1, 5], [0, 1, 1]])
            .rref.slice(0, 2)
            .map((r) => r[2]),
      },
      {
        id: "pivot-columns",
        prompt:
          "Let $A = \\begin{bmatrix} 1 & -1 & 2 & 0 \\\\ 2 & -2 & 5 & 1 \\\\ -1 & 1 & -1 & 1 \\end{bmatrix}$. The pivot columns of $A$ form a basis for $\\operatorname{Col} A$. Enter the column numbers of the pivot columns in increasing order, as a vector with 2 entries.",
        answer: { kind: "vector", value: [1, 3] },
        hint: "Row reduce $A$ to echelon form and find where the leading entries are.",
        solution:
          "$R_2 \\leftarrow R_2 - 2R_1$ gives $[\\,0 \\; 0 \\; 1 \\; 1\\,]$. $R_3 \\leftarrow R_3 + R_1$ gives $[\\,0 \\; 0 \\; 1 \\; 1\\,]$. Then $R_3 \\leftarrow R_3 - R_2$ gives a zero row.\n\nThe echelon form is $\\begin{bmatrix} 1 & -1 & 2 & 0 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 0 & 0 \\end{bmatrix}$, with leading entries in columns 1 and 3.\n\nSo the answer is $(1, 3)$, and $\\{(1, 2, -1), (2, 5, -1)\\}$ is a basis for $\\operatorname{Col} A$.",
        verify: () =>
          rref([[1, -1, 2, 0], [2, -2, 5, 1], [-1, 1, -1, 1]]).pivots.map((c) => c + 1),
      },
      {
        id: "null-basis-size",
        prompt:
          "For the same matrix $A = \\begin{bmatrix} 1 & -1 & 2 & 0 \\\\ 2 & -2 & 5 & 1 \\\\ -1 & 1 & -1 & 1 \\end{bmatrix}$, how many vectors are in a basis for $\\operatorname{Nul} A$?",
        answer: { kind: "number", value: 2 },
        hint: "Each free variable gives one basis vector for $\\operatorname{Nul} A$.",
        solution:
          "From the previous problem, the pivots are in columns 1 and 3. So $x_1$ and $x_3$ are basic and $x_2$ and $x_4$ are free.\n\nThe general solution of $A\\mathbf{x} = \\mathbf{0}$ is a combination of one vector for each free variable, and those vectors are automatically independent. With $2$ free variables, a basis for $\\operatorname{Nul} A$ has $2$ vectors.",
        verify: () => 4 - rank([[1, -1, 2, 0], [2, -2, 5, 1], [-1, 1, -1, 1]]),
      },
      {
        id: "echelon-columns",
        prompt:
          "True or false: if $A$ row reduces to an echelon form $B$, then the pivot columns of $B$ form a basis for $\\operatorname{Col} A$.",
        answer: { kind: "choice", options: ["True", "False"], correct: 1 },
        hint: "Row operations keep the dependence relations among columns, but do they keep the columns themselves?",
        solution:
          "False. Row operations change the columns, so $\\operatorname{Col} B$ is usually different from $\\operatorname{Col} A$. For example, $A = \\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix}$ reduces to $B = \\begin{bmatrix} 1 \\\\ 0 \\end{bmatrix}$, and $(1, 0)$ is not in $\\operatorname{Col} A$.\n\nThe echelon form tells you which columns are pivot columns. You then take those columns from the original matrix $A$.",
      },
    ],
  },

  "coordinate-systems": {
    summary:
      "A basis gives every vector in a space a unique list of weights, called its coordinates. Coordinates turn any $n$-dimensional space into a copy of $\\mathbb{R}^n$, so we can compute in it with matrices.",
    blocks: [
      {
        type: "p",
        text: "The Unique Representation Theorem says that if $\\mathcal{B} = \\{\\mathbf{b}_1, \\dots, \\mathbf{b}_n\\}$ is a basis for $V$, then each $\\mathbf{x}$ in $V$ can be written as $\\mathbf{x} = c_1\\mathbf{b}_1 + \\cdots + c_n\\mathbf{b}_n$ in exactly one way. Spanning guarantees at least one way, and independence guarantees no more than one.",
      },
      {
        type: "definition",
        term: "Coordinate vector",
        text: "If $\\mathbf{x} = c_1\\mathbf{b}_1 + \\cdots + c_n\\mathbf{b}_n$, the $\\mathcal{B}$-coordinate vector of $\\mathbf{x}$ is $[\\mathbf{x}]_{\\mathcal{B}} = (c_1, \\dots, c_n)$. The map $\\mathbf{x} \\mapsto [\\mathbf{x}]_{\\mathcal{B}}$ is a one-to-one linear transformation from $V$ onto $\\mathbb{R}^n$, called the coordinate mapping.",
      },
      {
        type: "p",
        text: "In $\\mathbb{R}^n$, put the basis vectors into the change-of-coordinates matrix $P_{\\mathcal{B}} = [\\,\\mathbf{b}_1 \\; \\cdots \\; \\mathbf{b}_n\\,]$. Then $\\mathbf{x} = P_{\\mathcal{B}}[\\mathbf{x}]_{\\mathcal{B}}$. Since the columns form a basis, $P_{\\mathcal{B}}$ is invertible and $[\\mathbf{x}]_{\\mathcal{B}} = P_{\\mathcal{B}}^{-1}\\mathbf{x}$. In practice you usually row reduce $[\\,P_{\\mathcal{B}} \\mid \\mathbf{x}\\,]$ instead of finding the inverse.",
      },
      {
        type: "example",
        title: "Find $[\\mathbf{x}]_{\\mathcal{B}}$ for $\\mathbf{b}_1 = (2, 1)$, $\\mathbf{b}_2 = (-1, 1)$, $\\mathbf{x} = (4, 5)$",
        steps: [
          "We need $c_1(2, 1) + c_2(-1, 1) = (4, 5)$, which is $2c_1 - c_2 = 4$ and $c_1 + c_2 = 5$.",
          "Add the two equations: $3c_1 = 9$, so $c_1 = 3$.",
          "Then $c_2 = 5 - 3 = 2$.",
          "Check: $3(2, 1) + 2(-1, 1) = (4, 5)$. So $[\\mathbf{x}]_{\\mathcal{B}} = (3, 2)$.",
        ],
      },
      {
        type: "note",
        text: "Keep the two directions straight. Multiplying by $P_{\\mathcal{B}}$ turns coordinates into the actual vector. Going from the vector to coordinates needs $P_{\\mathcal{B}}^{-1}$, or a row reduction. Also, the number of entries in $[\\mathbf{x}]_{\\mathcal{B}}$ equals the number of basis vectors, not the size of the vectors themselves.",
      },
    ],
    keyIdeas: [
      "Each vector has exactly one coordinate vector relative to a given basis.",
      "$\\mathbf{x} = P_{\\mathcal{B}}[\\mathbf{x}]_{\\mathcal{B}}$ and $[\\mathbf{x}]_{\\mathcal{B}} = P_{\\mathcal{B}}^{-1}\\mathbf{x}$.",
      "To find coordinates, row reduce $[\\,\\mathbf{b}_1 \\; \\cdots \\; \\mathbf{b}_n \\mid \\mathbf{x}\\,]$.",
      "Coordinates let you treat polynomials and matrices as vectors in $\\mathbb{R}^n$.",
    ],
    problems: [
      {
        id: "coords-to-vector",
        prompt:
          "Let $\\mathcal{B} = \\{\\mathbf{b}_1, \\mathbf{b}_2\\}$ with $\\mathbf{b}_1 = (1, 2)$ and $\\mathbf{b}_2 = (3, 1)$. If $[\\mathbf{x}]_{\\mathcal{B}} = (2, -1)$, find $\\mathbf{x}$. Enter $\\mathbf{x}$ as a vector with 2 entries.",
        answer: { kind: "vector", value: [-1, 3] },
        hint: "The coordinates are the weights: $\\mathbf{x} = 2\\mathbf{b}_1 - \\mathbf{b}_2$.",
        solution:
          "By definition, $\\mathbf{x} = 2\\mathbf{b}_1 + (-1)\\mathbf{b}_2 = 2(1, 2) - (3, 1) = (2 - 3, 4 - 1)$.\n\nSo $\\mathbf{x} = (-1, 3)$.",
        verify: () => multiply([[1, 3], [2, 1]], [[2], [-1]]).map((r) => r[0]),
      },
      {
        id: "coords-r2",
        prompt:
          "Let $\\mathcal{B} = \\{(1, 1), (1, -1)\\}$ and $\\mathbf{x} = (5, 1)$. Find $[\\mathbf{x}]_{\\mathcal{B}}$ and enter it as $(c_1, c_2)$.",
        answer: { kind: "vector", value: [3, 2] },
        hint: "Solve $c_1 + c_2 = 5$ and $c_1 - c_2 = 1$.",
        solution:
          "We need $c_1(1, 1) + c_2(1, -1) = (5, 1)$, so $c_1 + c_2 = 5$ and $c_1 - c_2 = 1$.\n\nAdding gives $2c_1 = 6$, so $c_1 = 3$. Then $c_2 = 5 - 3 = 2$.\n\nCheck: $3(1, 1) + 2(1, -1) = (5, 1)$. So $[\\mathbf{x}]_{\\mathcal{B}} = (3, 2)$.",
        verify: () => multiply(inverse([[1, 1], [1, -1]]), [[5], [1]]).map((r) => r[0]),
      },
      {
        id: "coords-r3",
        prompt:
          "Let $\\mathcal{B} = \\{(1, 0, 0), (1, 1, 0), (1, 1, 1)\\}$ and $\\mathbf{x} = (3, -1, 2)$. Find $[\\mathbf{x}]_{\\mathcal{B}}$ and enter it as $(c_1, c_2, c_3)$.",
        answer: { kind: "vector", value: [4, -3, 2] },
        hint: "Write out the three equations. The last one has only $c_3$ in it, so work from the bottom up.",
        solution:
          "The equation $c_1(1, 0, 0) + c_2(1, 1, 0) + c_3(1, 1, 1) = (3, -1, 2)$ gives\n\n$c_1 + c_2 + c_3 = 3$, $c_2 + c_3 = -1$, and $c_3 = 2$.\n\nBack substitute: $c_3 = 2$, then $c_2 = -1 - 2 = -3$, then $c_1 = 3 - (-3) - 2 = 4$.\n\nCheck: $4(1, 0, 0) - 3(1, 1, 0) + 2(1, 1, 1) = (3, -1, 2)$. So $[\\mathbf{x}]_{\\mathcal{B}} = (4, -3, 2)$.",
        verify: () =>
          rref([[1, 1, 1, 3], [0, 1, 1, -1], [0, 0, 1, 2]]).rref.map((r) => r[3]),
      },
      {
        id: "coords-polynomial",
        prompt:
          "In $\\mathbb{P}_2$, let $\\mathcal{B} = \\{1 + t, \\; 1 - t, \\; t^2\\}$ and $\\mathbf{p}(t) = 4 + 2t + 5t^2$. Find $[\\mathbf{p}]_{\\mathcal{B}}$ and enter it as $(c_1, c_2, c_3)$.",
        answer: { kind: "vector", value: [3, 1, 5] },
        hint: "Expand $c_1(1 + t) + c_2(1 - t) + c_3t^2$ and match the constant term, the $t$ term, and the $t^2$ term.",
        solution:
          "Expand: $c_1(1 + t) + c_2(1 - t) + c_3t^2 = (c_1 + c_2) + (c_1 - c_2)t + c_3t^2$.\n\nMatch with $4 + 2t + 5t^2$: $c_1 + c_2 = 4$, $c_1 - c_2 = 2$, and $c_3 = 5$.\n\nAdding the first two gives $2c_1 = 6$, so $c_1 = 3$ and $c_2 = 1$.\n\nSo $[\\mathbf{p}]_{\\mathcal{B}} = (3, 1, 5)$.",
        verify: () =>
          rref([[1, 1, 0, 4], [1, -1, 0, 2], [0, 0, 1, 5]]).rref.map((r) => r[3]),
      },
      {
        id: "coords-length",
        prompt:
          "True or false: if $\\mathcal{B}$ is a basis for a subspace $H$ of $\\mathbb{R}^5$ and $\\mathbf{x}$ is in $H$, then $[\\mathbf{x}]_{\\mathcal{B}}$ always has $5$ entries.",
        answer: { kind: "choice", options: ["True", "False"], correct: 1 },
        hint: "There is one coordinate for each basis vector.",
        solution:
          "False. The coordinate vector has one entry for each vector in $\\mathcal{B}$. If $H$ is a plane in $\\mathbb{R}^5$, then $\\mathcal{B}$ has $2$ vectors and $[\\mathbf{x}]_{\\mathcal{B}}$ has $2$ entries, even though $\\mathbf{x}$ itself has $5$.",
      },
    ],
  },

  "the-dimension-of-a-vector-space": {
    summary:
      "Every basis of a vector space has the same number of vectors, and that number is the dimension. Dimension measures the size of a space and tells you how many vectors you need to span it.",
    blocks: [
      {
        type: "p",
        text: "If a vector space $V$ has a basis with $n$ vectors, then any set in $V$ with more than $n$ vectors must be linearly dependent. It follows that every basis of $V$ has exactly $n$ vectors. This makes the next definition possible.",
      },
      {
        type: "definition",
        term: "Dimension",
        text: "If $V$ is spanned by a finite set, $V$ is finite-dimensional and $\\dim V$ is the number of vectors in any basis for $V$. The dimension of the zero space $\\{\\mathbf{0}\\}$ is $0$. If $V$ is not spanned by any finite set, it is infinite-dimensional.",
      },
      {
        type: "p",
        text: "Some standard values: $\\dim \\mathbb{R}^n = n$, and $\\dim \\mathbb{P}_n = n + 1$ because $\\{1, t, \\dots, t^n\\}$ is a basis. The subspaces of $\\mathbb{R}^3$ have dimension $0$ (the origin), $1$ (lines through the origin), $2$ (planes through the origin), or $3$ (all of $\\mathbb{R}^3$).",
      },
      {
        type: "p",
        text: "For a matrix, $\\dim \\operatorname{Nul} A$ is the number of free variables in $A\\mathbf{x} = \\mathbf{0}$, and $\\dim \\operatorname{Col} A$ is the number of pivot columns. The Basis Theorem adds a shortcut: in a $p$-dimensional space, any $p$ independent vectors form a basis, and any $p$ vectors that span form a basis.",
      },
      {
        type: "example",
        title: "Find $\\dim \\operatorname{Nul} A$ and $\\dim \\operatorname{Col} A$ for $A = \\begin{bmatrix} 1 & -2 & 0 & 3 & 1 \\\\ 0 & 0 & 1 & -1 & 2 \\\\ 2 & -4 & 1 & 5 & 4 \\end{bmatrix}$",
        steps: [
          "Row reduce. $R_3 \\leftarrow R_3 - 2R_1$ gives $[\\,0 \\; 0 \\; 1 \\; -1 \\; 2\\,]$. Then $R_3 \\leftarrow R_3 - R_2$ gives a zero row.",
          "The echelon form has pivots in columns 1 and 3 only.",
          "There are $2$ pivot columns, so $\\dim \\operatorname{Col} A = 2$.",
          "The free variables are $x_2$, $x_4$, and $x_5$, so $\\dim \\operatorname{Nul} A = 3$. Notice $2 + 3 = 5$, the number of columns.",
        ],
      },
      {
        type: "note",
        text: "Dimension counts basis vectors, not entries. A plane through the origin in $\\mathbb{R}^3$ has dimension $2$ even though its vectors have $3$ entries. Also, a spanning set may contain extra vectors, so count only the independent ones.",
      },
    ],
    keyIdeas: [
      "All bases of a space have the same size, and that size is the dimension.",
      "$\\dim \\mathbb{R}^n = n$ and $\\dim \\mathbb{P}_n = n + 1$.",
      "$\\dim \\operatorname{Col} A$ is the number of pivot columns; $\\dim \\operatorname{Nul} A$ is the number of free variables.",
      "In a $p$-dimensional space, more than $p$ vectors are dependent and fewer than $p$ cannot span.",
    ],
    problems: [
      {
        id: "dim-of-span",
        prompt:
          "Find the dimension of $\\operatorname{Span}\\{(1, 2, 3), (2, 4, 6), (1, 0, 1)\\}$.",
        answer: { kind: "number", value: 2 },
        hint: "Is one of the vectors a multiple of another?",
        solution:
          "The second vector is $2$ times the first, so it adds nothing to the span.\n\nThe vectors $(1, 2, 3)$ and $(1, 0, 1)$ are not multiples of each other, so they are independent. They form a basis for the span, and the dimension is $2$.",
        verify: () => spanBasis([[1, 2, 3], [2, 4, 6], [1, 0, 1]]).dimension,
      },
      {
        id: "dim-p3",
        prompt: "What is $\\dim \\mathbb{P}_3$, the space of polynomials of degree at most $3$?",
        answer: { kind: "choice", options: ["$3$", "$4$", "$5$"], correct: 1 },
        hint: "Write down the standard basis and count it.",
        solution:
          "The standard basis for $\\mathbb{P}_3$ is $\\{1, t, t^2, t^3\\}$. It has $4$ vectors, so $\\dim \\mathbb{P}_3 = 4$.",
      },
      {
        id: "dim-nul",
        prompt:
          "Find $\\dim \\operatorname{Nul} A$ for $A = \\begin{bmatrix} 1 & 3 & -2 & 4 \\\\ 2 & 6 & -4 & 8 \\\\ 0 & 1 & 1 & -1 \\end{bmatrix}$.",
        answer: { kind: "number", value: 2 },
        hint: "Row reduce and count the free variables.",
        solution:
          "Row 2 is $2$ times row 1, so $R_2 \\leftarrow R_2 - 2R_1$ gives a zero row. Swap it to the bottom to get $\\begin{bmatrix} 1 & 3 & -2 & 4 \\\\ 0 & 1 & 1 & -1 \\\\ 0 & 0 & 0 & 0 \\end{bmatrix}$.\n\nThe pivots are in columns 1 and 2, so $x_3$ and $x_4$ are free.\n\nThere are $2$ free variables, so $\\dim \\operatorname{Nul} A = 2$.",
        verify: () => 4 - rank([[1, 3, -2, 4], [2, 6, -4, 8], [0, 1, 1, -1]]),
      },
      {
        id: "dim-param-subspace",
        prompt:
          "Let $H$ be the set of all vectors of the form $(a - 3b + c, \\; 2a - 6b + 2c, \\; b - c)$, where $a$, $b$, $c$ are any real numbers. Find $\\dim H$.",
        answer: { kind: "number", value: 2 },
        hint: "Write the vector as $a\\mathbf{v}_1 + b\\mathbf{v}_2 + c\\mathbf{v}_3$, then check for dependence.",
        solution:
          "Split by parameter: $(a - 3b + c, 2a - 6b + 2c, b - c) = a(1, 2, 0) + b(-3, -6, 1) + c(1, 2, -1)$. So $H = \\operatorname{Span}\\{\\mathbf{v}_1, \\mathbf{v}_2, \\mathbf{v}_3\\}$ with $\\mathbf{v}_1 = (1, 2, 0)$, $\\mathbf{v}_2 = (-3, -6, 1)$, $\\mathbf{v}_3 = (1, 2, -1)$.\n\nCheck for dependence: $-2\\mathbf{v}_1 - \\mathbf{v}_2 = (-2 + 3, -4 + 6, 0 - 1) = (1, 2, -1) = \\mathbf{v}_3$. So $\\mathbf{v}_3$ is redundant.\n\n$\\mathbf{v}_1$ and $\\mathbf{v}_2$ are not multiples of each other (look at the third entries), so they form a basis for $H$. Therefore $\\dim H = 2$.",
        verify: () => spanBasis([[1, 2, 0], [-3, -6, 1], [1, 2, -1]]).dimension,
      },
      {
        id: "three-span-r4",
        prompt: "True or false: a set of $3$ vectors can span $\\mathbb{R}^4$.",
        answer: { kind: "choice", options: ["True", "False"], correct: 1 },
        hint: "How many vectors does every basis of $\\mathbb{R}^4$ have?",
        solution:
          "False. $\\dim \\mathbb{R}^4 = 4$. If $3$ vectors spanned $\\mathbb{R}^4$, we could shrink them to a basis with at most $3$ vectors. But every basis of $\\mathbb{R}^4$ has exactly $4$ vectors, so that is impossible.\n\nIn matrix terms, a $4 \\times 3$ matrix has at most $3$ pivots, so it cannot have a pivot in all $4$ rows.",
      },
    ],
  },
};
