// /app/lib/theorems.ts
//
// Theorem statements and proofs for every section, keyed by section slug.
// These used to live in Postgres; they were copied out of the live site on
// 2026-12-04 so the site builds without a database. Strings are HTML with
// LaTeX ($...$ and $$...$$), rendered by react-latex-next.

import { newProof } from "./proofs";

export interface Theorem {
  name: string;
  statement: string;
  /** Empty when no proof has been written yet. */
  proof: string;
}

export const THEOREMS: Record<string, Theorem[]> = {
  "row-reductions-and-echelon-forms": [
    {
      "name": "Theorem - Uniqueness of the Reduced Echelon Form",
      "statement": "Each matrix is row equivalent to one and only one reduced echelon matrix.",
      "proof": "<h3>Proof:</h3>\n<p>Let $ A $ be some matrix, we want to prove that every matrix is row equivalent to exactly one reduced echelon matrix.</p>\n<p>Let us assume that a matrix $ A $ is row equivalent to more than one reduced echelon matrix. Specifically, suppose there exist two reduced echelon matrices \n$ B $ and $ C $ such that both are row equivalent to $ A $.</p>\n<p>Since both $ B $ and $ C $ are row equivalent to $ A $, there exist sequences of row operations that transform $ A $ into $ B $ and $ A $ into $ C $.</p>\n<p>Since row operations preserve the pivot positions, the pivot positions in $ B $ must be the same as those in $ A $. Similarly, the pivot positions in $ C $ must also match those in $ A $.</p>\n<p>Since both $ B $ and $ C $ are in reduced echelon form and have the same pivot positions, they must be identical. This contradicts our assumption that $ B $ and $ C $ \nare distinct reduced echelon matrices. Therefore, the assumption that a matrix can be row equivalent to more than one reduced echelon matrix is false. It follows that every matrix is row equivalent to exactly one reduced echelon matrix.</p>"
    },
    {
      "name": "Theorem - Existence and Uniqueness Theorem",
      "statement": "A linear system is consistent if and only if the rightmost column of the augmented matrix is not a pivot column.",
      "proof": "<h3>Important:</h3>\n<p>For this proof, since it is an \"if and only if,\" we need to prove both the forward phase (denoted as $\\Rightarrow$) and the backward phase (denoted as $\\Leftarrow$) of the theorem.</p>\n\n<p>Lets first do the forward phase of the proof: A linear system is consistent if the rightmost column of the augmented matrix is not a pivot column.</p>\n\n<h3>Proof $\\Rightarrow$ (By contradiction):</h3>\n<p>Lets assume that a linear system is consistent if the rightmost column of the augmented matrix is a pivot column. \nNow, let $A$ be the augmented matrix for this system, and let $A$ be in reduced echelon form. We can denote the columns of $A$ as \n$[x_{1} x_{2} x_{3} \\dots x_n \\mid b]$, where $b$ is the augmented column. Recall that all values above and below a pivot position are zeroed out, and since we have a pivot position in our augmented column, we have a row in the form $[0\\, 0\\, \\dots\\, 0 \\mid b]$, where $b$ is the pivot position.</p>\n\n<p>Looking at this system as an equation, we get $0x_{1} + 0x_{2} + 0x_{3} + \\dots + 0x_{n} = b$, where $b$ is non-zero (by the definition of pivot position). Since $b$ is non-zero, we have $0 + 0 + 0 + \\dots + 0 = b$, which is an inconsistent system since $0 + 0 + \\dots + 0$ cannot equal a non-zero number. This is a contradiction to our original assumption that a linear system is consistent if the rightmost column of the augmented matrix is a pivot column.</p>\n\n<p>Now, lets do the backward phase: If the rightmost column of the augmented matrix is not a pivot column, then the linear system is consistent.</p>\n\n<h3>Proof $\\Leftarrow$ (By contradiction):</h3>\n<p>Assume that if the rightmost column of the augmented matrix is not a pivot column, then the linear system is inconsistent. In reduced echelon form, this implies that there will never be a row in the form $[0\\, 0\\, \\dots\\, 0 \\mid b]$ with $b \\neq 0$, because we originally stated that the rightmost column of the augmented matrix is not a pivot column. Since no contradictions arise from this, the system must be consistent. Therefore, if the rightmost column is not a pivot column, then the system is consistent.</p>"
    },
    {
      "name": "Theorem",
      "statement": "A nonzero matrix can be row reduced (via elementary row operations) into an infinite number of echelon forms",
      "proof": "<h3>Proof:</h3>\nSuppose we have a non-zero matrix A, let U be an echelon form of A and let $c,d \\in \\mathbb{R}$ be non-zero scalars such that \n$c \\ne d$. Let $U'$ be obtained by mutiplying a pivot row in $U$ by a non-zero scalar $c$ and let $U''$ be obtained by multiplying a pivot\nrow in $U$ by some scalar $d$. Since the scalars $c$ and $d$ can never be equal then the matrix $U' \\ne U''$. Since we are scaling\nby different numbers we can generate an infinite number of echelon forms of A."
    }
  ],
  "vector-equations": [
    {
      "name": "Theorem - Parallelogram Rule for Addition",
      "statement": "If $\\vec{u}, \\vec{v} \\in \\mathbb{R}^2$ are represented by two vectors, the parallelogram formed by these two vectors has a diagonal that represents the sum of the vectors.",
      "proof": "Proof:\n\nLet $\\vec{u}$ and $\\vec{v}$ be vectors in $\\mathbb{R}^2$. Lets denote $\\vec{u}$ as $\\begin{bmatrix} u_1 \\\\ u_2 \\end{bmatrix}$ and similarly, lets denote $\\vec{v}$ as $\\begin{bmatrix} v_1 \\\\ v_2 \\end{bmatrix}$. Recall that we can add two vectors in the same dimensional space, and the sum of the two vectors is the sum of their corresponding entries. Thus,\n$$\n\\vec{u} + \\vec{v} = \\begin{bmatrix} u_1 \\\\ u_2 \\end{bmatrix} + \\begin{bmatrix} v_1 \\\\ v_2 \\end{bmatrix} = \\begin{bmatrix} u_1 + v_1 \\\\ u_2 + v_2 \\end{bmatrix}.\n$$\nIn the plane, both vectors $\\vec{u}$ and $\\vec{v}$ can be represented as points with coordinates $ P(u_1, u_2) $ and $ Q(v_1, v_2) $, both starting from the origin $ O(0, 0) $.\n\nConsider the parallelogram with vertices at $ O(0, 0) $, $ P(u_1, u_2) $, $ Q(v_1, v_2) $, and $ R(x, y) $. We aim to show that the point $ R $ is the sum of both vectors, i.e., $ R = \\vec{u} + \\vec{v} $.\n\nTo prove this, we will demonstrate that the diagonals of the parallelogram bisect each other, which is a defining property of parallelograms.\n\nLet the midpoint of the diagonal $ PQ $ be denoted by $ M_1 $, where:\n$$\nM_1 = \\left( \\frac{u_1 + v_1}{2}, \\frac{u_2 + v_2}{2} \\right).\n$$\n\nSimilarly, let the midpoint of the diagonal $ OR $ be denoted by $ M_2 $, where:\n$$\nM_2 = \\left( \\frac{0 + x}{2}, \\frac{0 + y}{2} \\right) = \\left( \\frac{x}{2}, \\frac{y}{2} \\right).\n$$\n\nSince the diagonals of a parallelogram bisect each other, we must have $ M_1 = M_2 $. Therefore, by equating the components of $ M_1 $ and $ M_2 $, we obtain:\n$$\n\\frac{u_1 + v_1}{2} = \\frac{x}{2} \\quad \\text{and} \\quad \\frac{u_2 + v_2}{2} = \\frac{y}{2}.\n$$\n\nSolving these equations, we find:\n$$\nx = u_1 + v_1 \\quad \\text{and} \\quad y = u_2 + v_2.\n$$\n\nThus, the coordinates of the point $ R $ are $ R(x, y) = (u_1 + v_1, u_2 + v_2) $, which confirms that $ R = \\vec{u} + \\vec{v} $.\n\nThis proves that the fourth vertex $ R $ of the parallelogram corresponds to the sum of the two vectors $ \\vec{u} $ and $ \\vec{v} $."
    },
    {
      "name": "Theorem - Algebraic Properties of Vectors in $ \\mathbb{R}^n $",
      "statement": "<div style=\"text-align: center;\">\n\tLet $ \\vec{u}, \\vec{v}, \\vec{w} \\in \\mathbb{R}^n $ and scalars $ a, b \\in \\mathbb{R} $. The following vector properties are extensions of the axiomatic basis for the real number system.\n<br>\n    <p><b>1. Commutative Property of Addition for Vectors</b><br>\n    $ \\vec{u} + \\vec{v} = \\vec{v} + \\vec{u} $</p>\n    <p><b>2. Associative Property of Addition for Vectors</b><br>\n    $ (\\vec{u} + \\vec{v}) + \\vec{w} = \\vec{u} + (\\vec{v} + \\vec{w}) $</p>\n    <p><b>3. Additive Identity of Vectors</b><br>\n    $ \\vec{u} + \\vec{0} = \\vec{u} $</p>\n    <p><b>4. Additive Inverse of Vectors</b><br>\n    $ \\vec{u} + (-\\vec{u}) = \\vec{0} $</p>\n    <p><b>5. Scalar Distributive Property onto Vectors</b><br>\n    $ a(\\vec{u} + \\vec{v}) = a\\vec{u} + a\\vec{v} $</p>\n    <p><b>6. Scalar Associative Property of Multiplication with a Vector</b><br>\n    $ (ab)\\vec{u} = a(b\\vec{u}) $</p>\n    <p><b>7. Multiplicative Identity of Vectors</b><br>\n    $ 1\\vec{u} = \\vec{u} $</p>\n</div>",
      "proof": "<div class=\"proof-container\">\n  <p>\n    </p><h3>Proof - Commutative Property of Addition for Vectors:</h3>\n    Let $ \\vec{u} = (u_{1}, u_{2}, \\dots, u_{n}) $ and let $ \\vec{v} = (v_{1}, v_{2}, \\dots, v_{n}) $.<br><br>\n    $ \\vec{u} + \\vec{v} = (u_{1} + v_{1}, u_{2} + v_{2}, \\dots, u_{n} + v_{n}) $ (Definition of vector addition)<br><br>\n    $ = (v_{1} + u_{1}, v_{2} + u_{2}, \\dots, v_{n} + u_{n}) $ (Commutativity of addition in $ \\mathbb{R} $)<br><br>\n    $ = \\vec{v} + \\vec{u} $ (Definition of vector addition)\n  <p></p>\n  <p>\n    </p><h3>Proof - Associative Property of Addition for Vectors:</h3>\n\tLet $ \\vec{u} = (u_1, u_2, \\dots, u_n) $, $ \\vec{v} = (v_1, v_2, \\dots, v_n) $, and $ \\vec{w} = (w_1, w_2, \\dots, w_n) $.<br><br>\n\t$(\\vec{u} + \\vec{v}) + \\vec{w} = ((u_1 + v_1) + w_1, (u_2 + v_2) + w_2, \\dots, (u_n + v_n) + w_n)$ (Definition of vector addition)<br><br>\n\t$\\ = (u_1 + (v_1 + w_1), u_2 + (v_2 + w_2), \\dots, u_n + (v_n + w_n))$ (Commutativity of addition in $\\mathbb{R}$)<br><br>\n\t$\\ = \\vec{u} + (\\vec{v} + \\vec{w})$\n  <p></p>\n  <p>\n    </p><h3>Proof - Additive Identity of Vectors:</h3>\n\tLet $ \\vec{u} = (u_1, u_2, \\dots, u_n) $ and we know that the $\\vec{0} = (0 ,0 ,\\dots, 0) $ (For this proof, the zero vector is of the same size as $\\vec{u}$).<br><br>\n\t$\\vec{u} + \\vec{0}= (u_1 + 0, u_2 +0, \\dots, u_n + 0)$ (Definition of vector addition)<br><br>\n\t$\\ = (u_1, u_2, \\dots, u_n)$<br><br>\n\t$= \\vec{u}$\n  <p></p>\n  <p>\n    </p><h3>Proof - Additive Inverse of Vectors:</h3>\n\tLet $ \\vec{u} = (u_1, u_2, \\dots, u_n) $ and let $ \\vec{-u} = (-u_1, -u_2, \\dots, -u_n) $<br><br>\n\t$\\vec{u} + (\\vec{-u})\\ = (u_1 + (-u_1), u_2 + (-u_2),\\dots, (u_n + (-u_n))$ (Definition of vector addition)<br><br>\n\t$= (0,0,\\dots,0)$\n\t$=\\vec{0}$\n  <p></p>\n\t\n  <p>\n    </p><h3>Proof - Scalar Distributive Property onto Vectors:</h3>\n\tLet $ \\vec{u} = (u_1, u_2, \\dots, u_n) $, $ \\vec{w} = (w_1, w_2, \\dots, w_n)$ and let some scalar $a \\in \\mathbb{R}$<br><br>\n\t$a(\\vec{u} + \\vec{w}) = a(u_{1} + w_{1}, u_{2} + w_{2}, \\dots, u_{n} + w_{n})$ (Definition of vector addition)<br><br>\n\t$= (au_1 + aw_1, au_2 + aw_2,\\dots,au_n + aw_n)$\n  <p></p>\n\n  <p>\n    </p><h3>Proof - Scalar Associative Property of Multiplication with a Vector:</h3>\n\tLet $a, b \\in \\mathbb{R}^n$ and let $\\vec{u} = (u_1, u_2, \\dots, u_n)$<br><br>\n\tThen we have that<br><br>\n\t$ab(\\vec{u})= ab(u_1, u_2, \\dots, u_n) $<br><br>\n\t$= (abu_1, abu_2, \\dots, abu_n)$<br><br>\n\t$= (a(bu_1), a(bu_2), \\dots, a(bu_n))$<br><br>\n\t$= a(bu_1, bu_2, \\dots, bu_n)$<br><br>\n\t$=a(b\\vec{u})$\n  <p></p>\n  <p>\n    </p><h3>Proof - Multiplicative Identity of Vectors:</h3>\n\tLet $\\vec{u} = (u_1, u_2, \\dots, u_n)$ <br><br>\n\tIf we multiply $\\vec{u}$ by 1 we get 1 $\\cdot$ $\\vec{u}$ <br><br>\n\t$= 1(u_1, u_2,\\dots,u_n)$<br><br>\n\t$=(1u_1, 1u_2,\\dots, 1u_n)$<br><br>\n\t$=(u_1, u_2,\\dots,u_n)$<br><br>\n\t$= \\vec{u}$\n  <p></p>\n</div>"
    },
    {
      "name": "Theorem",
      "statement": "A vector equation\n\t $$c_1\\vec{v}_{1} + c_2\\vec{v}_{2} + \\dots + c_n\\vec{v}_{n}\\ = \\vec{b}$$\n\thas the same solution set as the linear system whose augmented matrix is\n\t$$[\\vec{v}_{1}, \\vec{v}_{2},\\dots,\\vec{v}_{n}, \\vec{b}]$$",
      "proof": "Proof: Given a valid solution $c_1, c_2,\\dots,c_p \\in \\mathbb{R}$ exists for $\\vec{b} =\n\tc_1\\vec{v}_{1} + c_2\\vec{v}_{2} + \\dots + c_p\\vec{v}_{p}$ where $\\vec{v}_{1},\\vec{v}_{2},\\dots,\\vec{v}_{p} \\in \\mathbb{R}^{n}$. Recall that we can write $\\vec{b} = c_1\\vec{v}_{1} + c_2\\vec{v}_{2} + \\dots + c_p\\vec{v}_{p}$ as<br><br>\n\t$c_1 \\left( \\begin{array}{c} v_{11} \\\\ v_{12} \\\\ \\vdots \\\\ v_{1n} \\end{array} \\right) + c_2\\left( \\begin{array}{c} v_{21} \\\\ v_{22} \\\\ \\vdots \\\\ v_{2n} \\end{array} \\right) + \\cdots + \n\tc_p\\left( \\begin{array}{c} v_{p1} \\\\ v_{p2} \\\\ \\vdots \\\\ v_{pn} \\end{array} \\right) = \\left( \\begin{array}{c} b_1 \\\\ b_2 \\\\ \\vdots \\\\ b_n \\end{array} \\right) $<br><br>\n\tWe can express this as a system of linear equations now:<br><br>\n      $ \n        \\left\\{\n        \\begin{array}{l}\n          c_{1}v_{11} + c_{2}v_{21} + \\dots + c_{p}v_{p1} = b_1 \\\\\\\\\n          c_{2}v_{12} + c_{2}v_{22} + \\dots + c_{p}v_{p2} = b_2 \\\\\\\\\n\t\t  \\dots \\\\\\\\\n\t\t  c_{p}v_{1n} + c_{2}v_{2n} + \\dots + c_{p}v_{pn} = b_n \\\\\\\\\n        \\end{array}\n        \\right.\n      $<br><br>\n\tSince we have a system of equations now we can create an augmented matrix for this system:<br><br>\n\t    $$\n    \\left[\n      \\begin{array}{cccc|c}\n        v_{11} & v_{21} & \\cdots & v_{p1} & b_1 \\\\\\\\\n        v_{12} & v_{22} & \\cdots & v_{p2} & b_2 \\\\\\\\\n        \\vdots & \\vdots & \\ddots & \\vdots & \\vdots \\\\\\\\\n        v_{1n} & v_{2n} & \\cdots & v_{pn} & b_n\n      \\end{array}\n    \\right]\n    $$<br><br>\n\tThis in turn can now be written in the following form:\n\t\t    $$\n    \\left[\n      \\begin{array}{cccc|c}\n        \\vec{v}_{1} & \\vec{v}_{2} & \\cdots & \\vec{v}_{p} & b_n\n      \\end{array}\n    \\right]\n    $$<br><br>\n\tSince the solution $c_1, c_2,\\dots,c_p$ holds true for $\\vec{b} =\n\tc_1\\vec{v}_{1} + c_2\\vec{v}_{2} + \\dots + c_p\\vec{v}_{p}$ then it must also follow that the solution holds \n\ttrue for [$\\begin{array}{cccc|c} \\vec{v}_{1} & \\vec{v}_{2} & \\cdots & \\vec{v}_{p} & b_n \\end{array}$] since we showed\n\tthat they are both equivelant."
    },
    {
      "name": "Theorem",
      "statement": "$\\vec{b}$ can be generated  by a linear combination of the vectors\n\t{$\\vec{v}_1,\\vec{v}_2,\\dots,\\vec{v}_p$} if and only if there is a solution to the vector\n\tequation $x_1\\vec{v}_1 + x_2\\vec{v}_2+\\cdots+x_p\\vec{v}_p = \\vec{b}$",
      "proof": "<p>\n\t$\\Leftrightarrow$ $\\vec{b}$ can be generated by a linear combination of the vectors\n    {$\\vec{v}_1,\\vec{v}_2,\\cdots,\\vec{v}_{p}$}.<br><br>\n    $\\Leftrightarrow$ There exist some weights $(c_1, c_2,\\cdots, c_p)$ such that $c_1\\vec{v}_1 + c_2\\vec{v}_2 +\\cdots+c_p\\vec{v}_p = \\vec{b}$.<br><br>\n    $\\Leftrightarrow$ There is a solution to the vector equation $x_1\\vec{v}_1 + x_2\\vec{v}_2 + \\cdots + x_p\\vec{v}_p = \\vec{b}$ where $x_1 = c_1, x_2 = c_2, \\cdots, x_p = c_p$\n    </p>"
    }
  ],
  "matrix-equation-axb": [
    {
      "name": "Theorem",
      "statement": "The solution set for a matrix equation is the same as the solution set for the \n\tassociated vector equation. This, in turn, is the same as the solution set for the \n\tunderlying system of linear equations",
      "proof": "<h3>Proof:</h3>\n\t<p>Let some $mxn$ matrix $A = [\\vec{a}_1 \\ \\vec{a}_2 \\ \\cdots \\ \\vec{a}_n], \\vec{x} =\n\t\\left[\\begin{array}{c} x_1 \\\\x_2 \\\\\\vdots \\\\x_n\\end{array}\\right] \\in \\mathbb{R}^{n} $\n\tand let the matrix equation $A\\vec{x}=\\vec{b}$ have a valid solution. <br><br>\n\tSince $A\\vec{x}$ has a valid solution $\\vec{b}$ we can write $\\vec{b}$ as a linear\n\tcombination of the columns of $A$ and the weights in $\\vec{x}$.<br><br>\n\t$$x_1\\vec{a}_1 + x_2\\vec{a}_2 + \\cdots + x_n\\vec{a}_n = \\vec{b}$$ since the matrix equation has a valid solution\n\tit must follow that the corresponding vector equation has the same solution set.<br><br> Now, we can construct\n\tan augmented matrix from this:<br><br>\n\t\t$$\\left[\n\t\\begin{array}{cccc|c}\n\ta_{11} & a_{21} & \\cdots & a_{n1} & b_1 \\\\\n\ta_{12} & a_{22} & \\cdots & a_{n2} & b_2 \\\\\n\t\\vdots & \\vdots & \\ddots & \\vdots & \\vdots \\\\\n\ta_{1m} & a_{2m} & \\cdots & a_{nm} & b_n\n\t\\end{array}\n\t\\right]$$\n\tFrom this we can now construct a system of linear equations\n\t      $$\n        \\left\\{\n        \\begin{array}{l}\n          x_{1}a_{11} + x_{2}a_{21} + \\dots + x_{n}a_{n1} = b_1 \\\\\\\\\n          x_{2}a_{12} + x_{2}a_{22} + \\dots + x_{n}a_{n2} = b_2 \\\\\\\\\n\t\t  \\dots \\\\\\\\\n\t\t  x_{n}a_{1m} + x_{2}a_{2m} + \\dots + x_{n}a_{nm} = b_n \\\\\\\\\n        \\end{array}\n        \\right.\n      $$<br><br>\n\tSince the solution ($x_1, x_2,\\cdots,x_n$) is valid for the matrix equation it must also follow that it is valid for the assocaited vector\n\tequation and for the associated system of equations since we showed that they are all equivelant.\n\t</p>"
    },
    {
      "name": "Theorem",
      "statement": "The matrix equation $A\\vec{x}=\\vec{b}$ has a solution if and only if $\\vec{b}$ is a linear combination of the columns of $A$.",
      "proof": "<h3>Proof $\\rightarrow$:</h3>\n\t<p>\n\tSuppose the matrix equation $A\\vec{x}=\\vec{b}$ has a solution. Let $A$ be an $mxn$ matrix\n\twhere $A = [\\vec{a}_1 \\ \\vec{a}_2 \\ \\cdots \\ \\vec{a}_{n}]$ and let $x = \n\t\\left[ \\begin{array}{c} x_1 \\\\ x_2 \\\\ \\vdots \\\\ x_n \\end{array} \\right]$.<br><br> \n\tWe can rewrite this as the following vector equation:\n\t$$x_1\\vec{a}_1 + x_2\\vec{a}_2 + \\cdots + x_n\\vec{a}_n = \\vec{b}$$\n\t$\\vec{b}$ is generated as a linear comibination of the columns of $A$ and the weights\n\t$(x_1, x_2,\\cdots,x_n)$. Since the matrix equation has a solution, $\\vec{b}$ can be \n\tgenerated as a linear combination of the columns of $A$.\n\t</p>\n\t<h3>Proof $\\leftarrow$:</h3>\n\t<p>\n\tSuppose $\\vec{b}$ can be generated by a linear combination of the columns of\n\tsome matrix $A$. Let $A = [\\vec{a}_1 \\ \\vec{a}_2 \\ \\cdots \\ \\vec{a}_{n}]$, then there exist some weights\n\t$(x_1, x_2, \\cdots, x_n)$ that satisfy the following vector equation:\n\t$$x_1\\vec{a}_1 + x_2\\vec{a}_2 + \\cdots + x_n\\vec{a}_n = \\vec{b}$$\n\tWe can rewrite this as:\n\t$$[\\vec{a}_1 \\ \\vec{a}_2 \\ \\cdots \\ \\vec{a}_n]\\left[ \\begin{array}{c} x_1 \\\\ x_2 \\\\ \\vdots \\\\ x_n \\end{array} \\right]=\\vec{b}$$\n\tBy definition this is a matrix equation and can be written in the following form:\n\t$$A\\vec{x}=\\vec{b}$$\n\tSince  $\\vec{b}$ can be genereated by a linear combination of the columns of A it must\n\talso follow that the matrix equation has a solution because we showed that they are equivelant.\n\t</p>"
    },
    {
      "name": "Theorem",
      "statement": "Let $A$ be an $m \\times n$ matrix. Then the following statements are logically equivalent:\n\t<ol>\n     <li>For each $\\vec{b} \\in \\mathbb{R}^{m}$, the equation $A\\vec{x}=\\vec{b}$ has a solution.</li>\n     <li>For each $\\vec{b} \\in \\mathbb{R}^{m}$, $\\vec{b}$ is a linear combination of the columns of $A$.</li>\n     <li>The columns of $A$ span $\\mathbb{R}^{m}$.</li>\n     <li>$A$ has a pivot position in every row.</li>\n    </ol>",
      "proof": "<div>Please note that we have proved statement 1 given statement 2 and we have proved\n\tstatement 2 given statement 1 in a previous theorem. All other proof combinations will\n\tbe shown.</div>\n\t<h3>Proof (statement 1 given statement 3):</h3>\n\t<p>\n\tGiven the columns of some $m x n$ matrix $A$ span $\\mathbb{R}^{m}$ lets assume\n\tthe matrix equation $A\\vec{x}=\\vec{b}$ does not have a solution. Lets denote the columns\n\tof $A$ as [$\\vec{a}_1 \\ \\vec{a}_2 \\ \\cdots \\ \\vec{a}_n$]. By definiton \n\tSpan{$\\vec{a}_1, \\vec{a}_2, \\cdots, \\vec{a}_n$} is the set of all linear combinations of\n\t$\\vec{a}_1, \\vec{a}_2, \\cdots, \\vec{a}_n$ and since the columns of $A$ span \n\t$\\mathbb{R}^{m}$ it must be true that we can generate a vector $\\vec{b}$ as a linear\n\tcombination of the columns of $A$. More specifically, there exists a solution \n\t$x_1, x_2,\\cdots,x_n$ for the vector equation $x_1\\vec{a}_1 + x_2\\vec{a}_{2} + \\cdots\n\t+ x_n\\vec{a}_n = \\vec{b}$. Since we previously showed that a vector equation has the same\n\tsolution set to its associated matrix equation then $x_1\\vec{a}_1 + x_2\\vec{a}_{2} + \\cdots\n\t+ x_n\\vec{a}_n = \\vec{b}$ has the same solution set as $A\\vec{x}=\\vec{b}$ but this is a\n\tcontradiction to our original assumption that the matrix equation does not have a solution.\n\t</p>\n\t<h3>Proof (statement 3 given statement 1):</h3>\n\t<p>\n\tGiven that for each $\\vec{b} \\in \\mathbb{R}^{m}$, $A\\vec{x}=\\vec{b}$ has a solution lets\n\tdenote the columns of some $mxn$ matrix $A$ as $\\vec{a}_1 \\ \\vec{a}_2 \\ \\cdots \\vec{a}_n \\in \\mathbb{R}^m$ and \n\tlet $x = \\begin{bmatrix} x_1 \\\\ x_2 \\\\ \\vdots \\\\ x_n \\end{bmatrix}$. We can rewrite \n\tthis equation now in the following form: $$[\\vec{a}_1 \\ \\vec{a}_2 \\ \\cdots \\ \\vec{a}_n]\n\t\\begin{bmatrix} x_1 \\\\ x_2 \\\\ \\vdots \\\\ x_n \\end{bmatrix}=\\vec{b}$$\n\tWhich in turn can now be written in the following form:\n\t$$x_1\\vec{a}_1 + x_2\\vec{a}_2 + \\cdots + x_n\\vec{a}_n = \\vec{b}$$\n\tSince the solution holds for the intial matrix equation, it must also hold for the vector\n\tequation because we have shown that they are equivelant. Furthermore, since we\n\tcan generate some $\\vec{b}$ as a linear combination of the columns of $A$ it must also\n\tbe true that the columns of $A$ Span $\\mathbb{R}^{m}$.\n\t</p>\n\t<h3>Proof (statement 1 given statement 4):</h3>\n\t<p>\n\tGiven that some $mxn$ matrix $A$ has a pivot in each row, lets denote the columns of \n\t$A$ as $\\vec{a}_1 \\ \\vec{a}_2 \\ \\cdots \\vec{a}_n$. Since we have a pivot in each row of\n\tthe coefficient matrix then it must also be true that the associated augmented matrix of $A$\n\twill never have a pivot in the augmented column. Since no contradictions can arise from this,\n\tthe system will always have a consistent solution. Then there exists weights \n\t$x_1, x_2, \\cdots, x_n \\in \\mathbb{R}$ such that $x_1\\vec{a}_1 + x_2\\vec{a}_2 + \\cdots\n\t+ x_n\\vec{a}_n = \\vec{b}$ will always have a solution for each $\\vec{b} \\in \\mathbb{R}^m$\n\tbecause we have m pivot columns. Since the vector equation will always have a valid solution\n\tand since we have already shown that a vector equation has the same solution set as the \n\tassociated matrix equation, then it must follow that the matrix equation has a solution for\n\teach $\\vec{b} \\in \\mathbb{R}^m$\n\t</p>\n\t<h3>Proof (statement 4 given statement 1):</h3>\n\t<p>\n\tGiven that for each $\\vec{b} \\in \\mathbb{R}^{m}$, $A\\vec{x}=\\vec{b}$ has a solution\n\tlets assume that $A$ does not have a pivot position in each row. Then there exists\n\ta row in the form of [$0 \\ 0 \\ \\cdots \\ 0 \\ b$] where b is the augmented column. Now, \n\twe are given that for each $\\vec{b} \\in \\mathbb{R}^{m}$, $A\\vec{x}=\\vec{b}$ \n\thas a solution this means that there exists a solution where b is non-zero but this is a\n\tcontradiction to our original assumption because if b is non-zero then our system is inconsistent\n\tand we already stated that the matrix equation has a solution for each $\\vec{b} \\in \\mathbb{R}^m$\n\t</p>"
    },
    {
      "name": "Theorem",
      "statement": "If $A$ is an $m \\times n$ matrix, $\\vec{u}$ and $\\vec{v}$ are vectors in $\\mathbb{R}^n$, and $c$ is a scalar, then the following statements are true:<br><br>\n1. $A(\\vec{u} + \\vec{v}) = A\\vec{u} + A\\vec{v}$<br><br>\n2. $A(c\\vec{u}) = c(A\\vec{u})$",
      "proof": "<h3>Proof(Statement one):</h3>\n\t<p> \n\tLet $A = [\\vec{a}_1 \\ \\vec{a}_2 \\ \\cdots \\ \\vec{a}_n]$, \n\t$\\vec{u} = (u_1 \\ u_2 \\ \\cdots \\ u_n)  $ and \n\t$\\vec{v} = (v_1 \\ v_2\\ \\cdots \\ \\_n)$\n\t</p>"
    },
    {
      "name": "Theorem",
      "statement": "If $\\vec{x} \\in \\mathbb{R}^{n}$, then $I_{n}\\vec{x} = \\vec{x}$",
      "proof": "<h3>Proof:</h3>\n    <p>\n    Suppose $\\vec{x} \\in \\mathbb{R}^n$ lets assume that $I_n \\vec{x} \\ne \\vec{x}$,\n    where $I_n$ is the $n \\times n$ identity matrix. This implies that there is\n\tat least one component of $I_n \\vec{x}$ that is different from the \n\tcorresponding component of $\\vec{x}$. By definition, $I_n$ has 1s on \n\tthe main diagonal and 0s elsewhere. Therefore, each component of \n\t$I_n \\vec{x}$ is simply the corresponding component of $\\vec{x}$. \n\tThere cannot exist a value in the main diagonal of $I_n$ that is not 1, \n\tnor can there be a value elsewhere that affects $\\vec{x}$ due to the 0s. \n    Then it must be true that $I_n \\vec{x} = \\vec{x}$, which is a contradiction \n\tto our assumption that $I_n \\vec{x} \\ne \\vec{x}$. It must be true that \n\t$I_n \\vec{x} = \\vec{x}$ for all $\\vec{x} \\in \\mathbb{R}^n$.\n    </p>"
    }
  ],
  "solution-sets-of-linear-systems": [
    {
      "name": "Theorem",
      "statement": "A homogenous system is always consistent",
      "proof": "<h3>Proof:</h3>\n\t<p>\n\tLet $ A\\vec{x} = \\vec{0} $ be a homogeneous system, where $ A = [\\vec{a}_1 \\ \\vec{a}_2 \\ \\cdots \\ \\vec{a}_n] $. The augmented matrix for this system will always be in the form:\n\t$$\n\t[\\vec{a}_1 \\ \\vec{a}_2 \\ \\cdots \\ \\vec{a}_n \\ \\vec{0}]\n\t$$\n\t\n\tSince the solution must always be $ \\vec{0} $, there can never be a pivot in the augmented column. Consequently, the system can never be inconsistent because there will never be a row in the form:\n\t\n\t$$\n\t[0 \\ 0 \\ \\cdots \\ 0 \\ b]\n\t$$\n\t\n\twhere $ b $ is a non-zero entry in the augmented column. For a homogeneous system, any value in the $ b $ column will always be zero. Therefore, a homogeneous system is always consistent.\n\t</p>"
    },
    {
      "name": "Theorem",
      "statement": "If the system is consistent, then the solution to the non-homogenous system\n\t$A\\vec{x}=\\vec{b}$ is the sum of the particular solution, $\\vec{p}$, to the\n\tnon-homogeneous system and a linear combination of the solutions to the related\n\thomogenous linear system $A\\vec{x}=\\vec{0}$",
      "proof": "Proof"
    },
    {
      "name": "Theorem",
      "statement": "The homogenous equation $A\\vec{x}=\\vec{0}$ has a non-trivial solution if and\n\tonly if the equation has at least one free variable.",
      "proof": "<h3>Proof:</h3>\n\t<p>\n\tLet $A=[a_1 \\ a_2 \\ \\cdots \\ a_n]$ and let $\\vec{x} = \\begin{bmatrix}x_1 \\\\\n\tx_2 \\\\ \\vdots \\\\ x_n \\end{bmatrix}$.<br><br>\n\tThe homogenous equation $A\\vec{x}=\\vec{0}$ has a non-trivial solution.<br><br>\n\t$\\leftrightarrow$ $x_1\\vec{a}_1 + x_2\\vec{a}_2 + \\cdots + x_n\\vec{a}_n \n\t= \\vec{0}$ has a non-trivial solution.<br><br>\n\t$\\leftrightarrow$ There exists some column in $A$ say $a_i$ where $a_i = \\vec{0}$. There also exists some component in $\\vec{x}$ say $x_i$ where $x \\ne 0$.\n\t<br><br>\n\t$\\leftrightarrow$ $A$ has a column of zeroes, so there must not be a pivot value in the entire column.<br><br>\n\t$\\leftrightarrow$ There is a free variable in our system.<br><br>\n\t</p>"
    }
  ],
  "linear-independence": [
    {
      "name": "Characterization of Linearly Dependent Sets",
      "statement": "A set of two or more vectors is linearly dependent if and only if at least one\n\tof the vectors is a linear combination of the others",
      "proof": "<h3>Proof</h3>\n    <p>\n    Let $\\{\\vec{u}_1, \\vec{u}_2, \\ldots, \\vec{u}_n\\}$ be a set of linearly dependent vectors, and let $c_1, c_2, \\ldots, c_n \\in \\mathbb{R}$.<br><br>\n    \n    $\\Leftrightarrow \\{\\vec{u}_1, \\vec{u}_2, \\ldots, \\vec{u}_n\\} \\text{ is linearly dependent}$<br><br>\n    \n    $\\Leftrightarrow c_1\\vec{u}_1 + c_2\\vec{u}_2 + \\ldots + c_n\\vec{u}_n = \\vec{0} \\text{ has non-trivial solutions}$<br><br>\n    \n    $\\Leftrightarrow c_1, c_2, \\ldots, c_n \\text{ are not all zero, where } c_i \\neq 0$<br><br>\n    \n    $\\Leftrightarrow -c_i\\vec{u}_i = c_1\\vec{u}_1 + c_2\\vec{u}_2 + \\ldots + c_{i-1}\\vec{u}_{i-1} + c_{i+1}\\vec{u}_{i+1} + \\ldots + c_n\\vec{u}_n$<br><br>\n    \n    $\\Leftrightarrow \\vec{u}_i = -\\frac{c_1}{c_i}\\vec{u}_1 - \\frac{c_2}{c_i}\\vec{u}_2 - \\ldots - \\frac{c_n}{c_i}\\vec{u}_n$<br><br>\n    \n    $\\Leftrightarrow \\vec{u}_i \\text{ is a linear combination of the other vectors}$\n    </p>"
    },
    {
      "name": "Theorem",
      "statement": "A set of two vectors is linearly independent if and only if the vectors are not\n\tmultiple of one another",
      "proof": "<h3>Proof (by contrapositive)</h3>\n    <p>\n    Let $\\{\\vec{u}, \\vec{v}\\}$ be a set of linearly dependent vectors, and let $c_1$ and $c_2$ be non-zero scalars.<br><br>\n    \n    $\\Leftrightarrow \\{\\vec{u}, \\vec{v}\\} \\text{ is linearly dependent}$<br><br>\n    \n    $\\Leftrightarrow c_1\\vec{u} + c_2\\vec{v} = \\vec{0} \\text{ has non-trivial solutions}$<br><br>\n    \n    $\\Leftrightarrow c_1\\vec{u} = -c_2\\vec{v}$<br><br>\n    \n    $\\Leftrightarrow \\vec{u} = -\\frac{c_2}{c_1}\\vec{v} \\quad \\text{where } c_1, c_2 \\neq 0$<br><br>\n    \n    $\\Leftrightarrow \\vec{u} \\text{ is a scalar multiple of } \\vec{v}$\n    </p>"
    },
    {
      "name": "Theorem",
      "statement": "Any set containing the zero vector is linearly dependent.",
      "proof": "<h3>Proof</h3>\n    <p>    \n    Let $\\{\\vec{u}_1, \\vec{u}_2, \\ldots, \\vec{u}_n\\}$ be a set containing the zero vector, say at $\\vec{u}_i$.\n    \n    Let $A = [\\vec{u}_1, \\vec{u}_2, \\ldots, \\vec{u}_n]$. Now, there exists a column of zeros at $\\vec{u}_i$. There is no pivot in this column, so a free variable exists.\n    \n    The equation $A\\vec{x} = \\vec{0}$ has a non-trivial solution. There exist weights $c_1, c_2, \\ldots, c_n$, not all zero, specifically $c_i \\neq 0$, such that:\n    \n    $$\n    c_1\\vec{u}_1 + c_2\\vec{u}_2 + \\ldots + c_n\\vec{u}_n = \\vec{0}\n    $$\n    \n    Thus, the set $\\{\\vec{u}_1, \\vec{u}_2, \\ldots, \\vec{u}_n\\}$ is linearly dependent.\n    </p>"
    },
    {
      "name": "Theorem",
      "statement": "A set of only one vector is linearly independent if and only if the vector is not the\n\tzero vector",
      "proof": "<h3>Proof (By contrapositive):</h3>\n\t<p>\n\tLet ${\\vec{v}}$ be a set of only one vector. <br><br>\n\t$\\leftrightarrow$ {$\\vec{v_1}$} is linearly dependent.<br><br>\n\t$\\leftrightarrow \\ x_1\\vec{v}_1 = \\vec{0}$ has a non-trivial solution.<br><br>\n\t$\\leftrightarrow \\ x_1 \\ne 0 $<br><br>\n\t$\\leftrightarrow \\vec{v_1} = \\vec{0}$\n\t</p>"
    },
    {
      "name": "Theorem",
      "statement": "The columns of a matrix $A$ are linearly independent if and only if the equation\n\t$A\\vec{x}=\\vec{0}$ has only the trivial solution.",
      "proof": "Let $A = [\\vec{a}_1 \\ \\vec{a}_2 \\ \\cdots \\ \\vec{a}_n]$ and let $\\vec{x}=\\begin{bmatrix} x_1 \\\\ x_2 \\\\ \n\t\\vdots \\\\ x_n \\end{bmatrix}$<br><br>\n\tThe columns of $A$ are linearly independent.<br><br>\n\t$\\leftrightarrow x_1\\vec{a}_1 + x_2\\vec{a}_2 + \\cdots + x_n\\vec{a}_n = \\vec{0}$ has only the trivial solution.<br><br>\n\t$\\leftrightarrow [\\vec{a}_1 \\ \\vec{a}_2 \\ \\cdots \\ \\vec{a}_n]\\begin{bmatrix} x_1 \\\\ x_2 \\\\ \n\t\\vdots \\\\ x_n \\end{bmatrix}$ has only the trivial solution.<br><br>\n\t$A\\vec{x}=\\vec{0}$ has only the trivial solution."
    },
    {
      "name": "Theorem",
      "statement": "If a set contains more vectors than the dimension of the vecctors, then the\n\tset is linearly dependent",
      "proof": "<h3>Proof</h3>\n    <p>\n    Let $ A = [\\vec{v}_1, \\vec{v}_2, \\ldots, \\vec{v}_n] $, where each $\\vec{v}_i$ has $ n $ entries. Then $ A $ is an $ m \\times n $ matrix. \n    \n    The equation $ A\\vec{x} = \\vec{0} $ corresponds to a system of $ m $ equations and $ n $ unknowns. If $ m > n $, then we have more unknowns than equations, and we will have a free variable in our system. By a previous theorem, $ A\\vec{x} = \\vec{0} $ has a non-trivial solution, so the set of the columns of $ A $ is linearly dependent.\n    </p>"
    }
  ],
  "matrix-of-a-linear-transformation": [
    {
      "name": "Theorem",
      "statement": "Let $T: \\mathbb{R}^n \\mapsto \\mathbb{R}^n$ be a linear transformation.\n\tThen $T$ is one-to-one if and only if the equation $T(\\vec{x})=\\vec{0}$ has only the\n\ttrivial solution.",
      "proof": "<h3>Proof:</h3>\n<p>Let $ T: \\mathbb{R}^n \\to \\mathbb{R}^n $ be a linear transformation.</p>\n\n<p>$ \\Rightarrow $ Suppose that $ T $ is one-to-one. By definition, this means that no two distinct vectors in $ \\mathbb{R}^n $ map to the same vector under $ T $. Suppose $ T(\\vec{x}) = \\vec{0} $ for some $ \\vec{x} \\neq \\vec{0} $. Then $ T(\\vec{0}) = T(\\vec{x}) = \\vec{0} $, which contradicts the one-to-one property. Thus, $ T(\\vec{x}) = \\vec{0} $ implies $ \\vec{x} = \\vec{0} $.</p>\n\n<p>$ \\Leftarrow $ Suppose that $ T(\\vec{x}) = \\vec{0} $ has only the trivial solution. This means that if $ T(\\vec{x}_1) = T(\\vec{x}_2) $, then $ T(\\vec{x}_1 - \\vec{x}_2) = \\vec{0} $. By assumption, $ \\vec{x}_1 - \\vec{x}_2 = \\vec{0} $, so $ \\vec{x}_1 = \\vec{x}_2 $. Hence, $ T $ is one-to-one.</p>\n\n<p>Therefore, $ T $ is one-to-one if and only if the equation $ T(\\vec{x}) = \\vec{0} $ has only the trivial solution.</p>"
    },
    {
      "name": "Theorem",
      "statement": "Let $ T: \\mathbb{R}^n \\to \\mathbb{R}^m $ be a linear transformation and \n    let $ A $ be the standard matrix for $ T $. Then:<br><br>\n    a. $ T $ maps $ \\mathbb{R}^n $ onto $ \\mathbb{R}^m $ if and only if the columns\n    of $ A $ span $ \\mathbb{R}^m $;<br><br>\n    b. $ T $ is one-to-one if and only if the columns of $ A $ are linearly\n    independent.",
      "proof": "<h3>Proof (a):</h3>\n<p>\n\tSuppose $T: \\mathbb{R}^n \\to \\mathbb{R}^m$ is a linear transformation. Let $A$ be\nthe standard matrix for $T$.\n\t<br><br>\n\t$\\Leftrightarrow$ $T \\text{ maps } \\mathbb{R}^n \\text{ onto } \\mathbb{R}^m$.<br><br>\n    $\\Leftrightarrow$ $\\forall \\vec{b} \\in \\mathbb{R}^m, A\\vec{x} = \\vec{b} \\text{ has a solution.}$<br><br>\n    $\\Leftrightarrow$ $\\text{The augmented matrix } [A|\\vec{b}] \\text{ is consistent for all } \\vec{b}.$<br><br>\n    $\\Leftrightarrow$ $A \\text{ has a pivot in every row.}$<br><br>\n    $\\Leftrightarrow$ $\\text{The columns of } A \\text{ span } \\mathbb{R}^m.$\n\t\n\t</p><h3>Proof (b):</h3>\n<p>\n\tSuppose $T: \\mathbb{R}^n \\to \\mathbb{R}^m$ is a linear transformation. Let $A$ be\nthe standard matrix for $T$.\n\t<br><br>\n    $\\Leftrightarrow$ $T \\text{ is one-to-one.}$<br><br>\n    $\\Leftrightarrow$ $A\\vec{x} = \\vec{b} \\text{ has at most one solution.}$<br><br>\n    $\\Leftrightarrow$ $A\\vec{x} = \\vec{0} \\text{ has only the trivial solution.}$<br><br>\n    $\\Leftrightarrow$ $\\text{The columns of } A \\text{ are linearly independent.}$\n</p>"
    },
    {
      "name": "Theorem",
      "statement": "Let $ T: \\mathbb{R}^n \\to \\mathbb{R}^m $ be a linear transformation. Then there exists a unique matrix $ A $ such that\n\t$$\n\tT(x) = Ax \\text{ for all } x \\in \\mathbb{R}^n.\n\t$$\n\tIn fact, $ A $ is the $ m \\times n $ matrix whose $ j $-th column is the vector $ T(e_j) $, where $ e_j $ is the $ j $-th column of the identity<br>matrix in $ \\mathbb{R}^n $:\n\t$$\n\tA = [T(e_1) \\ \\cdots \\ T(e_n)].\n\t$$",
      "proof": "<h3>Proof:</h3>\n<p>\nLet $\\vec{x} = I_n \\vec{x} = [\\vec{e}_1 \\ \\cdots \\ \\vec{e}_n]\\vec{x} = x_1\\vec{e}_1 + \\cdots + x_n\\vec{e}_n$, where $\\{\\vec{e}_1, \\cdots, \\vec{e}_n\\}$ are the standard basis vectors of $\\mathbb{R}^n$.<br><br>\nSince $T$ is linear:<br><br>\n$\nT(\\vec{x}) = T(x_1\\vec{e}_1 + \\cdots + x_n\\vec{e}_n) = x_1T(\\vec{e}_1) + \\cdots + x_nT(\\vec{e}_n).\n$<br><br>\nThis can be expressed as:<br><br>\n$\nT(\\vec{x}) = [T(\\vec{e}_1) \\ \\cdots \\ T(\\vec{e}_n)]\n\\begin{bmatrix}\nx_1 \\\\ \n\\vdots \\\\ \nx_n\n\\end{bmatrix}.\n$<br><br>\nNow let $A = [T(\\vec{e}_1) \\ \\cdots \\ T(\\vec{e}_n)]$. Then:<br><br>\n$\nT(\\vec{x}) = A\\vec{x}.\n$<br><br>\nSince $T$ is a linear transformation, the columns of $A$ are uniquely determined by $T(\\vec{e}_j)$ for $j = 1, \\dots, n$. Therefore, $A$ is unique.<br><br>\nThus, $T(\\vec{x}) = A\\vec{x}$ for all $\\vec{x} \\in \\mathbb{R}^n$, where $A = [T(\\vec{e}_1) \\ \\cdots \\ T(\\vec{e}_n)]$.\n</p>"
    }
  ],
  "matrix-operations": [
    {
      "name": "Theorem",
      "statement": "Let $ A $, $ B $, and $ C $ be matrices of the same size, and let $ r $ and $ s $ be scalars.<br><br>\n\n    <ol type=\"a\">\n        <li> $ A + B = B + A $ </li>\n        <li> $ (A + B) + C = A + (B + C) $ </li>\n        <li> $ A + 0 = A $ </li>\n        <li> $ r(A + B) = rA + rB $ </li>\n        <li> $ (r + s)A = rA + sA $ </li>\n        <li> $ r(sA) = (rs)A $ </li>\n    </ol>",
      "proof": "<h3>Proof (a):</h3>\n<p>\nLet $ A = \\begin{bmatrix} \\vec{a}_1 & \\vec{a}_2 & \\dots & \\vec{a}_n \\end{bmatrix} $, $ B = \\begin{bmatrix} \\vec{b}_1 & \\vec{b}_2 & \\dots & \\vec{b}_n \\end{bmatrix} $ <br><br>\n\n$ A + B = \\begin{bmatrix} \\vec{a}_1 & \\vec{a}_2 & \\dots & \\vec{a}_n \\end{bmatrix} + \\begin{bmatrix} \\vec{b}_1 & \\vec{b}_2 & \\dots & \\vec{b}_n \\end{bmatrix} $ <br><br>\n$ = \\begin{bmatrix} \\vec{a}_1 + \\vec{b}_1 & \\vec{a}_2 + \\vec{b}_2 & \\dots & \\vec{a}_n + \\vec{b}_n \\end{bmatrix} $ <br><br>\n$ = \\begin{bmatrix} \\vec{b}_1 + \\vec{a}_1 & \\vec{b}_2 + \\vec{a}_2 & \\dots & \\vec{b}_n + \\vec{a}_n \\end{bmatrix} $ <br><br>\n$ = B + A $ <br><br>\n</p>\n\t\n<h3>Proof (b):</h3>\n<p>\nLet $ A = \\begin{bmatrix} \\vec{a}_1 & \\vec{a}_2 & \\dots & \\vec{a}_n \\end{bmatrix} $, $ B = \\begin{bmatrix} \\vec{b}_1 & \\vec{b}_2 & \\dots & \\vec{b}_n \\end{bmatrix} $, and $ C = \\begin{bmatrix} \\vec{c}_1 & \\vec{c}_2 & \\dots & \\vec{c}_n \\end{bmatrix} $ <br><br>\n\n$ (A + B) + C = \\left( \\begin{bmatrix} \\vec{a}_1 + \\vec{b}_1 & \\vec{a}_2 + \\vec{b}_2 & \\dots & \\vec{a}_n + \\vec{b}_n \\end{bmatrix} \\right) + \\begin{bmatrix} \\vec{c}_1 & \\vec{c}_2 & \\dots & \\vec{c}_n \\end{bmatrix} $ <br><br>\n$ = \\begin{bmatrix} (\\vec{a}_1 + \\vec{b}_1) + \\vec{c}_1 & (\\vec{a}_2 + \\vec{b}_2) + \\vec{c}_2 & \\dots & (\\vec{a}_n + \\vec{b}_n) + \\vec{c}_n \\end{bmatrix} $ <br><br>\n$ = \\begin{bmatrix} \\vec{a}_1 + (\\vec{b}_1 + \\vec{c}_1) & \\vec{a}_2 + (\\vec{b}_2 + \\vec{c}_2) & \\dots & \\vec{a}_n + (\\vec{b}_n + \\vec{c}_n) \\end{bmatrix}$ <br><br>\n$ = \\begin{bmatrix} \\vec{a}_1 & \\vec{a}_2 & \\dots & \\vec{a}_n \\end{bmatrix} + \\left( \\begin{bmatrix} \\vec{b}_1 & \\vec{b}_2 & \\dots & \\vec{b}_n \\end{bmatrix} + \\begin{bmatrix} \\vec{c}_1 & \\vec{c}_2 & \\dots & \\vec{c}_n \\end{bmatrix} \\right) $ <br><br>\n$ = A + (B + C) $\n</p>\n\t<h3>Proof (c):</h3>\n<p>\nLet $ A = \\begin{bmatrix} \\vec{a}_1 & \\vec{a}_2 & \\dots & \\vec{a}_n \\end{bmatrix} $.<br><br>\n$ A + 0 = \\begin{bmatrix} \\vec{a}_1 & \\vec{a}_2 & \\dots & \\vec{a}_n \\end{bmatrix} + \\begin{bmatrix} \\vec{0} & \\vec{0} & \\dots & \\vec{0} \\end{bmatrix} $<br><br>\n$ = \\begin{bmatrix} \\vec{a}_1 + \\vec{0} & \\vec{a}_2 + \\vec{0} & \\dots & \\vec{a}_n + \\vec{0} \\end{bmatrix} $<br><br>\n$ = \\begin{bmatrix} \\vec{a}_1 & \\vec{a}_2 & \\dots & \\vec{a}_n \\end{bmatrix} $<br><br>\n$ = A $.\n</p>\n\n<h3>Proof (d):</h3>\n<p>\nLet $ A = \\begin{bmatrix} \\vec{a}_1 & \\vec{a}_2 & \\dots & \\vec{a}_n \\end{bmatrix} $ and $ B = \\begin{bmatrix} \\vec{b}_1 & \\vec{b}_2 & \\dots & \\vec{b}_n \\end{bmatrix} $.<br><br>\n$ r(A + B) = r\\left( \\begin{bmatrix} \\vec{a}_1 + \\vec{b}_1 & \\vec{a}_2 + \\vec{b}_2 & \\dots & \\vec{a}_n + \\vec{b}_n \\end{bmatrix} \\right) $<br><br>\n$ = \\begin{bmatrix} r(\\vec{a}_1 + \\vec{b}_1) & r(\\vec{a}_2 + \\vec{b}_2) & \\dots & r(\\vec{a}_n + \\vec{b}_n) \\end{bmatrix} $<br><br>\n$ = \\begin{bmatrix} r\\vec{a}_1 + r\\vec{b}_1 & r\\vec{a}_2 + r\\vec{b}_2 & \\dots & r\\vec{a}_n + r\\vec{b}_n \\end{bmatrix} $<br><br>\n$ = rA + rB $.\n</p>\n\n<h3>Proof (e):</h3>\n<p>\nLet $ A = \\begin{bmatrix} \\vec{a}_1 & \\vec{a}_2 & \\dots & \\vec{a}_n \\end{bmatrix} $.<br><br>\n$ (r + s)A = (r + s)\\begin{bmatrix} \\vec{a}_1 & \\vec{a}_2 & \\dots & \\vec{a}_n \\end{bmatrix} $<br><br>\n$ = \\begin{bmatrix} (r + s)\\vec{a}_1 & (r + s)\\vec{a}_2 & \\dots & (r + s)\\vec{a}_n \\end{bmatrix} $<br><br>\n$ = \\begin{bmatrix} r\\vec{a}_1 + s\\vec{a}_1 & r\\vec{a}_2 + s\\vec{a}_2 & \\dots & r\\vec{a}_n + s\\vec{a}_n \\end{bmatrix} $<br><br>\n$ = \\begin{bmatrix} r\\vec{a}_1 & r\\vec{a}_2 & \\dots & r\\vec{a}_n \\end{bmatrix} + \\begin{bmatrix} s\\vec{a}_1 & s\\vec{a}_2 & \\dots & s\\vec{a}_n \\end{bmatrix} $<br><br>\n$ = rA + sA $.\n</p>\n\n<h3>Proof (f):</h3>\n<p>\nLet $ A = \\begin{bmatrix} \\vec{a}_1 & \\vec{a}_2 & \\dots & \\vec{a}_n \\end{bmatrix} $.<br><br>\n$ r(sA) = r\\left(s\\begin{bmatrix} \\vec{a}_1 & \\vec{a}_2 & \\dots & \\vec{a}_n \\end{bmatrix} \\right) $<br><br>\n$ = r\\begin{bmatrix} s\\vec{a}_1 & s\\vec{a}_2 & \\dots & s\\vec{a}_n \\end{bmatrix} $<br><br>\n$ = \\begin{bmatrix} r(s\\vec{a}_1) & r(s\\vec{a}_2) & \\dots & r(s\\vec{a}_n) \\end{bmatrix} $<br><br>\n$ = \\begin{bmatrix} (rs)\\vec{a}_1 & (rs)\\vec{a}_2 & \\dots & (rs)\\vec{a}_n \\end{bmatrix} $<br><br>\n$ = (rs)A $.\n</p>"
    },
    {
      "name": "Theorem",
      "statement": "Let $ A $ and $ B $ denote matrices whose sizes are appropriate for the following sums and products.<br><br>\n\n    <ol type=\"a\">\n        <li> $ (A^T)^T = A $ </li>\n        <li> $ (A + B)^T = A^T + B^T $ </li>\n        <li> For any scalar $ r $, $ (rA)^T = rA^T $ </li>\n        <li> $ (AB)^T = B^T A^T $ </li>\n    </ol>",
      "proof": "<h3>Proof (a):</h3>\n<p>\nLet $ A $ be an $ m \\times n $ matrix. By the definition of the transpose, the $(i, j)$-th entry of $ A^T $ is $ (A^T)_{ij} = A_{ji} $.<br><br>\nTaking the transpose again, the $(i, j)$-th entry of $ (A^T)^T $ becomes $ ((A^T)^T)_{ij} = (A^T)_{ji} = A_{ij} $.<br><br>\nThen $ (A^T)^T = A $.\n</p>\n\n<h3>Proof (b):</h3>\n<p>\nLet $ A $ and $ B $ be $ m \\times n $ matrices. The $(i, j)$-th entry of $ A + B $ is $ (A + B)_{ij} = A_{ij} + B_{ij} $.<br><br>\nTaking the transpose, the $(i, j)$-th entry of $ (A + B)^T $ is $ ((A + B)^T)_{ij} = (A + B)_{ji} = A_{ji} + B_{ji} $.<br><br>\nThe $(i, j)$-th entry of $ A^T + B^T $ is also $ (A^T + B^T)_{ij} = A_{ji} + B_{ji} $.<br><br>\nSo $ (A + B)^T = A^T + B^T $.\n</p>\n\n<h3>Proof (c):</h3>\n<p>\nLet $ A $ be an $ m \\times n $ matrix and $ r $ be a scalar. The $(i, j)$-th entry of $ rA $ is $ (rA)_{ij} = r(A_{ij}) $.<br><br>\nTaking the transpose, the $(i, j)$-th entry of $ (rA)^T $ is $ ((rA)^T)_{ij} = (rA)_{ji} = r(A_{ji}) $.<br><br>\nThe $(i, j)$-th entry of $ rA^T $ is $ (rA^T)_{ij} = r(A^T)_{ij} = r(A_{ji}) $.<br><br>\nThen $ (rA)^T = rA^T $.\n</p>\n\n<h3>Proof (d):</h3>\n<p>\nLet $ A $ be an $ m \\times n $ matrix and $ B $ be an $ n \\times p $ matrix. The $(i, j)$-th entry of $ AB $ is $ (AB)_{ij} = \\sum_{k=1}^n A_{ik}B_{kj} $.<br><br>\nTaking the transpose, the $(i, j)$-th entry of $ (AB)^T $ is $ ((AB)^T)_{ij} = (AB)_{ji} = \\sum_{k=1}^n A_{jk}B_{ki} $.<br><br>\nThe $(i, j)$-th entry of $ B^T A^T $ is $ (B^T A^T)_{ij} = \\sum_{k=1}^n (B^T)_{ik}(A^T)_{kj} $.<br><br>\nBy the definition of the transpose, $ (B^T)_{ik} = B_{ki} $ and $ (A^T)_{kj} = A_{jk} $.<br><br>\nThen $ (B^T A^T)_{ij} = \\sum_{k=1}^n B_{ki}A_{jk} $.<br><br>\nSo $ (AB)^T = B^T A^T $.\n</p>"
    },
    {
      "name": "Theorem",
      "statement": "Let $ A $ be an $ m \\times n $ matrix, and let $ B $ and $ C $ have sizes for which the indicated sums and products are defined.<br><br>\n\n    <ol type=\"a\">\n        <li> $ A(BC) = (AB)C $ (associative law of multiplication) </li>\n        <li> $ A(B + C) = AB + AC $ (left distributive law) </li>\n        <li> $ (B + C)A = BA + CA $ (right distributive law) </li>\n        <li> $ r(AB) = (rA)B = A(rB) $ for any scalar $ r $ </li>\n        <li> $ I_m A = A = A I_n $ (identity for matrix multiplication) </li>\n    </ol>",
      "proof": "<h3>Proof (a):</h3>\n<p>\nLet $ A $ be an $ m \\times n $ matrix, $ B $ an $ n \\times p $ matrix, and $ C $ a $ p \\times q $ matrix.<br><br>\nDefine the product $ BC $ as:\n$$\n(BC)_{ij} = \\sum_{k=1}^p b_{ik} c_{kj}.\n$$\nNow, multiply $ A $ with $ BC $. The $(i, j)$-th entry of $ A(BC) $ is:\n$$\n(A(BC))_{ij} = \\sum_{k=1}^n a_{ik} (BC)_{kj} = \\sum_{k=1}^n a_{ik} \\left( \\sum_{l=1}^p b_{kl} c_{lj} \\right).\n \\\\= \\sum_{k=1}^n \\sum_{l=1}^p a_{ik} b_{kl} c_{lj}.\n$$\nNext, compute $ AB $ first. The $(i, k)$-th entry of $ AB $ is:\n$$\n(AB)_{il} = \\sum_{k=1}^n a_{ik} b_{kl}.\n$$\nNow multiply $ AB $ with $ C $. The $(i, j)$-th entry of $ (AB)C $ is:\n$$\n((AB)C)_{ij} = \\sum_{l=1}^p (AB)_{il} c_{lj} = \\sum_{l=1}^p \\left( \\sum_{k=1}^n a_{ik} b_{kl} \\right) c_{lj}.\n\\\\= \\sum_{k=1}^n \\sum_{l=1}^p a_{ik} b_{kl} c_{lj}.\n$$\nSince the entries of $ A(BC) $ and $ (AB)C $ are identical, we have:\n$$\nA(BC) = (AB)C.\n$$\n</p>\n\n<h3>Proof (b):</h3>\n<p>\nLet $ A $, $ B $, and $ C $ be matrices such that $ A(B + C) $ is defined.<br><br>\nBy definition of matrix addition:\n$$\nB + C = \\begin{bmatrix} b_{ij} + c_{ij} \\end{bmatrix}.\n$$\n$$\nA(B + C) = A\\begin{bmatrix} b_{ij} + c_{ij} \\end{bmatrix} = \\begin{bmatrix} \\sum_{j=1}^n a_{ij}(b_{jk} + c_{jk}) \\end{bmatrix}.\n$$\nDistributing:\n$$\nA(B + C) = \\begin{bmatrix} \\sum_{j=1}^n a_{ij}b_{jk} \\end{bmatrix} + \\begin{bmatrix} \\sum_{j=1}^n a_{ij}c_{jk} \\end{bmatrix} \\\\= AB + AC.\n$$\n</p>\n\n<h3>Proof (c):</h3>\n<p>\nLet $ A $, $ B $, and $ C $ be matrices such that $ (B + C)A $ is defined.<br><br>\n$$\nB + C = \\begin{bmatrix} b_{ij} + c_{ij} \\end{bmatrix}.\n$$\n$$\n(B + C)A = \\begin{bmatrix} b_{ij} + c_{ij} \\end{bmatrix}A = \\begin{bmatrix} \\sum_{j=1}^n (b_{ij} + c_{ij})a_{jk} \\end{bmatrix}.\n$$\nDistributing:\n$$\n(B + C)A = \\begin{bmatrix} \\sum_{j=1}^n b_{ij}a_{jk} \\end{bmatrix} + \\begin{bmatrix} \\sum_{j=1}^n c_{ij}a_{jk} \\end{bmatrix} \\\\= BA + CA. \n$$\n</p>\n\n<h3>Proof (d):</h3>\n<p>\nLet $ A $ and $ B $ be matrices such that $ AB $ is defined, and let $ r $ be a scalar.<br><br>\nBy definition of scalar multiplication:\n$$\nr(AB) = r\\begin{bmatrix} \\sum_{j=1}^n a_{ij}b_{jk} \\end{bmatrix} = \\begin{bmatrix} r\\sum_{j=1}^n a_{ij}b_{jk} \\end{bmatrix}.\n$$\nDistributing $ r $:\n$$\nr(AB) = \\begin{bmatrix} \\sum_{j=1}^n (ra_{ij})b_{jk} \\end{bmatrix} = (rA)B,\n$$\nand similarly:\n$$\nr(AB) = \\begin{bmatrix} \\sum_{j=1}^n a_{ij}(rb_{jk}) \\end{bmatrix} = A(rB).\n$$\nThus, $ r(AB) = (rA)B = A(rB) $.\n</p>\n\n<h3>Proof (e):</h3>\n<p>\nLet $ A $ be an $ m \\times n $ matrix, and let $ I_m $ and $ I_n $ be the identity matrices of size $ m \\times m $ and $ n \\times n $, respectively.<br><br>\nThe columns of $ A $ can be written as $ A\\vec{e}_j $, where $ \\vec{e}_j $ is the $ j $-th standard basis vector.<br><br>\nMultiplying $ I_m $ with $ A $:\n$$\nI_m A = \\begin{bmatrix} \\vec{e}_1 & \\cdots & \\vec{e}_m \\end{bmatrix} A = A.\n$$\nSimilarly:\n$$\nA I_n = A\\begin{bmatrix} \\vec{e}_1 & \\cdots & \\vec{e}_n \\end{bmatrix} = A.\n$$\nThus, $ I_m A = A $ and $ A I_n = A $.\n</p>"
    }
  ],
  "inverse-of-a-matrix": [
    {
      "name": "Theorem",
      "statement": "Let $ A = \\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix} $. If $ ad - bc \\neq 0 $, then $ A $ is invertible and\n\n    $$\n    A^{-1} = \\frac{1}{ad - bc} \\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix}\n    $$\n\n    If $ ad - bc = 0 $, then $ A $ is not invertible.",
      "proof": "<h3>Proof:</h3>\n<p>\nLet $ A = \\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix} $. To determine if $ A $ is invertible, augment $ A $ with the identity matrix $ I = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix} $ and row reduce:\n$$\n\\left[ \\begin{array}{cc|cc}\na & b & 1 & 0 \\\\\nc & d & 0 & 1\n\\end{array} \\right].\n$$\n</p>\n\n<p>\nFirst, divide row 1 by $ a $ (assuming $ a \\neq 0 $):\n$$\n\\left[ \\begin{array}{cc|cc}\n1 & \\frac{b}{a} & \\frac{1}{a} & 0 \\\\\nc & d & 0 & 1\n\\end{array} \\right].\n$$\nNext, subtract $ c \\times \\text{row 1} $ from row 2:\n$$\n\\left[ \\begin{array}{cc|cc}\n1 & \\frac{b}{a} & \\frac{1}{a} & 0 \\\\\n0 & d - \\frac{bc}{a} & -\\frac{c}{a} & 1\n\\end{array} \\right].\n$$\n</p>\n\n<p>\nNow, divide row 2 by $ d - \\frac{bc}{a} $:\n$$\n\\left[ \\begin{array}{cc|cc}\n1 & \\frac{b}{a} & \\frac{1}{a} & 0 \\\\\n0 & 1 & \\frac{-c}{ad - bc} & \\frac{a}{ad - bc}\n\\end{array} \\right].\n$$\nFinally, subtract $ \\frac{b}{a} \\times \\text{row 2} $ from row 1:\n$$\n\\left[ \\begin{array}{cc|cc}\n1 & 0 & \\frac{d}{ad - bc} & \\frac{-b}{ad - bc} \\\\\n0 & 1 & \\frac{-c}{ad - bc} & \\frac{a}{ad - bc}\n\\end{array} \\right].\n$$\n</p>\n\n<p>\nThe left side is now the identity matrix, and since $A$ can be row reduced to the identity matrix, we know that A is invertible. <br><br>\n$$\nA^{-1} = \\frac{1}{ad - bc} \\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix}.\n$$\nWe also know that if $ ad - bc = 0 $, the denominator is undefined, and $ A $ is not invertible. Thus, $ A $ is invertible if and only if $ ad - bc \\neq 0 $.\n</p>"
    },
    {
      "name": "Theorem",
      "statement": "An $ n \\times n $ matrix $ A $ is invertible if and only if $ A $ is row equivalent to $ I_n $, and in this case, any sequence of elementary row operations that reduces $ A $ to $ I_n $ also transforms $ I_n $ into $ A^{-1} $.",
      "proof": "<h3>Proof:</h3>\n<p>\nLet $ A $ be an $ n \\times n $ matrix. Suppose $ A $ is invertible. Since $ A $ is invertible then there exists a sequence of invertible elementary matrices $ E_p, \\dots, E_1 $ such that:\n$$\nE_p \\cdots E_1 A = I_n.\n$$\nEach $ E_i $ corresponds to an elementary row operation, which is invertible. Applying this sequence of operations reduces $ A $ to $ I_n $, so $ A $ is row-equivalent to $ I_n $.<br><br>\n\nConversely, suppose $ A $ is row-equivalent to $ I_n $. Then there exists a sequence of invertible elementary row operation matrices $ E_p, \\dots, E_1 $ such that:\n$$\nE_p \\cdots E_1 A = I_n.\n$$\nSince the product of invertible matrices is invertible, $ A $ must also be invertible.<br><br>\n\nTo find $ A^{-1} $, augment $ A $ with $ I_n $ to form:\n$$\n\\left[ \\begin{array}{c|c} A & I_n \\end{array} \\right].\n$$\nApply the same sequence of elementary row operations $ E_p, \\dots, E_1 $ that reduces $ A $ to $ I_n $. These operations simultaneously transform $ I_n $ into $ A^{-1} $, because the row operations correspond to multiplying $ A $ and $ I_n $ by the same sequence of invertible matrices. At the end of the process, the augmented matrix becomes:\n$$\n\\left[ \\begin{array}{c|c} I_n & A^{-1} \\end{array} \\right].\n$$\nThus, the sequence of row operations $ E_p, \\dots, E_1 $ that reduces $ A $ to $ I_n $ simultaneously transforms $ I_n $ into $ A^{-1} $.<br><br>\n\nTherefore, $ A $ is invertible if and only if $ A $ is row-equivalent to $ I_n $, and the sequence of elementary row operations $ E_p, \\dots, E_1 $ transforms $ I_n $ into $ A^{-1} $.\n</p>"
    },
    {
      "name": "Theorem",
      "statement": "a. If $ A $ is an invertible matrix, then $ A^{-1} $ is invertible and\n\n    $$\n    (A^{-1})^{-1} = A\n    $$\n\n    b. If $ A $ and $ B $ are $ n \\times n $ invertible matrices, then so is $ AB $, and the inverse of $ AB $ is the product of the inverses of $ A $ and $ B $ in the reverse order. That is,\n\n    $$\n    (AB)^{-1} = B^{-1}A^{-1}\n    $$\n\n    c. If $ A $ is an invertible matrix, then so is $ A^T $, and the inverse of $ A^T $ is the transpose of $ A^{-1} $. That is,\n\n    $$\n    (A^T)^{-1} = (A^{-1})^T\n    $$",
      "proof": "<h3>Proof:</h3>\n<p>\n<b>(a):</b> Suppose $ A $ is an invertible matrix. Then there exists a matrix $ A^{-1} $ such that:\n$$\nA A^{-1} = I \\quad \\text{and} \\quad A^{-1} A = I.\n$$\nLet $ B = (A^{-1})^{-1} $. Then $ A^{-1} B = I $ and $ B A^{-1} = I $. So then $ B $ must equal $ A $. Therefore, $ (A^{-1})^{-1} = A $.\n</p>\n\n<p>\n<b>(b):</b> Let $ A $ and $ B $ be $ n \\times n $ invertible matrices. \nSuppose $ C = B^{-1} A^{-1} $. Then we have that:\n$$\n(AB)(B^{-1} A^{-1}) = A(BB^{-1})A^{-1}\\\\ = A I A^{-1} = A A^{-1} = I,\n$$\nand:\n$$\n(B^{-1} A^{-1})(AB) = B^{-1} (A^{-1} A) B\\\\ = B^{-1} I B = B^{-1} B = I.\n$$\nSince both conditions hold, $ C = B^{-1} A^{-1} $. Thus, $ (AB)^{-1} = B^{-1} A^{-1} $.\n</p>\n\n<p>\n<b>(c):</b> Suppose $ A $ is an invertible matrix. Then $ A^{-1} $ exists such that:\n$$\nA A^{-1} = I \\quad \\text{and} \\quad A^{-1} A = I.\n$$\nTaking the transpose of both sides:\n$$\n(A A^{-1})^T = I^T \\quad \\text{and} \\quad (A^{-1} A)^T = I^T.\n$$\nBy the properties of transposes:\n$$\n(A^{-1})^T A^T = I \\quad \\text{and} \\quad A^T (A^{-1})^T = I.\n$$\nThus, $ (A^T)^{-1} = (A^{-1})^T $.\n</p>"
    },
    {
      "name": "Theorem",
      "statement": "If $ A $ is an invertible $ n \\times n $ matrix, then for each $ \\vec{b} $ in $ \\mathbb{R}^n $, the equation $ A\\vec{x} = \\vec{b} $ has the unique solution $ \\vec{x} = A^{-1}\\vec{b} $.",
      "proof": "<h3>Proof:</h3>\n<p>\nIf $ A $ is an invertible $ n \\times n $ matrix, then by definition, there exists $ A^{-1} $ such that:\n$$\nA A^{-1} = I \\quad \\text{and} \\quad A^{-1} A = I.\n$$\nSuppose we are solving the equation $ A \\vec{x} = \\vec{b} $ for $ \\vec{x} $. Since $ A $ is invertible, we can multiply both sides by $ A^{-1} $ on the left:\n$$\nA^{-1}(A \\vec{x}) = A^{-1} \\vec{b}.\n$$\nBy associativity of matrix multiplication, the left-hand side simplifies to:\n$$\n(A^{-1} A) \\vec{x} = A^{-1} \\vec{b}.\n$$\nSince $ A^{-1} A = I $, this becomes:\n$$\nI \\vec{x} = A^{-1} \\vec{b}.\n$$\nThus, $ \\vec{x} = A^{-1} \\vec{b} $.\n</p>\n\n<p>\nTo show uniqueness, suppose there exist two solutions, $ \\vec{x}_1 $ and $ \\vec{x}_2 $, such that:\n$$\nA \\vec{x}_1 = \\vec{b} \\quad \\text{and} \\quad A \\vec{x}_2 = \\vec{b}.\n$$\nSubtracting these equations gives:\n$$\nA (\\vec{x}_1 - \\vec{x}_2) = \\vec{0}.\n$$\nSince $ A $ is invertible, the only solution to $ A \\vec{z} = \\vec{0} $ is $ \\vec{z} = \\vec{0} $. Therefore:\n$$\n\\vec{x}_1 - \\vec{x}_2 = \\vec{0},\n$$\nwhich implies $ \\vec{x}_1 = \\vec{x}_2 $.\n</p>\n\n<p>\nThus, $ A \\vec{x} = \\vec{b} $ has the unique solution $ \\vec{x} = A^{-1} \\vec{b} $.\n</p>"
    }
  ],
  "characterizations-of-invertible-matrices": [
    {
      "name": "The Invertible Matrix Theorem",
      "statement": "Let $ A $ be a square $ n \\times n $ matrix. Then the following statements are equivalent. That is, for a given $ A $, the statements are either all true or all false.\n\n    <ol type=\"a\">\n        <li> $ A $ is an invertible matrix. </li>\n        <li> $ A $ is row equivalent to the $ n \\times n $ identity matrix. </li>\n        <li> $ A $ has $ n $ pivot positions. </li>\n        <li> The equation $ A\\vec{x} = 0 $ has only the trivial solution. </li>\n        <li> The columns of $ A $ form a linearly independent set. </li>\n        <li> The linear transformation $ \\vec{x} \\mapsto A\\vec{x} $ is one-to-one. </li>\n        <li> The equation $ A\\vec{x} = \\vec{b} $ has at least one solution for each $ \\vec{b} $ in $ \\mathbb{R}^n $. </li>\n        <li> The columns of $ A $ span $ \\mathbb{R}^n $. </li>\n        <li> The linear transformation $ \\vec{x} \\mapsto A\\vec{x} $ maps $ \\mathbb{R}^n $ onto $ \\mathbb{R}^n $. </li>\n        <li> There is an $ n \\times n $ matrix $ C $ such that $ CA = I $. </li>\n        <li> There is an $ n \\times n $ matrix $ D $ such that $ AD = I $. </li>\n        <li> $ A^T $ is an invertible matrix. </li>\n    </ol>",
      "proof": ""
    },
    {
      "name": "Theorem",
      "statement": "Let $ T : \\mathbb{R}^n \\to \\mathbb{R}^n $ be a linear transformation and let $ A $ be the standard matrix for $ T $. Then $ T $ is invertible if and only if $ A $ is an invertible matrix. In that case, the linear transformation $ S $ given by $ S(\\vec{x}) = A^{-1} \\vec{x} $ is the unique function satisfying (1) and (2).\n\n    $$\n    S(T(\\vec{x})) = \\vec{x} \\quad \\text{for all} \\quad \\vec{x} \\in \\mathbb{R}^n \\quad \\text{(1)}\n    $$\n\n    $$\n    T(S(\\vec{x})) = \\vec{x} \\quad \\text{for all} \\quad \\vec{x} \\in \\mathbb{R}^n \\quad \\text{(2)}\n    $$",
      "proof": ""
    }
  ],
  "properties-of-determinants": [
    {
      "name": "Theorem",
      "statement": "The determinant of an $ n \\times n $ matrix $ A $ can be computed by a cofactor expansion across any row or down any column. The expansion across the $ i $-th row using the cofactors is:\n\n    $$\n    \\text{det} A = a_{i1}C_{i1} + a_{i2}C_{i2} + \\cdots + a_{in}C_{in}\n    $$\n\n    The cofactor expansion down the $ j $-th column is:\n\n    $$\n    \\text{det} A = a_{1j}C_{1j} + a_{2j}C_{2j} + \\cdots + a_{nj}C_{nj}\n    $$",
      "proof": ""
    },
    {
      "name": "Theorem",
      "statement": "If $ A $ is a triangular matrix, then $ \\text{det} A $ is the product of the entries on the main diagonal of $ A $.",
      "proof": ""
    },
    {
      "name": "Theorem",
      "statement": "Let $ A $ be a square matrix.\n    \n    <ol type=\"a\">\n        <li> If a multiple of one row of $ A $ is added to another row to produce a matrix $ B $, then $ \\text{det} B = \\text{det} A $. </li>\n        <li> If two rows of $ A $ are interchanged to produce $ B $, then $ \\text{det} B = -\\text{det} A $. </li>\n        <li> If one row of $ A $ is multiplied by $ k $ to produce $ B $, then $ \\text{det} B = k \\cdot \\text{det} A $. </li>\n    </ol>",
      "proof": ""
    },
    {
      "name": "Theorem",
      "statement": "A square matrix $ A $ is invertible if and only if $ \\text{det} A \\neq 0 $.",
      "proof": ""
    },
    {
      "name": "Theorem",
      "statement": "If $ A $ is an $ n \\times n $ matrix, then $ \\text{det} A^T = \\text{det} A $.",
      "proof": ""
    },
    {
      "name": "Multiplicative Property",
      "statement": "If $ A $ and $ B $ are $ n \\times n $ matrices, then $ \\text{det} (AB) = (\\text{det} A)(\\text{det} B) $.",
      "proof": ""
    }
  ],
  "cramers-rules-volume-and-linear-transformations": [
    {
      "name": "Cramers Rule",
      "statement": "Let $ A $ be an invertible $ n \\times n $ matrix. For any $ \\vec{b} \\in \\mathbb{R}^n $, the unique solution $ \\vec{x} $ of $ A\\vec{x} = \\vec{b} $ has entries given by\n$$\nx_i = \\frac{\\det A_i(\\vec{b})}{\\det A}, \\quad i = 1, 2, \\dots, n\n$$",
      "proof": ""
    },
    {
      "name": "An Inverse Formula",
      "statement": "Let $ A $ be an invertible $ n \\times n $ matrix. Then <br><br>\n    $$\n    A^{-1} = \\frac{1}{\\det A} \\, \\text{adj} A\n    $$",
      "proof": ""
    }
  ],
  "vector-spaces-and-sub-spaces": [
    {
      "name": "Theorem",
      "statement": "If $ \\vec{v}_1, \\dots, \\vec{v}_p $ are in a vector space $ V $, then Span$ \\{ \\vec{v}_1, \\dots, \\vec{v}_p \\} $ is a subspace of $ V $.",
      "proof": "<h3>Proof:</h3>\n<p>\nLet $ \\vec{v}_1, \\dots, \\vec{v}_p $ be vectors in a vector space $ V $. The span of these vectors, denoted by $ \\text{Span}\\{\\vec{v}_1, \\dots, \\vec{v}_p\\} $, is the set of all linear combinations of $ \\vec{v}_1, \\dots, \\vec{v}_p $:<br><br>\n$\n\\text{Span}\\{\\vec{v}_1, \\dots, \\vec{v}_p\\} = \\{ c_1 \\vec{v}_1 + c_2 \\vec{v}_2 + \\dots + c_p \\vec{v}_p \\mid c_1, c_2, \\dots, c_p \\in \\mathbb{R} \\}.\n$\n<br><br>\nTo show that $ \\text{Span}\\{\\vec{v}_1, \\dots, \\vec{v}_p\\} $ is a subspace of $ V $, we verify the three subspace properties:\n</p>\n\n<p>\n1. <b>The zero vector is in $ \\text{Span}\\{\\vec{v}_1, \\dots, \\vec{v}_p\\} $:</b><br>\nLet $ c_1 = c_2 = \\dots = c_p = 0 $. Then:\n$$\nc_1 \\vec{v}_1 + c_2 \\vec{v}_2 + \\dots + c_p \\vec{v}_p = \\vec{0}.\n$$\nHence, $ \\vec{0} \\in \\text{Span}\\{\\vec{v}_1, \\dots, \\vec{v}_p\\} $.\n</p>\n\n<p>\n2. <b>Closed under addition:</b><br>\nLet $ \\vec{u}, \\vec{w} \\in \\text{Span}\\{\\vec{v}_1, \\dots, \\vec{v}_p\\} $. Then:\n$$\n\\vec{u} = a_1 \\vec{v}_1 + a_2 \\vec{v}_2 + \\dots + a_p \\vec{v}_p \\quad \\\\ \\quad \\vec{w} = b_1 \\vec{v}_1 + b_2 \\vec{v}_2 + \\dots + b_p \\vec{v}_p,\n$$\nwhere $ a_1, a_2, \\dots, a_p \\in \\mathbb{R} $ and $ b_1, b_2, \\dots, b_p \\in \\mathbb{R} $. Adding $ \\vec{u} $ and $ \\vec{w} $ gives:\n$$\n\\vec{u} + \\vec{w} = (a_1 + b_1)\\vec{v}_1 + (a_2 + b_2)\\vec{v}_2 + \\dots + (a_p + b_p)\\vec{v}_p.\n$$\nSince $ a_i + b_i \\in \\mathbb{R} $, $ \\vec{u} + \\vec{w} \\in \\text{Span}\\{\\vec{v}_1, \\dots, \\vec{v}_p\\} $.\n</p>\n\n<p>\n3. <b>Closed under scalar multiplication:</b><br>\nLet $ \\vec{u} \\in \\text{Span}\\{\\vec{v}_1, \\dots, \\vec{v}_p\\} $ and let $ c \\in \\mathbb{R} $. Then:\n$$\n\\vec{u} = a_1 \\vec{v}_1 + a_2 \\vec{v}_2 + \\dots + a_p \\vec{v}_p,\n$$\nwhere $ a_1, a_2, \\dots, a_p \\in \\mathbb{R} $. Multiplying by $ c $ gives:\n$$\nc \\vec{u} = (c a_1)\\vec{v}_1 + (c a_2)\\vec{v}_2 + \\dots + (c a_p)\\vec{v}_p.\n$$\nSince $ c a_i \\in \\mathbb{R} $, $ c \\vec{u} \\in \\text{Span}\\{\\vec{v}_1, \\dots, \\vec{v}_p\\} $.\n</p>\n\n<p>\nThus, $ \\text{Span}\\{\\vec{v}_1, \\dots, \\vec{v}_p\\} $ satisfies the conditions for a subspace of $ V $.\n</p>"
    }
  ],
  "null-spaces-column-spaces-and-linear-transformations": [
    {
      "name": "Theorem",
      "statement": "The column space of an $ m \\times n $ matrix $ A $ is all of $ \\mathbb{R}^m $ if and only if the equation $ A\\vec{x} = \\vec{b} $ has a solution for each $ \\vec{b} \\in \\mathbb{R}^m $.",
      "proof": "<h3>Proof:</h3>\n<p>\nWe want to prove that the column space of an $ m \\times n $ matrix $ A $ is all of $ \\mathbb{R}^m $ if and only if the equation $ A \\vec{x} = \\vec{b} $ has a solution for every $ \\vec{b} \\in \\mathbb{R}^m $.\n</p>\n\n<p>\n$\n\\text{Col}(A) = \\mathbb{R}^m \\\\\n\\Leftrightarrow\n\\text{For every } \\vec{b} \\in \\mathbb{R}^m, \\vec{b} \\text{ can be expressed as a linear combination of the columns of } A.\n\\\\\n\\Leftrightarrow\n\\text{For every } \\vec{b} \\in \\mathbb{R}^m, \\vec{b} \\in \\text{Col}(A)\n\\\\\n\\Leftrightarrow\n\\text{For every } \\vec{b} \\in \\mathbb{R}^m, \\exists \\, \\vec{x} \\in \\mathbb{R}^n \\text{ such that } A \\vec{x} = \\vec{b}.\n$\n\n</p><p>\nThus, the column space of $ A $ is all of $ \\mathbb{R}^m $ if and only if the equation $ A \\vec{x} = \\vec{b} $ has a solution for every $ \\vec{b} \\in \\mathbb{R}^m $.\n</p>"
    },
    {
      "name": "Theorem",
      "statement": "The null space of an $ m \\times n $ matrix $ A $ is a subspace of $ \\mathbb{R}^n $. Equivalently, the set of all solutions to a system $ A\\vec{x} = \\vec{0} $ of $ m $ homogeneous linear equations in $ n $ unknowns is a subspace of $ \\mathbb{R}^n $.",
      "proof": "<h3>Proof:</h3>\n<p>\nLet $ A $ be an $ m \\times n $ matrix. The null space of $ A $, denoted as $ \\text{Nul}(A) $, is defined as:\n$$\n\\text{Nul}(A) = \\{ \\vec{x} \\in \\mathbb{R}^n \\mid A \\vec{x} = \\vec{0} \\}.\n$$\nWe will show that $ \\text{Nul}(A) $ is a subspace of $ \\mathbb{R}^n $ by verifying the three subspace properties:\n</p>\n\n<p>\n1. <b>The zero vector is in $ \\text{Nul}(A) $:</b><br>\nLet $ \\vec{x} = \\vec{0} $. Then:\n$$\nA \\vec{0} = \\vec{0}.\n$$\nHence, $ \\vec{0} \\in \\text{Nul}(A) $.\n</p>\n\n<p>\n2. <b>Closed under addition:</b><br>\nLet $ \\vec{u}, \\vec{w} \\in \\text{Nul}(A) $. Then:\n$$\nA \\vec{u} = \\vec{0} \\quad \\text{and} \\quad A \\vec{w} = \\vec{0}.\n$$\nAdding these equations gives:\n$$\nA (\\vec{u} + \\vec{w}) = A \\vec{u} + A \\vec{w} = \\vec{0} + \\vec{0} = \\vec{0}.\n$$\nHence, $ \\vec{u} + \\vec{w} \\in \\text{Nul}(A) $.\n</p>\n\n<p>\n3. <b>Closed under scalar multiplication:</b><br>\nLet $ \\vec{u} \\in \\text{Nul}(A) $ and let $ c \\in \\mathbb{R} $. Then:\n$$\nA \\vec{u} = \\vec{0}.\n$$\nMultiplying by $ c $ gives:\n$$\nA (c \\vec{u}) = c (A \\vec{u}) = c \\vec{0} = \\vec{0}.\n$$\nHence, $ c \\vec{u} \\in \\text{Nul}(A) $.\n</p>\n\n<p>\nThus, $ \\text{Nul}(A) $ satisfies the conditions for a subspace of $ \\mathbb{R}^n $.\n</p>"
    },
    {
      "name": "Theorem",
      "statement": "The column space of an $ m \\times n $ matrix $ A $ is a subspace of $ \\mathbb{R}^m $.",
      "proof": "<h3>Proof:</h3>\n<p>\nLet $ A $ be an $ m \\times n $ matrix. The column space of $ A $, denoted by $ \\text{Col}(A) $, is defined as:\n$$\n\\text{Col}(A) = \\{ A \\vec{x} \\mid \\vec{x} \\in \\mathbb{R}^n \\}.\n$$\nThis is the set of all linear combinations of the columns of $ A $. We will show that $ \\text{Col}(A) $ is a subspace of $ \\mathbb{R}^m $ by verifying the three subspace properties:\n</p>\n\n<p>\n1. <b>The zero vector is in $ \\text{Col}(A) $:</b><br>\nLet $ \\vec{x} = \\vec{0} \\in \\mathbb{R}^n $. Then:\n$$\nA \\vec{x} = A \\vec{0} = \\vec{0}.\n$$\nHence, $ \\vec{0} \\in \\text{Col}(A) $.\n</p>\n\n<p>\n2. <b>Closed under addition:</b><br>\nLet $ \\vec{u}, \\vec{w} \\in \\text{Col}(A) $. Then there exist $ \\vec{x}_1, \\vec{x}_2 \\in \\mathbb{R}^n $ such that:\n$$\n\\vec{u} = A \\vec{x}_1 \\quad \\text{and} \\quad \\vec{w} = A \\vec{x}_2.\n$$\nAdding $ \\vec{u} $ and $ \\vec{w} $ gives:\n$$\n\\vec{u} + \\vec{w} = A \\vec{x}_1 + A \\vec{x}_2 = A (\\vec{x}_1 + \\vec{x}_2).\n$$\nSince $ \\vec{x}_1 + \\vec{x}_2 \\in \\mathbb{R}^n $, $ \\vec{u} + \\vec{w} \\in \\text{Col}(A) $.\n</p>\n\n<p>\n3. <b>Closed under scalar multiplication:</b><br>\nLet $ \\vec{u} \\in \\text{Col}(A) $ and $ c \\in \\mathbb{R} $. Then there exists $ \\vec{x} \\in \\mathbb{R}^n $ such that:\n$$\n\\vec{u} = A \\vec{x}.\n$$\nMultiplying by $ c $ gives:\n$$\nc \\vec{u} = c (A \\vec{x}) = A (c \\vec{x}).\n$$\nSince $ c \\vec{x} \\in \\mathbb{R}^n $, $ c \\vec{u} \\in \\text{Col}(A) $.\n</p>\n\n<p>\nThus, $ \\text{Col}(A) $ satisfies the conditions for a subspace of $ \\mathbb{R}^m $.\n</p>"
    }
  ],
  "linearly-independent-sets-bases": [
    {
      "name": "Theorem",
      "statement": "An indexed set $ \\{ \\vec{v}_1, \\dots, \\vec{v}_p \\} $ of two or more vectors, with $ \\vec{v}_1 \\neq \\vec{0} $, is linearly dependent if and only if some $ \\vec{v}_j $ (with $ j > 1 $) is a linear combination of the preceding vectors, $ \\vec{v}_1, \\dots, \\vec{v}_{j-1} $.",
      "proof": ""
    },
    {
      "name": "The Spanning Set Theorem",
      "statement": "Let $ S = \\{ \\vec{v}_1, \\dots, \\vec{v}_p \\} $ be a set in $ V $, and let $ H = \\text{Span} \\{ \\vec{v}_1, \\dots, \\vec{v}_p \\} $. <br><br>\n    a. If one of the vectors in $ S $, say $ \\vec{v}_k $, is a linear combination of the remaining vectors in $ S $, then the set formed from $ S $ by removing $ \\vec{v}_k $ still spans $ H $. <br><br>\n    b. If $ H \\neq \\{ \\vec{0} \\} $, some subset of $ S $ is a basis for $ H $.",
      "proof": ""
    },
    {
      "name": "Theorem",
      "statement": "The pivot columns of a matrix $ A $ form a basis for Col $ A $.",
      "proof": ""
    }
  ],
  "coordinate-systems": [
    {
      "name": "The Unique Representation Theorem",
      "statement": "Let $ \\mathcal{B} = \\{ \\vec{b}_1, \\dots, \\vec{b}_n \\} $ be a basis for a vector space $ V $. Then for each $ \\vec{x} \\in V $, there exists a unique set of scalars $ c_1, \\dots, c_n $ such that <br><br>\n    $$\n    \\vec{x} = c_1 \\vec{b}_1 + \\cdots + c_n \\vec{b}_n\n    $$",
      "proof": ""
    },
    {
      "name": "Theorem",
      "statement": "Let $ \\mathcal{B} = \\{ \\vec{b}_1, \\dots, \\vec{b}_n \\} $ be a basis for a vector space $ V $. Then the coordinate mapping $ \\vec{x} \\mapsto [\\vec{x}]_\\mathcal{B} $ is a one-to-one linear transformation from $ V $ onto $ \\mathbb{R}^n $.",
      "proof": ""
    }
  ],
  "the-dimension-of-a-vector-space": [
    {
      "name": "Theorem",
      "statement": "If a vector space $ V $ has a basis $ \\mathcal{B} = \\{ \\vec{b}_1, \\dots, \\vec{b}_n \\} $, then any set in $ V $ containing more than $ n $ vectors must be linearly dependent.",
      "proof": ""
    },
    {
      "name": "Theorem",
      "statement": "If a vector space $ V $ has a basis of $ n $ vectors, then every basis of $ V $ must consist of exactly $ n $ vectors.",
      "proof": ""
    },
    {
      "name": "Theorem",
      "statement": "Let $ H $ be a subspace of a finite-dimensional vector space $ V $. Any linearly independent set in $ H $ can be expanded, if necessary, to a basis for $ H $. Also, $ H $ is finite-dimensional and <br><br>\n    $$\n    \\dim H \\leq \\dim V\n    $$",
      "proof": ""
    },
    {
      "name": "The Basis Theorem",
      "statement": "Let $ V $ be a $ p $-dimensional vector space, $ p \\geq 1 $. Any linearly independent set of exactly $ p $ elements in $ V $ is automatically a basis for $ V $. Any set of exactly $ p $ elements that spans $ V $ is automatically a basis for $ V $.",
      "proof": ""
    },
    {
      "name": "Theorem",
      "statement": "The dimension of Nul $ A $ is the number of free variables in the equation $ A\\vec{x} = \\vec{0} $, and the dimension of Col $ A $ is the number of pivot columns in $ A $.",
      "proof": ""
    }
  ],
  "rank": [
    {
      "name": "Theorem",
      "statement": "If two matrices $ A $ and $ B $ are row equivalent, then their row spaces are the same. If $ B $ is in echelon form, the nonzero rows of $ B $ form a basis for the row space of $ A $ as well as for that of $ B $.",
      "proof": ""
    },
    {
      "name": "The Rank Theorem",
      "statement": "The dimensions of the column space and the row space of an $ m \\times n $ matrix $ A $ are equal. This common dimension, the rank of $ A $, also equals the number of pivot positions in $ A $ and satisfies the equation <br><br>\n    $$\n    \\text{rank } A + \\dim \\text{Nul } A = n\n    $$",
      "proof": ""
    },
    {
      "name": "The Invertible Matrix Theorem (Continued)",
      "statement": "Let $ A $ be an $ n \\times n $ matrix. Then the following statements are each equivalent to the statement that $ A $ is an invertible matrix: <br><br>\n    m. The columns of $ A $ form a basis of $ \\mathbb{R}^n $. <br>\n    n. $ \\text{Col } A = \\mathbb{R}^n $. <br>\n    o. $ \\dim \\text{Col } A = n $. <br>\n    p. $ \\text{rank } A = n $. <br>\n    q. $ \\text{Nul } A = \\{ \\vec{0} \\} $. <br>\n    r. $ \\dim \\text{Nul } A = 0 $.",
      "proof": ""
    }
  ],
  "eigenvectors-and-eigenvalues": [
    {
      "name": "Theorem",
      "statement": "The eigenvalues of a triangular matrix are the entries on its main diagonal.",
      "proof": ""
    },
    {
      "name": "Theorem",
      "statement": "If $ \\vec{v}_1, \\dots, \\vec{v}_r $ are eigenvectors that correspond to distinct eigenvalues $ \\lambda_1, \\dots, \\lambda_r $ of an $ n \\times n $ matrix $ A $, then the set $ \\{ \\vec{v}_1, \\dots, \\vec{v}_r \\} $ is linearly independent.",
      "proof": ""
    }
  ],
  "the-characteristic-equation": [
    {
      "name": "The Invertible Matrix Theorem (Continued)",
      "statement": "Let $ A $ be an $ n \\times n $ matrix. Then $ A $ is invertible if and only if: <br><br>\n    s. The number 0 is <i>not</i> an eigenvalue of $ A $. <br>\n    t. The determinant of $ A $ is <i>not</i> zero.",
      "proof": ""
    },
    {
      "name": "Properties of Determinants",
      "statement": "Let $ A $ and $ B $ be $ n \\times n $ matrices. <br><br>\n    a. $ A $ is invertible if and only if $ \\det A \\neq 0 $. <br>\n    b. $ \\det AB = (\\det A)(\\det B) $. <br>\n    c. $ \\det A^T = \\det A $. <br>\n    d. If $ A $ is triangular, then $ \\det A $ is the product of the entries on the main diagonal of $ A $. <br>\n    e. A row replacement operation on $ A $ does not change the determinant. A row interchange changes the sign of the determinant. A row scaling scales the determinant by the same scalar factor.",
      "proof": ""
    },
    {
      "name": "The Characteristic Equation",
      "statement": "A scalar $ \\lambda $ is an eigenvalue of an $ n \\times n $ matrix $ A $ if and only if $ \\lambda $ satisfies the characteristic equation <br><br>\n    $$\n    \\det (A - \\lambda I) = 0\n    $$",
      "proof": ""
    },
    {
      "name": "Theorem",
      "statement": "If $ n \\times n $ matrices $ A $ and $ B $ are similar, then they have the same characteristic polynomial and hence the same eigenvalues (with the same multiplicities).",
      "proof": ""
    }
  ],
  "diagonalization": [
    {
      "name": "Theorem",
      "statement": "An $ n \\times n $ matrix $ A $ is diagonalizable if and only if $ A $ has $ n $ linearly independent eigenvectors. <br><br>\n    In fact, $ A = PDP^{-1} $, with $ D $ a diagonal matrix, if and only if the columns of $ P $ are $ n $ linearly independent eigenvectors of $ A $. In this case, the diagonal entries of $ D $ are eigenvalues of $ A $ that correspond, respectively, to the eigenvectors in $ P $.",
      "proof": ""
    },
    {
      "name": "Theorem",
      "statement": "An $ n \\times n $ matrix with $ n $ distinct eigenvalues is diagonalizable.",
      "proof": ""
    },
    {
      "name": "Theorem",
      "statement": "Let $ A $ be an $ n \\times n $ matrix whose distinct eigenvalues are $ \\lambda_1, \\dots, \\lambda_p $. <br><br>\n    a. For $ 1 \\leq k \\leq p $, the dimension of the eigenspace for $ \\lambda_k $ is less than or equal to the multiplicity of the eigenvalue $ \\lambda_k $. <br>\n    b. The matrix $ A $ is diagonalizable if and only if the sum of the dimensions of the distinct eigenspaces equals $ n $, and this happens if and only if (i) the characteristic polynomial factors completely into linear factors and (ii) the dimension of the eigenspace for each $ \\lambda_k $ equals the multiplicity of $ \\lambda_k $. <br>\n    c. If $ A $ is diagonalizable and $ \\mathcal{B}_k $ is a basis for the eigenspace corresponding to $ \\lambda_k $ for each $ k $, then the total collection of vectors in the sets $ \\mathcal{B}_1, \\dots, \\mathcal{B}_p $ forms an eigenvector basis for $ \\mathbb{R}^n $.",
      "proof": ""
    }
  ],
  "orthogonality": [
    {
      "name": "Theorem",
      "statement": "Let $ \\vec{u}, \\vec{v}, \\text{ and } \\vec{w} $ be vectors in $ \\mathbb{R}^n $, and let $ c $ be a scalar. Then: <br><br>\n    a. $ \\vec{u} \\cdot \\vec{v} = \\vec{v} \\cdot \\vec{u} $ <br>\n    b. $ (\\vec{u} + \\vec{v}) \\cdot \\vec{w} = \\vec{u} \\cdot \\vec{w} + \\vec{v} \\cdot \\vec{w} $ <br>\n    c. $ (c\\vec{u}) \\cdot \\vec{v} = c(\\vec{u} \\cdot \\vec{v}) = \\vec{u} \\cdot (c\\vec{v}) $ <br>\n    d. $ \\vec{u} \\cdot \\vec{u} \\geq 0 $, and $ \\vec{u} \\cdot \\vec{u} = 0 $ if and only if $ \\vec{u} = \\vec{0} $.",
      "proof": ""
    },
    {
      "name": "Theorem",
      "statement": "Two vectors $ \\vec{u} $ and $ \\vec{v} $ are orthogonal if and only if $ \\|\\vec{u} + \\vec{v}\\|^2 = \\|\\vec{u}\\|^2 + \\|\\vec{v}\\|^2 $.",
      "proof": ""
    },
    {
      "name": "Theorem",
      "statement": "1. A vector $ \\vec{x} $ is in $ W^\\perp $ if and only if $ \\vec{x} $ is orthogonal to every vector in a set that spans $ W $. <br><br>\n    2. $ W^\\perp $ is a subspace of $ \\mathbb{R}^n $.",
      "proof": ""
    },
    {
      "name": "Theorem",
      "statement": "Let $ A $ be an $ m \\times n $ matrix. The orthogonal complement of the row space of $ A $ is the nullspace of $ A $, and the orthogonal complement of the column space of $ A $ is the nullspace of $ A^T $: <br><br>\n    $$\n    (\\text{Row } A)^\\perp = \\text{Nul } A \\quad \\text{and} \\quad (\\text{Col } A)^\\perp = \\text{Nul } A^T\n    $$",
      "proof": ""
    },
    {
      "name": "Theorem",
      "statement": "$$\n    \\vec{u} \\cdot \\vec{v} = \\|\\vec{u}\\| \\|\\vec{v}\\| \\cos \\theta\n    $$",
      "proof": ""
    },
    {
      "name": "Theorem",
      "statement": "If $ S = \\{ \\vec{u}_1, \\dots, \\vec{u}_p \\} $ is an orthogonal set of nonzero vectors in $ \\mathbb{R}^n $, then $ S $ is linearly independent and hence is a basis for the subspace spanned by $ S $.",
      "proof": ""
    },
    {
      "name": "Theorem",
      "statement": "Let $ \\{ \\vec{u}_1, \\dots, \\vec{u}_p \\} $ be an orthogonal basis for a subspace $ W $ of $ \\mathbb{R}^n $. For each $ \\vec{y} \\in W $, the weights in the linear combination \n    $$\n    \\vec{y} = c_1 \\vec{u}_1 + \\cdots + c_p \\vec{u}_p\n    $$\n    are given by \n    $$\n    c_j = \\frac{\\vec{y} \\cdot \\vec{u}_j}{\\vec{u}_j \\cdot \\vec{u}_j}, \\quad (j = 1, \\dots, p).\n    $$",
      "proof": ""
    },
    {
      "name": "Theorem",
      "statement": "An $ m \\times n $ matrix $ U $ has orthonormal columns if and only if $ U^T U = I $.",
      "proof": ""
    },
    {
      "name": "Theorem",
      "statement": "Let $ U $ be an $ m \\times n $ matrix with orthonormal columns, and let $ \\vec{x} $ and $ \\vec{y} $ be in $ \\mathbb{R}^n $. Then: <br><br>\n    a. $ \\|U\\vec{x}\\| = \\|\\vec{x}\\| $ <br>\n    b. $ (U\\vec{x}) \\cdot (U\\vec{y}) = \\vec{x} \\cdot \\vec{y} $ <br>\n    c. $ (U\\vec{x}) \\cdot (U\\vec{y}) = 0 $ if and only if $ \\vec{x} \\cdot \\vec{y} = 0 $.",
      "proof": ""
    },
    {
      "name": "The Orthogonal Decomposition Theorem",
      "statement": "Let $ W $ be a subspace of $ \\mathbb{R}^n $. Then each $ \\vec{y} \\in \\mathbb{R}^n $ can be written uniquely in the form \n    $$\n    \\vec{y} = \\hat{\\vec{y}} + \\vec{z}\n    $$\n    where $ \\hat{\\vec{y}} $ is in $ W $ and $ \\vec{z} $ is in $ W^\\perp $. In fact, if $ \\{ \\vec{u}_1, \\dots, \\vec{u}_p \\} $ is any orthogonal basis of $ W $, then \n    $$\n    \\hat{\\vec{y}} = \\frac{\\vec{y} \\cdot \\vec{u}_1}{\\vec{u}_1 \\cdot \\vec{u}_1} \\vec{u}_1 + \\cdots + \\frac{\\vec{y} \\cdot \\vec{u}_p}{\\vec{u}_p \\cdot \\vec{u}_p} \\vec{u}_p\n    $$\n    and \n    $$\n    \\vec{z} = \\vec{y} - \\hat{\\vec{y}}.\n    $$",
      "proof": ""
    },
    {
      "name": "Theorem",
      "statement": "If $ \\vec{y} $ is in $ W = \\text{Span} \\{ \\vec{u}_1, \\dots, \\vec{u}_p \\} $, then $ \\text{proj}_W \\vec{y} = \\vec{y} $.",
      "proof": ""
    },
    {
      "name": "The Best Approximation Theorem",
      "statement": "Let $ W $ be a subspace of $ \\mathbb{R}^n $, $ \\vec{y} $ any vector in $ \\mathbb{R}^n $, and $ \\hat{\\vec{y}} $ the orthogonal projection of $ \\vec{y} $ onto $ W $. Then $ \\hat{\\vec{y}} $ is the closest point in $ W $ to $ \\vec{y} $, in the sense that \n    $$\n    \\| \\vec{y} - \\hat{\\vec{y}} \\| < \\| \\vec{y} - \\vec{v} \\|\n    $$\n    for all $ \\vec{v} \\in W $ distinct from $ \\hat{\\vec{y}} $.",
      "proof": ""
    },
    {
      "name": "Theorem",
      "statement": "If $ \\{ \\vec{u}_1, \\dots, \\vec{u}_p \\} $ is an orthonormal basis for a subspace $ W $ of $ \\mathbb{R}^n $, then \n    $$\n    \\text{proj}_W \\vec{y} = (\\vec{y} \\cdot \\vec{u}_1)\\vec{u}_1 + (\\vec{y} \\cdot \\vec{u}_2)\\vec{u}_2 + \\cdots + (\\vec{y} \\cdot \\vec{u}_p)\\vec{u}_p.\n    $$\n    If $ U = [ \\vec{u}_1 \\ \\vec{u}_2 \\ \\cdots \\ \\vec{u}_p ] $, then \n    $$\n    \\text{proj}_W \\vec{y} = UU^T\\vec{y}, \\quad \\text{for all } \\vec{y} \\in \\mathbb{R}^n.\n    $$",
      "proof": ""
    }
  ],
  "gram-schmidt-process": [
    {
      "name": "The Gram-Schmidt Process",
      "statement": "Given a basis $ \\{ \\vec{x}_1, \\dots, \\vec{x}_p \\} $ for a subspace $ W $ of $ \\mathbb{R}^n $, define: <br><br>\n    $ \\vec{v}_1 = \\vec{x}_1 $ <br><br>\n    $ \\vec{v}_2 = \\vec{x}_2 - \\frac{\\vec{x}_2 \\cdot \\vec{v}_1}{\\vec{v}_1 \\cdot \\vec{v}_1}\\vec{v}_1 $ <br><br>\n    $ \\vec{v}_3 = \\vec{x}_3 - \\frac{\\vec{x}_3 \\cdot \\vec{v}_1}{\\vec{v}_1 \\cdot \\vec{v}_1}\\vec{v}_1 - \\frac{\\vec{x}_3 \\cdot \\vec{v}_2}{\\vec{v}_2 \\cdot \\vec{v}_2}\\vec{v}_2 $ <br><br>\n    $ \\vdots $ <br><br>\n    $ \\vec{v}_p = \\vec{x}_p - \\frac{\\vec{x}_p \\cdot \\vec{v}_1}{\\vec{v}_1 \\cdot \\vec{v}_1}\\vec{v}_1 - \\frac{\\vec{x}_p \\cdot \\vec{v}_2}{\\vec{v}_2 \\cdot \\vec{v}_2}\\vec{v}_2 - \\cdots - \\frac{\\vec{x}_p \\cdot \\vec{v}_{p-1}}{\\vec{v}_{p-1} \\cdot \\vec{v}_{p-1}}\\vec{v}_{p-1}. $ <br><br>\n    Then $ \\{ \\vec{v}_1, \\dots, \\vec{v}_p \\} $ is an orthogonal basis for $ W $. In addition: <br><br>\n    $ \\text{Span} \\{ \\vec{v}_1, \\dots, \\vec{v}_k \\} = \\text{Span} \\{ \\vec{x}_1, \\dots, \\vec{x}_k \\} \\quad \\text{for } 1 \\leq k \\leq p. $",
      "proof": ""
    },
    {
      "name": "The QR Factorization",
      "statement": "If $ A $ is an $ m \\times n $ matrix with linearly independent columns, then $ A $ can be factored as $ A = QR $, where $ Q $ is an $ m \\times n $ matrix whose columns form an orthonormal basis for Col $ A $ and $ R $ is an $ n \\times n $ upper triangular invertible matrix with positive entries on its diagonal.",
      "proof": ""
    }
  ],
  "least-squares": [
    {
      "name": "Theorem",
      "statement": "Given an $ m \\times n $ matrix $ A $ with linearly independent columns, let $ A = QR $ be a $ QR $ factorization of $ A $. Then, for each $ \\vec{b} \\in \\mathbb{R}^m $, the equation $ A \\vec{x} = \\vec{b} $ has a unique least-squares solution given by: <br><br>\n    $ \\hat{\\vec{x}} = R^{-1} Q^T \\vec{b}. $",
      "proof": ""
    },
    {
      "name": "Theorem",
      "statement": "The set of least-squares solutions of $ A\\vec{x} = \\vec{b} $ coincides with the nonempty set of solutions of the normal equations $ A^T A \\vec{x} = A^T \\vec{b} $.",
      "proof": ""
    },
    {
      "name": "Theorem",
      "statement": "The matrix $ A^T A $ is invertible if and only if the columns of $ A $ are linearly independent. In this case, the equation $ A\\vec{x} = \\vec{b} $ has only one least-squares solution $ \\hat{\\vec{x}} $, and it is given by: <br><br>\n    $$\n    \\hat{\\vec{x}} = (A^T A)^{-1} A^T \\vec{b}.\n    $$",
      "proof": ""
    },
    {
      "name": "Theorem",
      "statement": "A vector $ \\hat{\\vec{x}} $ is a least-squares solution of $ A \\vec{x} = \\vec{b} $ if and only if $ A \\hat{\\vec{x}} = \\text{proj}_{\\text{Col}(A)}(\\vec{b}) $.",
      "proof": ""
    },
    {
      "name": "Theorem",
      "statement": "Let $ A $ be an $ m \\times n $ matrix with nonzero orthogonal columns $ \\vec{a}_1, \\dots, \\vec{a}_n $, and let $ \\vec{b} \\in \\mathbb{R}^m $. The least-squares solution of $ A \\vec{x} = \\vec{b} $ is $ \\hat{\\vec{x}} $, where the $ i $-th entry in $ \\hat{\\vec{x}} $ is given by: <br><br>\n    $ \\hat{x}_i = \\frac{\\vec{b} \\cdot \\vec{a}_i}{\\vec{a}_i \\cdot \\vec{a}_i}. $",
      "proof": ""
    }
  ],
  "diagonalization-of-symmetric-matrices": [
    {
      "name": "The Spectral Theorem for Symmetric Matrices",
      "statement": "An $ n \\times n $ symmetric matrix $ A $ has the following properties: <br><br>\n    a. $ A $ has $ n $ real eigenvalues, counting multiplicities. <br>\n    b. The dimension of the eigenspace for each eigenvalue $ \\lambda $ equals the multiplicity of $ \\lambda $ as a root of the characteristic equation. <br>\n    c. The eigenspaces are mutually orthogonal, in the sense that eigenvectors corresponding to different eigenvalues are orthogonal. <br>\n    d. $ A $ is orthogonally diagonalizable.",
      "proof": "<h3>Proof:</h3>\n<p>\nLet $ A $ be an $ n \\times n $ symmetric matrix.\n</p>\n\n<p>\n<b>(a) $ A $ has $ n $ real eigenvalues, counting multiplicities:</b><br>\nSince $ A $ is symmetric, the characteristic polynomial of $ A $ has real coefficients. By the Fundamental Theorem of Algebra, the eigenvalues of $ A $ must all be real because symmetric matrices are self-adjoint, and the eigenvalues of self-adjoint matrices are real.\n</p>\n\n<p>\n<b>(b) The dimension of the eigenspace for each eigenvalue $ \\lambda $ equals the multiplicity of $ \\lambda $ as a root of the characteristic equation:</b><br>\nLet $ \\lambda $ be an eigenvalue of $ A $. Since $ A $ is symmetric, it is diagonalizable. Therefore, the geometric multiplicity (dimension of the eigenspace) of $ \\lambda $ equals its algebraic multiplicity (multiplicity as a root of the characteristic equation).\n</p>\n\n<p>\n<b>(c) The eigenspaces are mutually orthogonal:</b><br>\nLet $ \\lambda_1 $ and $ \\lambda_2 $ be distinct eigenvalues of $ A $, with corresponding eigenspaces $ E_1 $ and $ E_2 $. Let $ \\vec{u} \\in E_1 $ and $ \\vec{v} \\in E_2 $. Since $ A $ is symmetric:\n$$\n(A \\vec{u}) \\cdot \\vec{v} = (A \\vec{v}) \\cdot \\vec{u}.\n$$\nSubstituting $ A \\vec{u} = \\lambda_1 \\vec{u} $ and $ A \\vec{v} = \\lambda_2 \\vec{v} $, this becomes:\n$$\n\\lambda_1 (\\vec{u} \\cdot \\vec{v}) = \\lambda_2 (\\vec{u} \\cdot \\vec{v}).\n$$\nSince $ \\lambda_1 \\neq \\lambda_2 $, it follows that $ \\vec{u} \\cdot \\vec{v} = 0 $, proving that $ E_1 $ and $ E_2 $ are orthogonal.\n</p>\n\n<p>\n<b>(d) $ A $ is orthogonally diagonalizable:</b><br>\nSince $ A $ is symmetric, the eigenvalues are real, the eigenspaces are mutually orthogonal, and the geometric multiplicity equals the algebraic multiplicity for all eigenvalues. Therefore, there exists an orthogonal matrix $ P $ (columns are orthonormal eigenvectors of $ A $) such that:\n$$\nP^TAP = \\Lambda,\n$$\nwhere $ \\Lambda $ is a diagonal matrix of eigenvalues. Thus, $ A $ is orthogonally diagonalizable.\n</p>"
    },
    {
      "name": "Theorem",
      "statement": "If $ A $ is symmetric, then any two eigenvectors from different eigenspaces are orthogonal.",
      "proof": "<h3>Proof:</h3>\n<p>\nLet $ A $ be a symmetric $ n \\times n $ matrix. Assume $ \\vec{u} $ and $ \\vec{v} $ are eigenvectors of $ A $ corresponding to distinct eigenvalues $ \\lambda_1 $ and $ \\lambda_2 $, respectively. We aim to prove that $ \\vec{u} $ and $ \\vec{v} $ are orthogonal.\n</p>\n\n<p>\nSince $ \\vec{u} $ is an eigenvector of $ A $ with eigenvalue $ \\lambda_1 $, we have:\n$$\nA \\vec{u} = \\lambda_1 \\vec{u}.\n$$\nSimilarly, since $ \\vec{v} $ is an eigenvector of $ A $ with eigenvalue $ \\lambda_2 $, we have:\n$$\nA \\vec{v} = \\lambda_2 \\vec{v}.\n$$\n</p>\n\n<p>\nTaking the dot product of $ A \\vec{u} $ with $ \\vec{v} $, we get:\n$$\n(A \\vec{u}) \\cdot \\vec{v} = (\\lambda_1 \\vec{u}) \\cdot \\vec{v}.\n$$\nExpanding, this becomes:\n$$\n\\lambda_1 (\\vec{u} \\cdot \\vec{v}).\n$$\n</p>\n\n<p>\nNow take the dot product of $ \\vec{u} $ with $ A \\vec{v} $:\n$$\n\\vec{u} \\cdot (A \\vec{v}) = \\vec{u} \\cdot (\\lambda_2 \\vec{v}).\n$$\nExpanding, this becomes:\n$$\n\\lambda_2 (\\vec{u} \\cdot \\vec{v}).\n$$\n</p>\n\n<p>\nSince $ A $ is symmetric, we know that:\n$$\n(A \\vec{u}) \\cdot \\vec{v} = \\vec{u} \\cdot (A \\vec{v}).\n$$\nSubstituting the earlier results, we have:\n$$\n\\lambda_1 (\\vec{u} \\cdot \\vec{v}) = \\lambda_2 (\\vec{u} \\cdot \\vec{v}).\n$$\n</p>\n\n<p>\nRearranging:\n$$\n(\\lambda_1 - \\lambda_2) (\\vec{u} \\cdot \\vec{v}) = 0.\n$$\n</p>\n\n<p>\nSince $ \\lambda_1 \\neq \\lambda_2 $ by assumption, it follows that:\n$$\n\\vec{u} \\cdot \\vec{v} = 0.\n$$\n</p>\n\n<p>\nThus, $ \\vec{u} $ and $ \\vec{v} $ are orthogonal.\n</p>"
    },
    {
      "name": "Theorem",
      "statement": "An $ n \\times n $ matrix $ A $ is orthogonally diagonalizable if and only if $ A $ is a symmetric matrix.",
      "proof": "<h3>Proof:</h3>\n<p>\nLet $ A $ be an $ n \\times n $ matrix.\n</p>\n\n<p>\n<b>(If direction):</b><br>\nAssume $ A $ is symmetric. By the spectral theorem, all eigenvalues of $ A $ are real, and the eigenspaces corresponding to distinct eigenvalues are mutually orthogonal. Furthermore, the geometric multiplicity of each eigenvalue equals its algebraic multiplicity, allowing $ A $ to be diagonalized. Since the eigenspaces are mutually orthogonal, it is possible to construct an orthogonal matrix $ P $ such that:\n$$\nP^T A P = \\Lambda,\n$$\nwhere $ \\Lambda $ is a diagonal matrix containing the eigenvalues of $ A $. Thus, $ A $ is orthogonally diagonalizable.\n</p>\n\n<p>\n<b>(Only if direction):</b><br>\nAssume $ A $ is orthogonally diagonalizable. Then there exists an orthogonal matrix $ P $ such that:\n$$\nP^T A P = \\Lambda,\n$$\nwhere $ \\Lambda $ is a diagonal matrix. Rewriting this, we have:\n$$\nA = P \\Lambda P^T.\n$$\nSince $ P $ is orthogonal, $ P^T = P^{-1} $, so:\n$$\nA = P \\Lambda P^{-1}.\n$$\nThe product $ P \\Lambda P^T $ is symmetric because $ P^T $ is the transpose of $ P $ and $ \\Lambda $ is diagonal (hence symmetric). Thus, $ A $ is symmetric.\n</p>"
    }
  ]
};

/** Theorems for a section, with newly written proofs filled in where the original had none. */
export function getTheorems(sectionSlug: string): Theorem[] {
  return (THEOREMS[sectionSlug] ?? []).map((t, i) => ({
    ...t,
    proof: t.proof || newProof(sectionSlug, i) || "",
  }));
}
