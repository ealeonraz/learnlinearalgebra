// New proofs, batch D. See ./types.ts for the format.
import type { ProofBatch } from "./types";

export const PROOFS_D: ProofBatch = {
  "orthogonality": {
    0: `<p>Write $\\vec{u} = (u_1, \\dots, u_n)$, $\\vec{v} = (v_1, \\dots, v_n)$, and $\\vec{w} = (w_1, \\dots, w_n)$. By definition, $\\vec{u} \\cdot \\vec{v} = u_1 v_1 + u_2 v_2 + \\cdots + u_n v_n$. Each property follows from facts about real numbers applied one entry at a time.</p>
<ol>
<li>(a) Multiplication of real numbers is commutative, so $u_i v_i = v_i u_i$ for each $i$. Adding over $i$ gives $\\vec{u} \\cdot \\vec{v} = \\vec{v} \\cdot \\vec{u}$.</li>
<li>(b) The $i$th entry of $\\vec{u} + \\vec{v}$ is $u_i + v_i$, so
$$(\\vec{u} + \\vec{v}) \\cdot \\vec{w} = \\sum_{i=1}^n (u_i + v_i) w_i = \\sum_{i=1}^n u_i w_i + \\sum_{i=1}^n v_i w_i = \\vec{u} \\cdot \\vec{w} + \\vec{v} \\cdot \\vec{w},$$
using the distributive law for real numbers.</li>
<li>(c) The $i$th entry of $c\\vec{u}$ is $c u_i$, so
$$(c\\vec{u}) \\cdot \\vec{v} = \\sum_{i=1}^n (c u_i) v_i = c \\sum_{i=1}^n u_i v_i = c(\\vec{u} \\cdot \\vec{v}).$$
In the same way, $\\vec{u} \\cdot (c\\vec{v}) = \\sum_{i=1}^n u_i (c v_i) = c \\sum_{i=1}^n u_i v_i = c(\\vec{u} \\cdot \\vec{v})$.</li>
<li>(d) We have $\\vec{u} \\cdot \\vec{u} = u_1^2 + u_2^2 + \\cdots + u_n^2$. Each square $u_i^2$ is at least $0$, so the sum is at least $0$. If $\\vec{u} = \\vec{0}$, every term is $0$ and the sum is $0$. Conversely, if the sum is $0$, then since every term is nonnegative, no term can be positive, so $u_i^2 = 0$ and hence $u_i = 0$ for every $i$. That means $\\vec{u} = \\vec{0}$.</li>
</ol>`,

    1: `<p>Recall that $\\|\\vec{x}\\|^2 = \\vec{x} \\cdot \\vec{x}$ for any vector $\\vec{x}$. Using the properties of the inner product from the first theorem of this section (distributivity and symmetry), expand:</p>
$$\\|\\vec{u} + \\vec{v}\\|^2 = (\\vec{u} + \\vec{v}) \\cdot (\\vec{u} + \\vec{v}) = \\vec{u} \\cdot \\vec{u} + \\vec{u} \\cdot \\vec{v} + \\vec{v} \\cdot \\vec{u} + \\vec{v} \\cdot \\vec{v} = \\|\\vec{u}\\|^2 + 2\\,\\vec{u} \\cdot \\vec{v} + \\|\\vec{v}\\|^2.$$
<p>Comparing this with $\\|\\vec{u}\\|^2 + \\|\\vec{v}\\|^2$, we see that</p>
$$\\|\\vec{u} + \\vec{v}\\|^2 = \\|\\vec{u}\\|^2 + \\|\\vec{v}\\|^2 \\quad \\text{if and only if} \\quad 2\\,\\vec{u} \\cdot \\vec{v} = 0,$$
<p>which happens if and only if $\\vec{u} \\cdot \\vec{v} = 0$. By definition, $\\vec{u} \\cdot \\vec{v} = 0$ means exactly that $\\vec{u}$ and $\\vec{v}$ are orthogonal. This proves the equivalence.</p>`,

    2: `<p>Here $W$ is a subspace of $\\mathbb{R}^n$, and $W^\\perp$ is the set of all vectors in $\\mathbb{R}^n$ that are orthogonal to every vector in $W$. Let $\\{\\vec{v}_1, \\dots, \\vec{v}_p\\}$ be a set that spans $W$.</p>
<ol>
<li>Suppose $\\vec{x}$ is in $W^\\perp$. Each $\\vec{v}_i$ lies in $W$, so $\\vec{x} \\cdot \\vec{v}_i = 0$ for every $i$. Conversely, suppose $\\vec{x} \\cdot \\vec{v}_i = 0$ for $i = 1, \\dots, p$, and let $\\vec{w}$ be any vector in $W$. Because the $\\vec{v}_i$ span $W$, we can write $\\vec{w} = c_1 \\vec{v}_1 + \\cdots + c_p \\vec{v}_p$. By the linearity properties of the inner product,
$$\\vec{x} \\cdot \\vec{w} = c_1 (\\vec{x} \\cdot \\vec{v}_1) + \\cdots + c_p (\\vec{x} \\cdot \\vec{v}_p) = c_1 \\cdot 0 + \\cdots + c_p \\cdot 0 = 0.$$
So $\\vec{x}$ is orthogonal to every vector in $W$, which means $\\vec{x} \\in W^\\perp$.</li>
<li>We check the three subspace conditions. First, $\\vec{0} \\cdot \\vec{w} = 0$ for every $\\vec{w} \\in W$, so $\\vec{0} \\in W^\\perp$. Next, let $\\vec{x}, \\vec{y} \\in W^\\perp$ and let $c$ be a scalar. For every $\\vec{w} \\in W$,
$$(\\vec{x} + \\vec{y}) \\cdot \\vec{w} = \\vec{x} \\cdot \\vec{w} + \\vec{y} \\cdot \\vec{w} = 0 + 0 = 0 \\quad \\text{and} \\quad (c\\vec{x}) \\cdot \\vec{w} = c(\\vec{x} \\cdot \\vec{w}) = c \\cdot 0 = 0.$$
Thus $\\vec{x} + \\vec{y}$ and $c\\vec{x}$ are in $W^\\perp$. Since $W^\\perp$ contains the zero vector and is closed under addition and scalar multiplication, it is a subspace of $\\mathbb{R}^n$.</li>
</ol>`,

    3: `<p>Let the rows of $A$ be $\\vec{r}_1^{\\,T}, \\dots, \\vec{r}_m^{\\,T}$, where each $\\vec{r}_i$ is in $\\mathbb{R}^n$. By the row and column rule for computing $A\\vec{x}$, the $i$th entry of $A\\vec{x}$ is $\\vec{r}_i \\cdot \\vec{x}$. So</p>
$$A\\vec{x} = \\vec{0} \\quad \\text{if and only if} \\quad \\vec{r}_i \\cdot \\vec{x} = 0 \\text{ for } i = 1, \\dots, m.$$
<p>In words, $\\vec{x}$ is in $\\text{Nul } A$ exactly when $\\vec{x}$ is orthogonal to every row of $A$. The rows of $A$ span $\\text{Row } A$ by definition. By part 1 of the previous theorem, a vector is in $(\\text{Row } A)^\\perp$ if and only if it is orthogonal to every vector in a spanning set of $\\text{Row } A$, in particular to every row of $A$. Combining these two facts gives $(\\text{Row } A)^\\perp = \\text{Nul } A$.</p>
<p>This first statement holds for every matrix, so we may apply it to the $n \\times m$ matrix $A^T$. This gives $(\\text{Row } A^T)^\\perp = \\text{Nul } A^T$. The rows of $A^T$ are the columns of $A$ (written as rows), so $\\text{Row } A^T = \\text{Col } A$. Therefore $(\\text{Col } A)^\\perp = \\text{Nul } A^T$.</p>`,

    4: `<p>Here $\\vec{u}$ and $\\vec{v}$ are nonzero vectors in $\\mathbb{R}^2$ or $\\mathbb{R}^3$, and $\\theta$ is the angle between the two line segments from the origin to the points $\\vec{u}$ and $\\vec{v}$, with $0 \\le \\theta \\le \\pi$. (If either vector is zero, both sides are $0$.)</p>
<p>Consider the triangle with vertices $\\vec{0}$, $\\vec{u}$, and $\\vec{v}$. Its sides have lengths $\\|\\vec{u}\\|$, $\\|\\vec{v}\\|$, and $\\|\\vec{u} - \\vec{v}\\|$, and the angle between the first two sides is $\\theta$. The law of cosines says</p>
$$\\|\\vec{u} - \\vec{v}\\|^2 = \\|\\vec{u}\\|^2 + \\|\\vec{v}\\|^2 - 2\\|\\vec{u}\\| \\|\\vec{v}\\| \\cos \\theta.$$
<p>(This still holds when the triangle is degenerate, that is, when $\\theta = 0$ or $\\theta = \\pi$, as one can check directly.) On the other hand, expanding with the properties of the inner product from the first theorem of this section gives</p>
$$\\|\\vec{u} - \\vec{v}\\|^2 = (\\vec{u} - \\vec{v}) \\cdot (\\vec{u} - \\vec{v}) = \\vec{u} \\cdot \\vec{u} - 2\\,\\vec{u} \\cdot \\vec{v} + \\vec{v} \\cdot \\vec{v} = \\|\\vec{u}\\|^2 - 2\\,\\vec{u} \\cdot \\vec{v} + \\|\\vec{v}\\|^2.$$
<p>Setting the two expressions equal and canceling $\\|\\vec{u}\\|^2 + \\|\\vec{v}\\|^2$ from both sides leaves $-2\\,\\vec{u} \\cdot \\vec{v} = -2\\|\\vec{u}\\| \\|\\vec{v}\\| \\cos \\theta$. Dividing by $-2$ gives $\\vec{u} \\cdot \\vec{v} = \\|\\vec{u}\\| \\|\\vec{v}\\| \\cos \\theta$.</p>
<p>In $\\mathbb{R}^n$ for $n > 3$ there is no picture to measure an angle from, so this same formula is used to define the angle $\\theta$ between two nonzero vectors.</p>`,

    5: `<p>Suppose there are weights $c_1, \\dots, c_p$ with</p>
$$\\vec{0} = c_1 \\vec{u}_1 + c_2 \\vec{u}_2 + \\cdots + c_p \\vec{u}_p.$$
<p>Fix an index $j$ and take the inner product of both sides with $\\vec{u}_j$. The left side gives $\\vec{0} \\cdot \\vec{u}_j = 0$. Using the linearity properties of the inner product, the right side gives</p>
$$c_1 (\\vec{u}_1 \\cdot \\vec{u}_j) + \\cdots + c_j (\\vec{u}_j \\cdot \\vec{u}_j) + \\cdots + c_p (\\vec{u}_p \\cdot \\vec{u}_j).$$
<p>Because $S$ is an orthogonal set, $\\vec{u}_i \\cdot \\vec{u}_j = 0$ whenever $i \\ne j$, so every term except the $j$th one vanishes. Therefore $0 = c_j (\\vec{u}_j \\cdot \\vec{u}_j)$. Since $\\vec{u}_j$ is nonzero, part (d) of the first theorem of this section gives $\\vec{u}_j \\cdot \\vec{u}_j > 0$, and so $c_j = 0$.</p>
<p>The index $j$ was arbitrary, so $c_1 = c_2 = \\cdots = c_p = 0$. The only solution of the vector equation is the trivial one, which means $S$ is linearly independent. A linearly independent set that spans a subspace is, by definition, a basis for that subspace, so $S$ is a basis for $\\text{Span } S$.</p>`,

    6: `<p>Since $\\{\\vec{u}_1, \\dots, \\vec{u}_p\\}$ is a basis for $W$ and $\\vec{y} \\in W$, there are weights $c_1, \\dots, c_p$ with $\\vec{y} = c_1 \\vec{u}_1 + \\cdots + c_p \\vec{u}_p$. Fix an index $j$ and take the inner product of both sides with $\\vec{u}_j$. Using the linearity properties of the inner product,</p>
$$\\vec{y} \\cdot \\vec{u}_j = c_1 (\\vec{u}_1 \\cdot \\vec{u}_j) + \\cdots + c_j (\\vec{u}_j \\cdot \\vec{u}_j) + \\cdots + c_p (\\vec{u}_p \\cdot \\vec{u}_j).$$
<p>The basis is orthogonal, so $\\vec{u}_i \\cdot \\vec{u}_j = 0$ for $i \\ne j$, and only the $j$th term survives:</p>
$$\\vec{y} \\cdot \\vec{u}_j = c_j (\\vec{u}_j \\cdot \\vec{u}_j).$$
<p>A basis cannot contain the zero vector, so $\\vec{u}_j \\ne \\vec{0}$ and therefore $\\vec{u}_j \\cdot \\vec{u}_j > 0$ by part (d) of the first theorem of this section. Dividing by this positive number gives</p>
$$c_j = \\frac{\\vec{y} \\cdot \\vec{u}_j}{\\vec{u}_j \\cdot \\vec{u}_j}.$$
<p>This holds for each $j = 1, \\dots, p$.</p>`,

    7: `<p>Write $U = [\\, \\vec{u}_1 \\ \\vec{u}_2 \\ \\cdots \\ \\vec{u}_n \\,]$, where each column $\\vec{u}_j$ is in $\\mathbb{R}^m$. The rows of $U^T$ are $\\vec{u}_1^{\\,T}, \\dots, \\vec{u}_n^{\\,T}$. By the row and column rule for matrix multiplication, the $(i, j)$ entry of the $n \\times n$ matrix $U^T U$ is the product of row $i$ of $U^T$ with column $j$ of $U$:</p>
$$(U^T U)_{ij} = \\vec{u}_i^{\\,T} \\vec{u}_j = \\vec{u}_i \\cdot \\vec{u}_j.$$
<p>So</p>
$$U^T U = \\begin{bmatrix} \\vec{u}_1 \\cdot \\vec{u}_1 & \\vec{u}_1 \\cdot \\vec{u}_2 & \\cdots & \\vec{u}_1 \\cdot \\vec{u}_n \\\\ \\vec{u}_2 \\cdot \\vec{u}_1 & \\vec{u}_2 \\cdot \\vec{u}_2 & \\cdots & \\vec{u}_2 \\cdot \\vec{u}_n \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ \\vec{u}_n \\cdot \\vec{u}_1 & \\vec{u}_n \\cdot \\vec{u}_2 & \\cdots & \\vec{u}_n \\cdot \\vec{u}_n \\end{bmatrix}.$$
<p>The identity matrix $I$ has $1$ in every diagonal entry and $0$ in every other entry. Therefore $U^T U = I$ if and only if</p>
$$\\vec{u}_i \\cdot \\vec{u}_j = 0 \\text{ for } i \\ne j \\quad \\text{and} \\quad \\vec{u}_i \\cdot \\vec{u}_i = 1 \\text{ for every } i.$$
<p>The first condition says the columns are mutually orthogonal, and the second says each column has length $1$, since $\\|\\vec{u}_i\\|^2 = \\vec{u}_i \\cdot \\vec{u}_i$. Together these say exactly that the columns of $U$ are orthonormal.</p>`,

    8: `<p>By the previous theorem, since $U$ has orthonormal columns, $U^T U = I$. We also use the fact that for vectors $\\vec{a}, \\vec{b}$ in the same space, $\\vec{a} \\cdot \\vec{b} = \\vec{a}^{\\,T} \\vec{b}$, and the rule $(U\\vec{x})^T = \\vec{x}^{\\,T} U^T$ for transposes of products. We prove (b) first, since (a) and (c) follow from it.</p>
<ol>
<li>(b) We compute
$$(U\\vec{x}) \\cdot (U\\vec{y}) = (U\\vec{x})^T (U\\vec{y}) = \\vec{x}^{\\,T} U^T U \\vec{y} = \\vec{x}^{\\,T} I \\vec{y} = \\vec{x}^{\\,T} \\vec{y} = \\vec{x} \\cdot \\vec{y}.$$</li>
<li>(a) Taking $\\vec{y} = \\vec{x}$ in (b) gives $\\|U\\vec{x}\\|^2 = (U\\vec{x}) \\cdot (U\\vec{x}) = \\vec{x} \\cdot \\vec{x} = \\|\\vec{x}\\|^2$. Lengths are nonnegative, so taking square roots gives $\\|U\\vec{x}\\| = \\|\\vec{x}\\|$.</li>
<li>(c) By (b), the numbers $(U\\vec{x}) \\cdot (U\\vec{y})$ and $\\vec{x} \\cdot \\vec{y}$ are equal. So one of them is $0$ if and only if the other is $0$.</li>
</ol>`,

    9: `<p>If $W = \\{\\vec{0}\\}$, then $W^\\perp = \\mathbb{R}^n$, and $\\vec{y} = \\vec{0} + \\vec{y}$ is the only possible decomposition, so assume $W \\ne \\{\\vec{0}\\}$.</p>
<p><strong>W has an orthogonal basis.</strong> Take any basis $\\vec{x}_1, \\dots, \\vec{x}_p$ of $W$. Set $\\vec{v}_1 = \\vec{x}_1$, which is nonzero and spans $\\text{Span}\\{\\vec{x}_1\\}$. Suppose nonzero orthogonal vectors $\\vec{v}_1, \\dots, \\vec{v}_{k-1}$ span $\\text{Span}\\{\\vec{x}_1, \\dots, \\vec{x}_{k-1}\\}$, and let $\\vec{v}_k = \\vec{x}_k - \\sum_{i<k} \\frac{\\vec{x}_k \\cdot \\vec{v}_i}{\\vec{v}_i \\cdot \\vec{v}_i} \\vec{v}_i$. For $j < k$, $\\vec{v}_k \\cdot \\vec{v}_j = \\vec{x}_k \\cdot \\vec{v}_j - \\vec{x}_k \\cdot \\vec{v}_j = 0$. Also $\\vec{v}_k \\ne \\vec{0}$, since otherwise $\\vec{x}_k$ would lie in $\\text{Span}\\{\\vec{x}_1, \\dots, \\vec{x}_{k-1}\\}$. Finally, $\\vec{v}_k$ is $\\vec{x}_k$ minus vectors from $\\text{Span}\\{\\vec{x}_1, \\dots, \\vec{x}_{k-1}\\}$, so it lies in $\\text{Span}\\{\\vec{x}_1, \\dots, \\vec{x}_k\\}$, and solving the definition for $\\vec{x}_k$ shows $\\vec{x}_k \\in \\text{Span}\\{\\vec{v}_1, \\dots, \\vec{v}_k\\}$. So $\\vec{v}_1, \\dots, \\vec{v}_k$ span $\\text{Span}\\{\\vec{x}_1, \\dots, \\vec{x}_k\\}$, which keeps the induction going and keeps every $\\vec{v}_k$ inside $W$. Repeating up to $k = p$ gives $p$ nonzero orthogonal vectors in $W$, which are independent by the earlier theorem on orthogonal sets, so they form a basis of the $p$ dimensional space $W$.</p>
<p><strong>Existence.</strong> Let $\\{\\vec{u}_1, \\dots, \\vec{u}_p\\}$ be any orthogonal basis of $W$, define $\\hat{\\vec{y}}$ by the formula in the statement, and let $\\vec{z} = \\vec{y} - \\hat{\\vec{y}}$. Then $\\hat{\\vec{y}}$ is a linear combination of the $\\vec{u}_i$, so $\\hat{\\vec{y}} \\in W$, and $\\vec{y} = \\hat{\\vec{y}} + \\vec{z}$. For each $j$, orthogonality kills every term of $\\hat{\\vec{y}} \\cdot \\vec{u}_j$ except one:</p>
$$\\vec{z} \\cdot \\vec{u}_j = \\vec{y} \\cdot \\vec{u}_j - \\frac{\\vec{y} \\cdot \\vec{u}_j}{\\vec{u}_j \\cdot \\vec{u}_j} (\\vec{u}_j \\cdot \\vec{u}_j) = 0.$$
<p>So $\\vec{z}$ is orthogonal to each vector in a spanning set of $W$, and $\\vec{z} \\in W^\\perp$ by the earlier theorem on $W^\\perp$.</p>
<p><strong>Uniqueness.</strong> Suppose also $\\vec{y} = \\hat{\\vec{y}}_1 + \\vec{z}_1$ with $\\hat{\\vec{y}}_1 \\in W$ and $\\vec{z}_1 \\in W^\\perp$. Then $\\vec{v} = \\hat{\\vec{y}} - \\hat{\\vec{y}}_1 = \\vec{z}_1 - \\vec{z}$. The left side is in $W$ and the right side is in $W^\\perp$, since both are subspaces. So $\\vec{v}$ is orthogonal to itself, $\\vec{v} \\cdot \\vec{v} = 0$, and $\\vec{v} = \\vec{0}$. Hence $\\hat{\\vec{y}}_1 = \\hat{\\vec{y}}$ and $\\vec{z}_1 = \\vec{z}$.</p>`,

    10: `<p>Recall that $\\text{proj}_W \\vec{y}$ is defined as the vector $\\hat{\\vec{y}}$ in the Orthogonal Decomposition Theorem: the unique vector in $W$ such that $\\vec{y} = \\hat{\\vec{y}} + \\vec{z}$ with $\\vec{z} \\in W^\\perp$.</p>
<p>Now suppose $\\vec{y} \\in W$. We can write</p>
$$\\vec{y} = \\vec{y} + \\vec{0}.$$
<p>Here the first vector $\\vec{y}$ lies in $W$ by assumption. The zero vector lies in $W^\\perp$, because $\\vec{0} \\cdot \\vec{w} = 0$ for every $\\vec{w} \\in W$. So this is a decomposition of $\\vec{y}$ as a vector in $W$ plus a vector in $W^\\perp$. The Orthogonal Decomposition Theorem says such a decomposition is unique, so the $W$ part of it must be $\\text{proj}_W \\vec{y}$. Therefore $\\text{proj}_W \\vec{y} = \\vec{y}$.</p>`,

    11: `<p>Let $\\vec{v}$ be any vector in $W$ with $\\vec{v} \\ne \\hat{\\vec{y}}$. Write</p>
$$\\vec{y} - \\vec{v} = (\\vec{y} - \\hat{\\vec{y}}) + (\\hat{\\vec{y}} - \\vec{v}).$$
<p>By the Orthogonal Decomposition Theorem, $\\vec{y} - \\hat{\\vec{y}}$ is in $W^\\perp$. Both $\\hat{\\vec{y}}$ and $\\vec{v}$ are in $W$, and $W$ is a subspace, so $\\hat{\\vec{y}} - \\vec{v}$ is in $W$. A vector in $W^\\perp$ is orthogonal to every vector in $W$, so the two pieces are orthogonal. By the Pythagorean Theorem (the second theorem of this section),</p>
$$\\|\\vec{y} - \\vec{v}\\|^2 = \\|\\vec{y} - \\hat{\\vec{y}}\\|^2 + \\|\\hat{\\vec{y}} - \\vec{v}\\|^2.$$
<p>Since $\\vec{v} \\ne \\hat{\\vec{y}}$, the vector $\\hat{\\vec{y}} - \\vec{v}$ is nonzero, so $\\|\\hat{\\vec{y}} - \\vec{v}\\|^2 > 0$. Therefore</p>
$$\\|\\vec{y} - \\vec{v}\\|^2 > \\|\\vec{y} - \\hat{\\vec{y}}\\|^2.$$
<p>Both lengths are nonnegative, so taking square roots preserves the inequality and gives $\\|\\vec{y} - \\hat{\\vec{y}}\\| < \\|\\vec{y} - \\vec{v}\\|$. This holds for every $\\vec{v} \\in W$ other than $\\hat{\\vec{y}}$, so $\\hat{\\vec{y}}$ is the closest point in $W$ to $\\vec{y}$.</p>`,

    12: `<p>An orthonormal basis is in particular an orthogonal basis, so the Orthogonal Decomposition Theorem gives</p>
$$\\text{proj}_W \\vec{y} = \\frac{\\vec{y} \\cdot \\vec{u}_1}{\\vec{u}_1 \\cdot \\vec{u}_1} \\vec{u}_1 + \\cdots + \\frac{\\vec{y} \\cdot \\vec{u}_p}{\\vec{u}_p \\cdot \\vec{u}_p} \\vec{u}_p.$$
<p>Each $\\vec{u}_j$ is a unit vector, so $\\vec{u}_j \\cdot \\vec{u}_j = \\|\\vec{u}_j\\|^2 = 1$. Every denominator is $1$, which gives the first formula:</p>
$$\\text{proj}_W \\vec{y} = (\\vec{y} \\cdot \\vec{u}_1)\\vec{u}_1 + (\\vec{y} \\cdot \\vec{u}_2)\\vec{u}_2 + \\cdots + (\\vec{y} \\cdot \\vec{u}_p)\\vec{u}_p.$$
<p>For the second formula, let $U = [\\, \\vec{u}_1 \\ \\cdots \\ \\vec{u}_p \\,]$, an $n \\times p$ matrix. The rows of $U^T$ are $\\vec{u}_1^{\\,T}, \\dots, \\vec{u}_p^{\\,T}$, so by the row and column rule</p>
$$U^T \\vec{y} = \\begin{bmatrix} \\vec{u}_1^{\\,T} \\vec{y} \\\\ \\vdots \\\\ \\vec{u}_p^{\\,T} \\vec{y} \\end{bmatrix} = \\begin{bmatrix} \\vec{y} \\cdot \\vec{u}_1 \\\\ \\vdots \\\\ \\vec{y} \\cdot \\vec{u}_p \\end{bmatrix}.$$
<p>Multiplying a matrix by a vector produces the linear combination of the matrix's columns using the vector's entries as weights. So</p>
$$UU^T \\vec{y} = U(U^T \\vec{y}) = (\\vec{y} \\cdot \\vec{u}_1)\\vec{u}_1 + \\cdots + (\\vec{y} \\cdot \\vec{u}_p)\\vec{u}_p,$$
<p>which is $\\text{proj}_W \\vec{y}$ by the first formula. Since $\\vec{y}$ was arbitrary, $\\text{proj}_W \\vec{y} = UU^T\\vec{y}$ for all $\\vec{y} \\in \\mathbb{R}^n$.</p>`,
  },
};
