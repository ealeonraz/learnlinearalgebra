// New proofs, batch E. See ./types.ts for the format.
import type { ProofBatch } from "./types";

export const PROOFS_E: ProofBatch = {
  "gram-schmidt-process": {
    0: `<p>For $ 1 \\leq k \\leq p $ let $ W_k = \\text{Span} \\{ \\vec{x}_1, \\dots, \\vec{x}_k \\} $. We prove by induction on $ k $ the following statement $ P(k) $: the vectors $ \\vec{v}_1, \\dots, \\vec{v}_k $ are nonzero, they are mutually orthogonal, and $ \\text{Span} \\{ \\vec{v}_1, \\dots, \\vec{v}_k \\} = W_k $. Note that $ \\vec{v}_{k+1} $ is only defined when $ \\vec{v}_1, \\dots, \\vec{v}_k $ are nonzero, since we divide by $ \\vec{v}_j \\cdot \\vec{v}_j $; the induction shows this never fails.</p>

<p><b>Base case.</b> $ \\vec{v}_1 = \\vec{x}_1 $. Since $ \\{ \\vec{x}_1, \\dots, \\vec{x}_p \\} $ is linearly independent, $ \\vec{x}_1 \\neq \\vec{0} $. A single vector is trivially an orthogonal set, and $ \\text{Span} \\{ \\vec{v}_1 \\} = \\text{Span} \\{ \\vec{x}_1 \\} = W_1 $. So $ P(1) $ holds.</p>

<p><b>Inductive step.</b> Assume $ P(k) $ holds for some $ k \\lt p $. Write
$$
\\vec{v}_{k+1} = \\vec{x}_{k+1} - c_1 \\vec{v}_1 - \\cdots - c_k \\vec{v}_k, \\qquad c_j = \\frac{\\vec{x}_{k+1} \\cdot \\vec{v}_j}{\\vec{v}_j \\cdot \\vec{v}_j},
$$
which makes sense because each $ \\vec{v}_j \\neq \\vec{0} $, so $ \\vec{v}_j \\cdot \\vec{v}_j \\gt 0 $.</p>
<ol>
<li><b>Orthogonality.</b> Fix $ i \\leq k $. Using $ \\vec{v}_j \\cdot \\vec{v}_i = 0 $ for $ j \\neq i $,
$$
\\vec{v}_{k+1} \\cdot \\vec{v}_i = \\vec{x}_{k+1} \\cdot \\vec{v}_i - c_i (\\vec{v}_i \\cdot \\vec{v}_i) = \\vec{x}_{k+1} \\cdot \\vec{v}_i - \\vec{x}_{k+1} \\cdot \\vec{v}_i = 0.
$$
Together with the hypothesis, $ \\vec{v}_1, \\dots, \\vec{v}_{k+1} $ are mutually orthogonal.</li>
<li><b>Nonzero.</b> If $ \\vec{v}_{k+1} = \\vec{0} $, then $ \\vec{x}_{k+1} = c_1 \\vec{v}_1 + \\cdots + c_k \\vec{v}_k $ lies in $ \\text{Span} \\{ \\vec{v}_1, \\dots, \\vec{v}_k \\} = W_k $, so $ \\vec{x}_{k+1} $ is a linear combination of $ \\vec{x}_1, \\dots, \\vec{x}_k $. This contradicts the linear independence of the basis. Hence $ \\vec{v}_{k+1} \\neq \\vec{0} $.</li>
<li><b>Span.</b> Each $ \\vec{v}_j $ with $ j \\leq k $ lies in $ W_k \\subseteq W_{k+1} $, and $ \\vec{v}_{k+1} $ is a combination of $ \\vec{x}_{k+1} $ and vectors of $ W_k $, so it lies in $ W_{k+1} $. Thus $ \\text{Span} \\{ \\vec{v}_1, \\dots, \\vec{v}_{k+1} \\} \\subseteq W_{k+1} $. Conversely, $ \\vec{x}_1, \\dots, \\vec{x}_k $ lie in $ W_k = \\text{Span} \\{ \\vec{v}_1, \\dots, \\vec{v}_k \\} $, and $ \\vec{x}_{k+1} = \\vec{v}_{k+1} + c_1 \\vec{v}_1 + \\cdots + c_k \\vec{v}_k $. So $ W_{k+1} \\subseteq \\text{Span} \\{ \\vec{v}_1, \\dots, \\vec{v}_{k+1} \\} $, and the two spans are equal.</li>
</ol>
<p>This proves $ P(k+1) $, so $ P(k) $ holds for every $ 1 \\leq k \\leq p $, which gives the span statement in the theorem.</p>

<p>Taking $ k = p $, the set $ \\{ \\vec{v}_1, \\dots, \\vec{v}_p \\} $ is an orthogonal set of nonzero vectors with span $ W_p = W $. An orthogonal set of nonzero vectors is linearly independent, so it is a basis for the subspace it spans. Therefore $ \\{ \\vec{v}_1, \\dots, \\vec{v}_p \\} $ is an orthogonal basis for $ W $.</p>`,
    1: `<p>Let $ \\vec{x}_1, \\dots, \\vec{x}_n $ be the columns of $ A $. They are linearly independent and span Col $ A $, so they form a basis for Col $ A $. Apply the Gram-Schmidt process to this basis to get an orthogonal basis $ \\{ \\vec{v}_1, \\dots, \\vec{v}_n \\} $ of Col $ A $ with every $ \\vec{v}_j \\neq \\vec{0} $ and
$$
\\text{Span} \\{ \\vec{v}_1, \\dots, \\vec{v}_k \\} = \\text{Span} \\{ \\vec{x}_1, \\dots, \\vec{x}_k \\} \\quad \\text{for } 1 \\leq k \\leq n.
$$
Normalize: let $ \\vec{u}_j = \\vec{v}_j / \\|\\vec{v}_j\\| $. The vectors $ \\vec{u}_1, \\dots, \\vec{u}_n $ are orthogonal unit vectors with the same spans as above, so they form an orthonormal basis for Col $ A $. Define the $ m \\times n $ matrix $ Q = [ \\vec{u}_1 \\ \\cdots \\ \\vec{u}_n ] $.</p>

<p><b>Constructing $ R $.</b> For each $ k $, the vector $ \\vec{x}_k $ lies in $ \\text{Span} \\{ \\vec{x}_1, \\dots, \\vec{x}_k \\} = \\text{Span} \\{ \\vec{u}_1, \\dots, \\vec{u}_k \\} $, so there are scalars $ r_{1k}, \\dots, r_{kk} $ with
$$
\\vec{x}_k = r_{1k} \\vec{u}_1 + \\cdots + r_{kk} \\vec{u}_k + 0 \\cdot \\vec{u}_{k+1} + \\cdots + 0 \\cdot \\vec{u}_n.
$$
Let $ \\vec{r}_k \\in \\mathbb{R}^n $ be the vector of these weights, so $ \\vec{x}_k = Q \\vec{r}_k $, and its entries below position $ k $ are zero. Let $ R = [ \\vec{r}_1 \\ \\cdots \\ \\vec{r}_n ] $. Then
$$
QR = [ Q\\vec{r}_1 \\ \\cdots \\ Q\\vec{r}_n ] = [ \\vec{x}_1 \\ \\cdots \\ \\vec{x}_n ] = A,
$$
and $ R $ is an $ n \\times n $ upper triangular matrix, since column $ k $ has zeros below the diagonal.</p>

<p><b>Positive diagonal.</b> Since $ \\vec{u}_1, \\dots, \\vec{u}_n $ are linearly independent, the weights expressing $ \\vec{x}_k $ in terms of them are unique. From the Gram-Schmidt formula,
$$
\\vec{x}_k = \\vec{v}_k + \\sum_{j \\lt k} \\frac{\\vec{x}_k \\cdot \\vec{v}_j}{\\vec{v}_j \\cdot \\vec{v}_j} \\vec{v}_j = \\|\\vec{v}_k\\| \\, \\vec{u}_k + \\sum_{j \\lt k} \\frac{\\vec{x}_k \\cdot \\vec{v}_j}{\\vec{v}_j \\cdot \\vec{v}_j} \\|\\vec{v}_j\\| \\, \\vec{u}_j.
$$
Comparing coefficients of $ \\vec{u}_k $ gives $ r_{kk} = \\|\\vec{v}_k\\| \\gt 0 $, because $ \\vec{v}_k \\neq \\vec{0} $.</p>

<p><b>Invertibility.</b> The determinant of a triangular matrix is the product of its diagonal entries, so $ \\det R = r_{11} r_{22} \\cdots r_{nn} \\gt 0 $. Hence $ R $ is invertible. This gives the factorization $ A = QR $ with all the stated properties.</p>`,
  },
  "least-squares": {
    0: `<p>Recall that $ \\hat{\\vec{x}} $ is a least-squares solution of $ A\\vec{x} = \\vec{b} $ when $ \\|\\vec{b} - A\\hat{\\vec{x}}\\| \\leq \\|\\vec{b} - A\\vec{x}\\| $ for every $ \\vec{x} \\in \\mathbb{R}^n $. By the theorem in this section characterizing least-squares solutions, $ \\hat{\\vec{x}} $ is a least-squares solution exactly when $ A\\hat{\\vec{x}} = \\hat{\\vec{b}} $, where $ \\hat{\\vec{b}} = \\text{proj}_{\\text{Col}(A)} \\vec{b} $.</p>

<p>In the factorization $ A = QR $, the columns of $ Q $ form an orthonormal basis for Col $ A $, and $ R $ is invertible. Two facts from the orthogonality section apply to $ Q $:</p>
<ol>
<li>Since $ Q $ has orthonormal columns, $ Q^T Q = I $.</li>
<li>Since the columns of $ Q $ are an orthonormal basis for $ W = $ Col $ A $, $ \\text{proj}_W \\vec{y} = QQ^T \\vec{y} $ for all $ \\vec{y} \\in \\mathbb{R}^m $.</li>
</ol>

<p><b>Existence.</b> Let $ \\hat{\\vec{x}} = R^{-1} Q^T \\vec{b} $. Then
$$
A\\hat{\\vec{x}} = QR R^{-1} Q^T \\vec{b} = Q Q^T \\vec{b} = \\text{proj}_{\\text{Col}(A)} \\vec{b} = \\hat{\\vec{b}}.
$$
So $ \\hat{\\vec{x}} $ is a least-squares solution.</p>

<p><b>Uniqueness.</b> Suppose $ \\vec{x}' $ is any least-squares solution. Then $ A\\vec{x}' = \\hat{\\vec{b}} = A\\hat{\\vec{x}} $, so $ A(\\vec{x}' - \\hat{\\vec{x}}) = \\vec{0} $. Because the columns of $ A $ are linearly independent, the equation $ A\\vec{x} = \\vec{0} $ has only the trivial solution, so $ \\vec{x}' = \\hat{\\vec{x}} $. Therefore the least-squares solution is unique and equals $ R^{-1} Q^T \\vec{b} $.</p>

<p>The same formula also follows from the normal equations: $ A^T A = R^T Q^T Q R = R^T R $ and $ A^T \\vec{b} = R^T Q^T \\vec{b} $, so $ R^T R \\hat{\\vec{x}} = R^T Q^T \\vec{b} $, and multiplying on the left by $ (R^T)^{-1} $ gives $ R\\hat{\\vec{x}} = Q^T \\vec{b} $.</p>`,
    1: `<p>Let $ A $ be $ m \\times n $, let $ \\vec{b} \\in \\mathbb{R}^m $, and let $ \\hat{\\vec{b}} = \\text{proj}_{\\text{Col}(A)} \\vec{b} $. A least-squares solution is a vector $ \\hat{\\vec{x}} $ with $ \\|\\vec{b} - A\\hat{\\vec{x}}\\| \\leq \\|\\vec{b} - A\\vec{x}\\| $ for all $ \\vec{x} \\in \\mathbb{R}^n $. As $ \\vec{x} $ ranges over $ \\mathbb{R}^n $, the vectors $ A\\vec{x} $ range over all of Col $ A $.</p>

<p><b>Step 1: $ \\hat{\\vec{x}} $ is a least-squares solution if and only if $ A\\hat{\\vec{x}} = \\hat{\\vec{b}} $.</b> If $ A\\hat{\\vec{x}} = \\hat{\\vec{b}} $, the Best Approximation Theorem says $ \\|\\vec{b} - \\hat{\\vec{b}}\\| \\leq \\|\\vec{b} - \\vec{v}\\| $ for every $ \\vec{v} $ in Col $ A $, in particular for $ \\vec{v} = A\\vec{x} $, so $ \\hat{\\vec{x}} $ is a least-squares solution. Conversely, suppose $ \\hat{\\vec{x}} $ is a least-squares solution but $ A\\hat{\\vec{x}} \\neq \\hat{\\vec{b}} $. Since $ \\hat{\\vec{b}} \\in $ Col $ A $, write $ \\hat{\\vec{b}} = A\\vec{x}_0 $. The Best Approximation Theorem gives $ \\|\\vec{b} - A\\vec{x}_0\\| \\lt \\|\\vec{b} - A\\hat{\\vec{x}}\\| $, contradicting the minimality of $ \\hat{\\vec{x}} $.</p>

<p><b>Step 2: the set is nonempty.</b> Since $ \\hat{\\vec{b}} $ is in Col $ A $, the equation $ A\\vec{x} = \\hat{\\vec{b}} $ is consistent, so by Step 1 at least one least-squares solution exists.</p>

<p><b>Step 3: least-squares solutions solve the normal equations.</b> If $ A\\hat{\\vec{x}} = \\hat{\\vec{b}} $, then by the Orthogonal Decomposition Theorem $ \\vec{b} - A\\hat{\\vec{x}} = \\vec{b} - \\hat{\\vec{b}} $ lies in $ (\\text{Col } A)^\\perp $. Since $ (\\text{Col } A)^\\perp = \\text{Nul } A^T $, we get $ A^T(\\vec{b} - A\\hat{\\vec{x}}) = \\vec{0} $, that is, $ A^T A \\hat{\\vec{x}} = A^T \\vec{b} $.</p>

<p><b>Step 4: solutions of the normal equations are least-squares solutions.</b> Suppose $ A^T A \\hat{\\vec{x}} = A^T \\vec{b} $. Then $ A^T(\\vec{b} - A\\hat{\\vec{x}}) = \\vec{0} $, so $ \\vec{b} - A\\hat{\\vec{x}} \\in \\text{Nul } A^T = (\\text{Col } A)^\\perp $. Now
$$
\\vec{b} = A\\hat{\\vec{x}} + (\\vec{b} - A\\hat{\\vec{x}})
$$
writes $ \\vec{b} $ as a vector in Col $ A $ plus a vector in $ (\\text{Col } A)^\\perp $. By the uniqueness part of the Orthogonal Decomposition Theorem, $ A\\hat{\\vec{x}} = \\hat{\\vec{b}} $, so by Step 1 $ \\hat{\\vec{x}} $ is a least-squares solution.</p>

<p>Steps 3 and 4 show the two sets are equal, and Step 2 shows they are nonempty.</p>`,
    2: `<p>Let $ A $ be $ m \\times n $, so $ A^T A $ is $ n \\times n $. We first show that $ \\text{Nul}(A^T A) = \\text{Nul } A $.</p>
<ol>
<li>If $ A\\vec{x} = \\vec{0} $, then $ A^T A \\vec{x} = A^T \\vec{0} = \\vec{0} $. So $ \\text{Nul } A \\subseteq \\text{Nul}(A^T A) $.</li>
<li>If $ A^T A \\vec{x} = \\vec{0} $, then
$$
0 = \\vec{x}^T A^T A \\vec{x} = (A\\vec{x})^T (A\\vec{x}) = (A\\vec{x}) \\cdot (A\\vec{x}) = \\|A\\vec{x}\\|^2.
$$
A vector whose dot product with itself is zero is the zero vector, so $ A\\vec{x} = \\vec{0} $. So $ \\text{Nul}(A^T A) \\subseteq \\text{Nul } A $.</li>
</ol>

<p>By the Invertible Matrix Theorem, the square matrix $ A^T A $ is invertible if and only if $ A^T A \\vec{x} = \\vec{0} $ has only the trivial solution, that is, $ \\text{Nul}(A^T A) = \\{ \\vec{0} \\} $. By the equality above, this happens if and only if $ \\text{Nul } A = \\{ \\vec{0} \\} $, which means exactly that the columns of $ A $ are linearly independent. This proves the first statement.</p>

<p>Now suppose the columns of $ A $ are linearly independent, so $ A^T A $ is invertible. By the previous theorem, the least-squares solutions of $ A\\vec{x} = \\vec{b} $ are exactly the solutions of the normal equations
$$
A^T A \\vec{x} = A^T \\vec{b}.
$$
Since $ A^T A $ is invertible, this equation has exactly one solution, obtained by multiplying both sides on the left by $ (A^T A)^{-1} $:
$$
\\hat{\\vec{x}} = (A^T A)^{-1} A^T \\vec{b}.
$$
Therefore $ A\\vec{x} = \\vec{b} $ has only one least-squares solution, and it is given by this formula.</p>`,
    3: `<p>Let $ \\hat{\\vec{b}} = \\text{proj}_{\\text{Col}(A)}(\\vec{b}) $. By definition, $ \\hat{\\vec{x}} $ is a least-squares solution of $ A\\vec{x} = \\vec{b} $ when
$$
\\|\\vec{b} - A\\hat{\\vec{x}}\\| \\leq \\|\\vec{b} - A\\vec{x}\\| \\quad \\text{for all } \\vec{x} \\in \\mathbb{R}^n.
$$
The key observation is that as $ \\vec{x} $ ranges over $ \\mathbb{R}^n $, the vector $ A\\vec{x} $ ranges over exactly the vectors of Col $ A $, since $ A\\vec{x} $ is a linear combination of the columns of $ A $ with weights given by the entries of $ \\vec{x} $.</p>

<p><b>($ \\Leftarrow $)</b> Suppose $ A\\hat{\\vec{x}} = \\hat{\\vec{b}} $. Let $ \\vec{x} \\in \\mathbb{R}^n $ and put $ \\vec{v} = A\\vec{x} $, which lies in Col $ A $. If $ \\vec{v} = \\hat{\\vec{b}} $, then $ \\|\\vec{b} - A\\vec{x}\\| = \\|\\vec{b} - A\\hat{\\vec{x}}\\| $. If $ \\vec{v} \\neq \\hat{\\vec{b}} $, the Best Approximation Theorem applied to $ W = $ Col $ A $ gives
$$
\\|\\vec{b} - A\\hat{\\vec{x}}\\| = \\|\\vec{b} - \\hat{\\vec{b}}\\| \\lt \\|\\vec{b} - \\vec{v}\\| = \\|\\vec{b} - A\\vec{x}\\|.
$$
In both cases $ \\|\\vec{b} - A\\hat{\\vec{x}}\\| \\leq \\|\\vec{b} - A\\vec{x}\\| $, so $ \\hat{\\vec{x}} $ is a least-squares solution.</p>

<p><b>($ \\Rightarrow $)</b> Suppose $ \\hat{\\vec{x}} $ is a least-squares solution, and assume for contradiction that $ A\\hat{\\vec{x}} \\neq \\hat{\\vec{b}} $. Since $ \\hat{\\vec{b}} $ is in Col $ A $, there is some $ \\vec{x}_0 $ with $ A\\vec{x}_0 = \\hat{\\vec{b}} $. The vector $ A\\hat{\\vec{x}} $ is in Col $ A $ and is different from $ \\hat{\\vec{b}} $, so the Best Approximation Theorem gives
$$
\\|\\vec{b} - A\\vec{x}_0\\| = \\|\\vec{b} - \\hat{\\vec{b}}\\| \\lt \\|\\vec{b} - A\\hat{\\vec{x}}\\|.
$$
This contradicts the assumption that $ \\|\\vec{b} - A\\hat{\\vec{x}}\\| \\leq \\|\\vec{b} - A\\vec{x}\\| $ for every $ \\vec{x} $, in particular for $ \\vec{x} = \\vec{x}_0 $. Hence $ A\\hat{\\vec{x}} = \\hat{\\vec{b}} $.</p>`,
    4: `<p>For the formula to make sense, each column $ \\vec{a}_i $ must be nonzero, so we assume this. Then $ \\{ \\vec{a}_1, \\dots, \\vec{a}_n \\} $ is an orthogonal set of nonzero vectors, hence linearly independent, and therefore it is an orthogonal basis for $ W = $ Col $ A $.</p>

<p><b>Computing the projection.</b> By the Orthogonal Decomposition Theorem, using the orthogonal basis $ \\{ \\vec{a}_1, \\dots, \\vec{a}_n \\} $ of $ W $,
$$
\\hat{\\vec{b}} = \\text{proj}_W \\vec{b} = \\frac{\\vec{b} \\cdot \\vec{a}_1}{\\vec{a}_1 \\cdot \\vec{a}_1} \\vec{a}_1 + \\cdots + \\frac{\\vec{b} \\cdot \\vec{a}_n}{\\vec{a}_n \\cdot \\vec{a}_n} \\vec{a}_n.
$$
Let $ \\hat{\\vec{x}} $ be the vector in $ \\mathbb{R}^n $ with entries $ \\hat{x}_i = \\dfrac{\\vec{b} \\cdot \\vec{a}_i}{\\vec{a}_i \\cdot \\vec{a}_i} $. Since $ A\\hat{\\vec{x}} = \\hat{x}_1 \\vec{a}_1 + \\cdots + \\hat{x}_n \\vec{a}_n $, the display above says exactly that
$$
A\\hat{\\vec{x}} = \\hat{\\vec{b}}.
$$</p>

<p><b>It is the least-squares solution.</b> A vector is a least-squares solution of $ A\\vec{x} = \\vec{b} $ if and only if it satisfies $ A\\vec{x} = \\hat{\\vec{b}} $ (the theorem in this section characterizing least-squares solutions). So $ \\hat{\\vec{x}} $ is a least-squares solution. It is the only one: if $ A\\vec{x}' = \\hat{\\vec{b}} $ as well, then $ A(\\vec{x}' - \\hat{\\vec{x}}) = \\vec{0} $, and because the columns of $ A $ are linearly independent this forces $ \\vec{x}' = \\hat{\\vec{x}} $.</p>

<p>Therefore the least-squares solution of $ A\\vec{x} = \\vec{b} $ is the vector $ \\hat{\\vec{x}} $ whose $ i $-th entry is $ \\hat{x}_i = \\dfrac{\\vec{b} \\cdot \\vec{a}_i}{\\vec{a}_i \\cdot \\vec{a}_i} $.</p>`,
  },
};
