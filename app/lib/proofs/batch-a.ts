// New proofs, batch A. See ./types.ts for the format.
import type { ProofBatch } from "./types";

export const PROOFS_A: ProofBatch = {
  "characterizations-of-invertible-matrices": {
    0: `<p>We prove the equivalences by a chain of implications. Every statement will be linked to (a), so if one statement is true they all are, and if one is false they all are. Throughout, $ A $ is $ n \\times n $ with columns $ \\vec{a}_1, \\dots, \\vec{a}_n $.</p>

<p><b>First cycle: (a) $ \\Rightarrow $ (j) $ \\Rightarrow $ (d) $ \\Rightarrow $ (c) $ \\Rightarrow $ (b) $ \\Rightarrow $ (a).</b></p>
<ol>
<li><b>(a) $ \\Rightarrow $ (j).</b> If $ A $ is invertible, take $ C = A^{-1} $. Then $ CA = A^{-1}A = I $.</li>
<li><b>(j) $ \\Rightarrow $ (d).</b> Suppose $ CA = I $ and $ A\\vec{x} = \\vec{0} $. Multiply on the left by $ C $: $$ \\vec{x} = I\\vec{x} = (CA)\\vec{x} = C(A\\vec{x}) = C\\vec{0} = \\vec{0}. $$ So the only solution is the trivial one.</li>
<li><b>(d) $ \\Rightarrow $ (c).</b> If $ A\\vec{x} = \\vec{0} $ has only the trivial solution, the system has no free variables, because a free variable could be set to $ 1 $ and give a nontrivial solution. So every one of the $ n $ columns of $ A $ is a pivot column, and $ A $ has $ n $ pivot positions.</li>
<li><b>(c) $ \\Rightarrow $ (b).</b> If $ A $ has $ n $ pivot positions, then each of the $ n $ rows and each of the $ n $ columns contains a pivot. In an echelon form each pivot lies strictly to the right of the pivot in the row above, so the pivot of row $ i $ must be in column $ i $. The pivots therefore lie on the main diagonal, and the reduced echelon form of $ A $ is $ I_n $. So $ A $ is row equivalent to $ I_n $.</li>
<li><b>(b) $ \\Rightarrow $ (a).</b> This is the theorem from the section on the inverse of a matrix: an $ n \\times n $ matrix is invertible if and only if it is row equivalent to $ I_n $.</li>
</ol>

<p><b>Second cycle: (a) $ \\Rightarrow $ (k) $ \\Rightarrow $ (g) $ \\Rightarrow $ (a).</b></p>
<ol>
<li><b>(a) $ \\Rightarrow $ (k).</b> If $ A $ is invertible, take $ D = A^{-1} $. Then $ AD = AA^{-1} = I $.</li>
<li><b>(k) $ \\Rightarrow $ (g).</b> Suppose $ AD = I $ and let $ \\vec{b} $ be any vector in $ \\mathbb{R}^n $. Put $ \\vec{x} = D\\vec{b} $. Then $$ A\\vec{x} = A(D\\vec{b}) = (AD)\\vec{b} = I\\vec{b} = \\vec{b}, $$ so $ A\\vec{x} = \\vec{b} $ has at least one solution.</li>
<li><b>(g) $ \\Rightarrow $ (a).</b> By the theorem in the section on the matrix equation $ A\\vec{x} = \\vec{b} $, the equation has a solution for every $ \\vec{b} $ exactly when $ A $ has a pivot position in every row. Since $ A $ has $ n $ rows, it has $ n $ pivot positions, which is (c). We already showed (c) $ \\Rightarrow $ (b) $ \\Rightarrow $ (a).</li>
</ol>

<p><b>Statements (h) and (i).</b> The same theorem on $ A\\vec{x} = \\vec{b} $ says that $ A\\vec{x} = \\vec{b} $ has a solution for every $ \\vec{b} $ if and only if the columns of $ A $ span $ \\mathbb{R}^n $, so (g) $ \\Leftrightarrow $ (h). The theorem in the section on the matrix of a linear transformation says that $ \\vec{x} \\mapsto A\\vec{x} $ maps $ \\mathbb{R}^n $ onto $ \\mathbb{R}^n $ if and only if the columns of $ A $ span $ \\mathbb{R}^n $, so (h) $ \\Leftrightarrow $ (i).</p>

<p><b>Statements (e) and (f).</b> The vector equation $ x_1\\vec{a}_1 + \\cdots + x_n\\vec{a}_n = \\vec{0} $ is the same as $ A\\vec{x} = \\vec{0} $. By definition, the columns are linearly independent exactly when this equation has only the trivial solution, so (d) $ \\Leftrightarrow $ (e). The theorem in the section on the matrix of a linear transformation says that $ \\vec{x} \\mapsto A\\vec{x} $ is one to one if and only if the columns of $ A $ are linearly independent, so (e) $ \\Leftrightarrow $ (f).</p>

<p><b>Statement (l).</b> If $ A $ is invertible, then by the theorem on properties of inverses, $ A^T $ is invertible with $ (A^T)^{-1} = (A^{-1})^T $. So (a) $ \\Rightarrow $ (l). Conversely, if $ A^T $ is invertible, apply the same theorem to $ A^T $: then $ (A^T)^T = A $ is invertible. So (l) $ \\Rightarrow $ (a).</p>

<p>Every statement is now linked to (a) by a chain of implications in both directions, so for a given $ A $ the twelve statements are either all true or all false.</p>`,

    1: `<p>Recall that $ T $ is called invertible if there is a function $ S : \\mathbb{R}^n \\to \\mathbb{R}^n $ satisfying (1) and (2). Also recall that $ T(\\vec{x}) = A\\vec{x} $ for every $ \\vec{x} $, since $ A $ is the standard matrix of $ T $.</p>

<p><b>If $ T $ is invertible, then $ A $ is invertible.</b> Suppose $ S $ satisfies (1) and (2). Let $ \\vec{b} $ be any vector in $ \\mathbb{R}^n $. By (2), $ T(S(\\vec{b})) = \\vec{b} $, so $ \\vec{b} $ is the image under $ T $ of the vector $ S(\\vec{b}) $. Hence $ T $ maps $ \\mathbb{R}^n $ onto $ \\mathbb{R}^n $. By the Invertible Matrix Theorem, statement (i) implies statement (a), so $ A $ is invertible.</p>

<p><b>If $ A $ is invertible, then $ T $ is invertible.</b> Define $ S(\\vec{x}) = A^{-1}\\vec{x} $. This is a matrix transformation, so it is linear. For every $ \\vec{x} $ in $ \\mathbb{R}^n $,
$$ S(T(\\vec{x})) = A^{-1}(A\\vec{x}) = (A^{-1}A)\\vec{x} = I\\vec{x} = \\vec{x}, $$
$$ T(S(\\vec{x})) = A(A^{-1}\\vec{x}) = (AA^{-1})\\vec{x} = I\\vec{x} = \\vec{x}. $$
So $ S $ satisfies (1) and (2), and $ T $ is invertible.</p>

<p><b>Uniqueness.</b> Suppose $ U : \\mathbb{R}^n \\to \\mathbb{R}^n $ is any function that also satisfies (1) and (2), so that $ U(T(\\vec{y})) = \\vec{y} $ for every $ \\vec{y} $. Fix $ \\vec{x} $ in $ \\mathbb{R}^n $. By (2) for $ S $, we have $ \\vec{x} = T(S(\\vec{x})) $. Apply $ U $ to both sides and use (1) for $ U $ with $ \\vec{y} = S(\\vec{x}) $:
$$ U(\\vec{x}) = U(T(S(\\vec{x}))) = S(\\vec{x}). $$
Since this holds for every $ \\vec{x} $, $ U = S $. So $ S(\\vec{x}) = A^{-1}\\vec{x} $ is the only function satisfying (1) and (2).</p>`,
  },

  "properties-of-determinants": {
    0: `<p>We use the definition of the determinant by cofactor expansion across the first row: $ \\det A = a_{11} $ when $ n = 1 $, and for $ n \\geq 2 $
$$ \\det A = \\sum_{j=1}^{n} (-1)^{1+j} a_{1j} \\det A_{1j}, $$
where $ A_{ij} $ is the submatrix obtained by deleting row $ i $ and column $ j $, and $ C_{ij} = (-1)^{i+j}\\det A_{ij} $. We must show that every row expansion and every column expansion gives this same number. For $ n = 1 $ there is nothing to prove, so let $ n \\geq 2 $. The proof has four steps. For rows $ 1, 2 $ and columns $ j \\neq l $, write $ M_{jl} $ for the matrix obtained from $ A $ by deleting rows $ 1 $ and $ 2 $ and columns $ j $ and $ l $; note $ M_{jl} = M_{lj} $.</p>

<p><b>Step 1: the first column expansion equals the first row expansion.</b> We use induction on $ n $. For $ n = 2 $ both expansions give $ a_{11}a_{22} - a_{12}a_{21} $. Now let $ n \\geq 3 $ and assume the result for size $ n - 1 $. For rows $ 1, i $ and columns $ 1, j $ with $ i, j \\geq 2 $, let $ N_{ij} $ be $ A $ with rows $ 1, i $ and columns $ 1, j $ deleted. In the first row expansion, the term $ j = 1 $ is $ a_{11}\\det A_{11} $. For $ j \\geq 2 $, expand $ \\det A_{1j} $ down its first column, which is allowed by the induction hypothesis. That column holds the entries $ a_{i1} $ with $ i \\geq 2 $, sitting in row $ i - 1 $ of $ A_{1j} $, and the minor of each is $ N_{ij} $. So
$$ \\det A = a_{11}\\det A_{11} + \\sum_{i \\geq 2}\\sum_{j \\geq 2} (-1)^{1+j}(-1)^{(i-1)+1} a_{1j}a_{i1}\\det N_{ij}. $$
In the first column expansion $ \\sum_i (-1)^{i+1}a_{i1}\\det A_{i1} $, the term $ i = 1 $ is again $ a_{11}\\det A_{11} $. For $ i \\geq 2 $, expand $ \\det A_{i1} $ across its first row (the definition). That row holds the entries $ a_{1j} $ with $ j \\geq 2 $, sitting in column $ j - 1 $, each with minor $ N_{ij} $. So the first column expansion equals
$$ a_{11}\\det A_{11} + \\sum_{i \\geq 2}\\sum_{j \\geq 2} (-1)^{i+1}(-1)^{1+(j-1)} a_{i1}a_{1j}\\det N_{ij}. $$
Both signs equal $ (-1)^{i+j+1} $, so the two sums agree.</p>

<p><b>Step 2: interchanging two adjacent rows changes the sign of $ \\det $.</b> We use induction on $ n $. First take rows $ 1 $ and $ 2 $, for any $ n \\geq 2 $. Expanding $ \\det A $ across row $ 1 $, and then each $ \\det A_{1j} $ across its first row (row $ 2 $ of $ A $ with column $ j $ removed), gives
$$ \\det A = \\sum_{j \\neq l} \\varepsilon(j,l)\\, a_{1j}a_{2l}\\det M_{jl}, $$
where $ \\varepsilon(j,l) = (-1)^{j+l} $ if $ l \\lt j $ and $ \\varepsilon(j,l) = (-1)^{j+l+1} $ if $ l \\gt j $, because $ a_{2l} $ sits in column $ l $ of $ A_{1j} $ when $ l \\lt j $ and in column $ l - 1 $ when $ l \\gt j $. (For $ n = 2 $, read $ \\det M_{jl} $ as $ 1 $.) In every case $ \\varepsilon(l,j) = -\\varepsilon(j,l) $. If $ B $ is $ A $ with rows $ 1 $ and $ 2 $ interchanged, the same formula gives $ \\det B = \\sum_{j \\neq l}\\varepsilon(j,l)\\,a_{2j}a_{1l}\\det M_{jl} $. Renaming $ j $ and $ l $ and using $ M_{lj} = M_{jl} $,
$$ \\det B = \\sum_{j \\neq l}\\varepsilon(l,j)\\,a_{1j}a_{2l}\\det M_{jl} = -\\det A. $$
Now take rows $ k $ and $ k+1 $ with $ k \\geq 2 $ (so $ n \\geq 3 $). Then $ B $ has the same first row as $ A $, and each $ B_{1j} $ is $ A_{1j} $ with two adjacent rows interchanged, so $ \\det B_{1j} = -\\det A_{1j} $ by the induction hypothesis. Expanding across row $ 1 $ gives $ \\det B = -\\det A $.</p>

<p><b>Step 3: expansion across row $ i $.</b> Move row $ i $ to the top by interchanging it with the row above it $ i - 1 $ times. The result $ B $ has rows $ \\text{row}_i, \\text{row}_1, \\dots, \\text{row}_{i-1}, \\text{row}_{i+1}, \\dots, \\text{row}_n $, and by Step 2, $ \\det B = (-1)^{i-1}\\det A $. Deleting the first row of $ B $ leaves the other rows of $ A $ in their original order, so $ B_{1j} = A_{ij} $. Expanding $ \\det B $ across its first row,
$$ \\det A = (-1)^{i-1}\\det B = (-1)^{i-1}\\sum_{j=1}^n (-1)^{1+j}a_{ij}\\det A_{ij} = \\sum_{j=1}^n a_{ij}C_{ij}. $$</p>

<p><b>Step 4: expansion down column $ j $.</b> First, $ \\det A^T = \\det A $ for every square matrix, by induction on $ n $: the case $ n = 1 $ is clear, and the minors of $ A^T $ satisfy $ (A^T)_{1j} = (A_{j1})^T $, so by the induction hypothesis and Step 1,
$$ \\det A^T = \\sum_{j} (-1)^{1+j} a_{j1}\\det (A_{j1})^T = \\sum_{j}(-1)^{j+1}a_{j1}\\det A_{j1} = \\det A. $$
Now row $ j $ of $ A^T $ is column $ j $ of $ A $, and $ (A^T)_{ji} = (A_{ij})^T $. Expanding $ \\det A^T $ across row $ j $ (Step 3) and using $ \\det (A_{ij})^T = \\det A_{ij} $,
$$ \\det A = \\det A^T = \\sum_{i=1}^n (-1)^{j+i}a_{ij}\\det A_{ij} = a_{1j}C_{1j} + a_{2j}C_{2j} + \\cdots + a_{nj}C_{nj}. $$</p>`,

    1: `<p>We use induction on the size $ n $, together with the cofactor expansion theorem (the determinant can be computed across any row or down any column). For $ n = 1 $, $ A = [a_{11}] $ and $ \\det A = a_{11} $, which is the product of its one diagonal entry.</p>

<p>Now let $ n \\geq 2 $ and assume the result for triangular matrices of size $ n - 1 $.</p>
<ol>
<li><b>$ A $ upper triangular.</b> Every entry below the diagonal is $ 0 $, so the first column of $ A $ is $ (a_{11}, 0, \\dots, 0) $. Expanding down the first column, only one term survives:
$$ \\det A = a_{11}C_{11} = a_{11}\\det A_{11}. $$
The submatrix $ A_{11} $, obtained by deleting row $ 1 $ and column $ 1 $, is upper triangular of size $ n - 1 $ with diagonal entries $ a_{22}, \\dots, a_{nn} $. By the induction hypothesis $ \\det A_{11} = a_{22}\\cdots a_{nn} $, so $ \\det A = a_{11}a_{22}\\cdots a_{nn} $.</li>
<li><b>$ A $ lower triangular.</b> Every entry above the diagonal is $ 0 $, so the first row of $ A $ is $ (a_{11}, 0, \\dots, 0) $. Expanding across the first row gives again $ \\det A = a_{11}\\det A_{11} $, and now $ A_{11} $ is lower triangular of size $ n - 1 $ with diagonal entries $ a_{22}, \\dots, a_{nn} $. By the induction hypothesis, $ \\det A = a_{11}a_{22}\\cdots a_{nn} $.</li>
</ol>
<p>In both cases $ \\det A $ is the product of the entries on the main diagonal.</p>`,

    2: `<p>Let $ A $ be $ n \\times n $. We use the cofactor expansion theorem: $ \\det A $ may be computed across any row. A key observation: the minor $ A_{ij} $ does not involve row $ i $ of $ A $ at all, so changing only row $ i $ does not change the cofactors $ C_{ij} $ of that row. We prove (c), then (b), then (a).</p>

<p><b>(c)</b> Suppose row $ i $ is multiplied by $ k $ to give $ B $. Then $ b_{ij} = k a_{ij} $, and $ B_{ij} = A_{ij} $ because the two matrices differ only in row $ i $. Expanding across row $ i $,
$$ \\det B = \\sum_{j=1}^n (-1)^{i+j}(k a_{ij})\\det A_{ij} = k\\sum_{j=1}^n (-1)^{i+j}a_{ij}\\det A_{ij} = k\\det A. $$</p>

<p><b>(b)</b> We use induction on $ n $. For $ n = 2 $,
$$ \\det\\begin{bmatrix} c & d \\\\ a & b \\end{bmatrix} = cb - da = -(ad - bc) = -\\det\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}. $$
Let $ n \\geq 3 $ and assume the result for size $ n - 1 $. Suppose $ B $ is $ A $ with rows $ p $ and $ q $ interchanged. Since $ n \\geq 3 $, we can pick a row $ r $ with $ r \\neq p $ and $ r \\neq q $. Row $ r $ of $ B $ equals row $ r $ of $ A $. Each $ B_{rj} $ is obtained from $ A_{rj} $ by interchanging two rows (the ones that came from rows $ p $ and $ q $), so by the induction hypothesis $ \\det B_{rj} = -\\det A_{rj} $. Expanding across row $ r $,
$$ \\det B = \\sum_{j=1}^n (-1)^{r+j}a_{rj}\\det B_{rj} = -\\sum_{j=1}^n (-1)^{r+j}a_{rj}\\det A_{rj} = -\\det A. $$</p>

<p><b>A consequence of (b).</b> If a square matrix $ M $ has two equal rows, interchanging them leaves $ M $ unchanged, so by (b) $ \\det M = -\\det M $, which forces $ \\det M = 0 $.</p>

<p><b>(a)</b> Suppose $ c $ times row $ p $ is added to row $ i $ (with $ p \\neq i $) to give $ B $. Then $ b_{ij} = a_{ij} + c\\,a_{pj} $ and, as before, $ B_{ij} = A_{ij} $. Expanding across row $ i $,
$$ \\det B = \\sum_{j=1}^n (-1)^{i+j}(a_{ij} + c\\,a_{pj})\\det A_{ij} = \\det A + c\\sum_{j=1}^n (-1)^{i+j}a_{pj}\\det A_{ij}. $$
Let $ A' $ be the matrix obtained from $ A $ by replacing row $ i $ with a copy of row $ p $. Its minors along row $ i $ are $ A'_{ij} = A_{ij} $, and its row $ i $ entries are $ a_{pj} $, so the last sum is exactly the expansion of $ \\det A' $ across row $ i $. But $ A' $ has two equal rows (rows $ i $ and $ p $), so $ \\det A' = 0 $. Therefore $ \\det B = \\det A $.</p>`,

    3: `<p>Let $ A $ be $ n \\times n $. Reduce $ A $ to an echelon form $ U $ using only row replacements and row interchanges. This is always possible, because scaling a row is never needed to reach an echelon form. Suppose $ r $ interchanges are used. By the row operations theorem, a replacement does not change the determinant and an interchange changes its sign, so
$$ \\det A = (-1)^r \\det U. $$</p>

<p>Since $ U $ is a square matrix in echelon form, every entry below its main diagonal is $ 0 $, so $ U $ is upper triangular. By the theorem on triangular matrices,
$$ \\det U = u_{11}u_{22}\\cdots u_{nn}. $$</p>

<p><b>If $ A $ is invertible, then $ \\det A \\neq 0 $.</b> By the Invertible Matrix Theorem, $ A $ has $ n $ pivot positions, and $ U $ has the same pivot positions. Then every row of $ U $ has a pivot. Pivots move strictly to the right as we go down the rows, so the pivot of row $ i $ is in column $ i $. Thus each diagonal entry $ u_{ii} $ is a pivot and is nonzero, so $ \\det U \\neq 0 $ and $ \\det A = (-1)^r\\det U \\neq 0 $.</p>

<p><b>If $ A $ is not invertible, then $ \\det A = 0 $.</b> By the Invertible Matrix Theorem, $ A $ has fewer than $ n $ pivot positions, so some row of $ U $ has no pivot. A row with no pivot is a zero row, and zero rows sit at the bottom of an echelon form, so the last row of $ U $ is zero. In particular $ u_{nn} = 0 $, so $ \\det U = 0 $ and $ \\det A = 0 $.</p>

<p>Together these show that $ A $ is invertible if and only if $ \\det A \\neq 0 $.</p>`,

    4: `<p>We use induction on $ n $, together with the cofactor expansion theorem (the determinant can be computed across any row or down any column).</p>

<p>For $ n = 1 $, $ A = [a_{11}] = A^T $, so the statement is clear.</p>

<p>Let $ n \\geq 2 $ and assume that $ \\det M^T = \\det M $ for every $ (n-1) \\times (n-1) $ matrix $ M $. Write $ B = A^T $, so $ b_{ij} = a_{ji} $. Deleting row $ i $ and column $ j $ of $ A^T $ gives the same matrix as deleting row $ j $ and column $ i $ of $ A $ and then transposing, that is,
$$ B_{ij} = (A_{ji})^T. $$
By the induction hypothesis, $ \\det B_{ij} = \\det A_{ji} $. Now expand $ \\det A^T $ across its first row and $ \\det A $ down its first column:
$$ \\det A^T = \\sum_{j=1}^n (-1)^{1+j} b_{1j}\\det B_{1j} = \\sum_{j=1}^n (-1)^{1+j} a_{j1}\\det A_{j1}. $$
The right side is exactly the cofactor expansion of $ \\det A $ down its first column, $ a_{11}C_{11} + a_{21}C_{21} + \\cdots + a_{n1}C_{n1} $. By the cofactor expansion theorem this equals $ \\det A $. Therefore $ \\det A^T = \\det A $.</p>`,

    5: `<p>We use elementary matrices. Recall from the section on the inverse of a matrix that performing an elementary row operation on an $ n \\times n $ matrix $ B $ gives $ EB $, where $ E $ is the elementary matrix obtained by doing that same operation on $ I_n $; that every elementary matrix is invertible with an elementary inverse; and that an invertible $ A $ satisfies $ E_p\\cdots E_1 A = I_n $ for some elementary matrices.</p>

<p><b>Step 1: $ \\det(EB) = (\\det E)(\\det B) $ for every elementary matrix $ E $.</b> By the row operations theorem, $ \\det(EB) = \\alpha\\det B $, where $ \\alpha = 1 $ if $ E $ is a row replacement, $ \\alpha = -1 $ if $ E $ is an interchange, and $ \\alpha = k $ if $ E $ scales a row by $ k $. The number $ \\alpha $ depends only on the type of operation, not on $ B $. Taking $ B = I $ gives $ \\det E = \\alpha\\det I = \\alpha $. Hence $ \\det(EB) = (\\det E)(\\det B) $. Applying this repeatedly, for elementary matrices $ F_1, \\dots, F_p $,
$$ \\det(F_1F_2\\cdots F_pB) = (\\det F_1)\\det(F_2\\cdots F_pB) = \\cdots = (\\det F_1)(\\det F_2)\\cdots(\\det F_p)(\\det B). $$</p>

<p><b>Step 2: $ A $ not invertible.</b> Then $ AB $ is not invertible either. Indeed, if $ AB $ had an inverse $ W $, then $ A(BW) = (AB)W = I $, and by the Invertible Matrix Theorem (statement (k)) $ A $ would be invertible. By the theorem that a matrix is invertible exactly when its determinant is nonzero, $ \\det(AB) = 0 $ and $ \\det A = 0 $, so $ \\det(AB) = 0 = (\\det A)(\\det B) $.</p>

<p><b>Step 3: $ A $ invertible.</b> Then $ E_p\\cdots E_1A = I $ for some elementary matrices, so
$$ A = E_1^{-1}E_2^{-1}\\cdots E_p^{-1} = F_1F_2\\cdots F_p, $$
where each $ F_i = E_i^{-1} $ is elementary. By Step 1 with $ B = I $, $ \\det A = (\\det F_1)\\cdots(\\det F_p) $. By Step 1 again,
$$ \\det(AB) = \\det(F_1\\cdots F_pB) = (\\det F_1)\\cdots(\\det F_p)(\\det B) = (\\det A)(\\det B). $$
In both cases $ \\det(AB) = (\\det A)(\\det B) $.</p>`,
  },

  "cramers-rules-volume-and-linear-transformations": {
    0: `<p>Recall that $ A_i(\\vec{b}) $ is the matrix obtained from $ A $ by replacing column $ i $ with $ \\vec{b} $. Write $ A = \\begin{bmatrix} \\vec{a}_1 & \\cdots & \\vec{a}_n \\end{bmatrix} $ and $ I = \\begin{bmatrix} \\vec{e}_1 & \\cdots & \\vec{e}_n \\end{bmatrix} $. Since $ A $ is invertible, $ A\\vec{x} = \\vec{b} $ has a unique solution $ \\vec{x} $, and $ \\det A \\neq 0 $ because a square matrix is invertible if and only if its determinant is nonzero.</p>

<p>Let $ I_i(\\vec{x}) $ be the identity matrix with column $ i $ replaced by $ \\vec{x} $. Multiply column by column:
$$ A\\,I_i(\\vec{x}) = \\begin{bmatrix} A\\vec{e}_1 & \\cdots & A\\vec{x} & \\cdots & A\\vec{e}_n \\end{bmatrix} = \\begin{bmatrix} \\vec{a}_1 & \\cdots & \\vec{b} & \\cdots & \\vec{a}_n \\end{bmatrix} = A_i(\\vec{b}), $$
because $ A\\vec{e}_j = \\vec{a}_j $ and $ A\\vec{x} = \\vec{b} $.</p>

<p>Next we compute $ \\det I_i(\\vec{x}) $. For $ j \\neq i $, column $ j $ of $ I_i(\\vec{x}) $ is $ \\vec{e}_j $, which has a $ 0 $ in row $ i $. So row $ i $ of $ I_i(\\vec{x}) $ has only one entry that can be nonzero, namely $ x_i $ in column $ i $. Expanding across row $ i $,
$$ \\det I_i(\\vec{x}) = (-1)^{i+i}x_i\\det I_{n-1} = x_i, $$
since deleting row $ i $ and column $ i $ leaves the $ (n-1) \\times (n-1) $ identity matrix.</p>

<p>By the multiplicative property of determinants,
$$ (\\det A)\\,x_i = (\\det A)\\big(\\det I_i(\\vec{x})\\big) = \\det\\big(A\\,I_i(\\vec{x})\\big) = \\det A_i(\\vec{b}). $$
Dividing by $ \\det A \\neq 0 $ gives
$$ x_i = \\frac{\\det A_i(\\vec{b})}{\\det A}, \\quad i = 1, 2, \\dots, n. $$</p>`,

    1: `<p>Recall that $ \\text{adj}\\,A $ is the transpose of the matrix of cofactors, so its $ (i,j) $ entry is $ C_{ji} = (-1)^{j+i}\\det A_{ji} $. We show that the $ (i,j) $ entry of $ A^{-1} $ equals $ C_{ji}/\\det A $. Note $ \\det A \\neq 0 $ because $ A $ is invertible.</p>

<p>Fix a column index $ j $. The $ j $-th column of $ A^{-1} $ is $ A^{-1}\\vec{e}_j $, which by the theorem on solving $ A\\vec{x} = \\vec{b} $ with an inverse is the unique solution $ \\vec{x} $ of
$$ A\\vec{x} = \\vec{e}_j. $$
The $ i $-th entry of this solution is the $ (i,j) $ entry of $ A^{-1} $. By Cramer's Rule,
$$ (A^{-1})_{ij} = x_i = \\frac{\\det A_i(\\vec{e}_j)}{\\det A}. $$</p>

<p>Now compute $ \\det A_i(\\vec{e}_j) $ by cofactor expansion down column $ i $. That column is $ \\vec{e}_j $, whose only nonzero entry is a $ 1 $ in row $ j $. So only one term survives, and its minor is obtained by deleting row $ j $ and column $ i $. Deleting column $ i $ removes $ \\vec{e}_j $, and what remains is the same as deleting row $ j $ and column $ i $ of $ A $, namely $ A_{ji} $. Therefore
$$ \\det A_i(\\vec{e}_j) = (-1)^{j+i}\\cdot 1\\cdot\\det A_{ji} = C_{ji}. $$</p>

<p>Putting these together, $ (A^{-1})_{ij} = C_{ji}/\\det A = (\\text{adj}\\,A)_{ij}/\\det A $ for every $ i $ and $ j $. Hence
$$ A^{-1} = \\frac{1}{\\det A}\\,\\text{adj}\\,A. $$</p>`,
  },
};
