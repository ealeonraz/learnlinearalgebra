// New proofs, batch B. See ./types.ts for the format.
import type { ProofBatch } from "./types";

export const PROOFS_B: ProofBatch = {
  "linearly-independent-sets-bases": {
    0: `<p>
We prove the two directions separately.
</p>

<p>
<b>If some $ \\vec{v}_j $ is a combination of the preceding vectors, the set is dependent.</b><br>
Suppose that for some $ j > 1 $ there are scalars $ c_1, \\dots, c_{j-1} $ with
$$
\\vec{v}_j = c_1 \\vec{v}_1 + \\cdots + c_{j-1} \\vec{v}_{j-1}.
$$
Moving $ \\vec{v}_j $ to the other side and giving every later vector the weight $ 0 $, we get
$$
c_1 \\vec{v}_1 + \\cdots + c_{j-1} \\vec{v}_{j-1} + (-1)\\vec{v}_j + 0\\vec{v}_{j+1} + \\cdots + 0\\vec{v}_p = \\vec{0}.
$$
The weight on $ \\vec{v}_j $ is $ -1 \\neq 0 $, so this is a nontrivial linear dependence relation. Hence $ \\{ \\vec{v}_1, \\dots, \\vec{v}_p \\} $ is linearly dependent.
</p>

<p>
<b>If the set is dependent, some $ \\vec{v}_j $ is a combination of the preceding vectors.</b><br>
Suppose the set is linearly dependent. Then there are scalars $ c_1, \\dots, c_p $, not all zero, with
$$
c_1 \\vec{v}_1 + c_2 \\vec{v}_2 + \\cdots + c_p \\vec{v}_p = \\vec{0}.
$$
Let $ j $ be the largest index with $ c_j \\neq 0 $. Then all weights after $ c_j $ are zero, so the relation reads
$$
c_1 \\vec{v}_1 + \\cdots + c_j \\vec{v}_j = \\vec{0}.
$$
If $ j = 1 $, this says $ c_1 \\vec{v}_1 = \\vec{0} $ with $ c_1 \\neq 0 $. Multiplying by $ 1/c_1 $ gives $ \\vec{v}_1 = \\vec{0} $, which contradicts the hypothesis $ \\vec{v}_1 \\neq \\vec{0} $. So $ j > 1 $. Since $ c_j \\neq 0 $, we can solve for $ \\vec{v}_j $:
$$
\\vec{v}_j = \\left( -\\frac{c_1}{c_j} \\right) \\vec{v}_1 + \\cdots + \\left( -\\frac{c_{j-1}}{c_j} \\right) \\vec{v}_{j-1}.
$$
So $ \\vec{v}_j $, with $ j > 1 $, is a linear combination of the preceding vectors $ \\vec{v}_1, \\dots, \\vec{v}_{j-1} $.
</p>`,

    1: `<p>
<b>Part a.</b> Suppose $ \\vec{v}_k $ is a linear combination of the other vectors in $ S $, say
$$
\\vec{v}_k = \\sum_{i \\neq k} a_i \\vec{v}_i.
$$
Let $ H' $ be the span of the set obtained from $ S $ by removing $ \\vec{v}_k $. Every linear combination of the remaining vectors is also a linear combination of all of $ S $ (give $ \\vec{v}_k $ the weight $ 0 $), so $ H' \\subseteq H $.
</p>

<p>
For the other inclusion, take any $ \\vec{x} \\in H $. Then $ \\vec{x} = c_1 \\vec{v}_1 + \\cdots + c_p \\vec{v}_p $ for some scalars $ c_i $. Replace $ \\vec{v}_k $ by the expression above:
$$
\\vec{x} = \\sum_{i \\neq k} c_i \\vec{v}_i + c_k \\sum_{i \\neq k} a_i \\vec{v}_i = \\sum_{i \\neq k} (c_i + c_k a_i) \\vec{v}_i.
$$
This writes $ \\vec{x} $ as a linear combination of the vectors other than $ \\vec{v}_k $, so $ \\vec{x} \\in H' $. Therefore $ H \\subseteq H' $, and the two sets are equal. The smaller set still spans $ H $.
</p>

<p>
<b>Part b.</b> Assume $ H \\neq \\{ \\vec{0} \\} $. We remove vectors from $ S $ one at a time while keeping a set that spans $ H $.
</p>

<ol>
<li>If the current spanning set is linearly independent, it is a basis for $ H $ and we stop.</li>
<li>If the current set $ \\{ \\vec{u}_1, \\dots, \\vec{u}_r \\} $ is linearly dependent, there is a relation $ d_1 \\vec{u}_1 + \\cdots + d_r \\vec{u}_r = \\vec{0} $ with some $ d_k \\neq 0 $. If $ r = 1 $ this would mean $ \\vec{u}_1 = \\vec{0} $, so the set would span only $ \\{ \\vec{0} \\} $, which is impossible because it spans $ H \\neq \\{ \\vec{0} \\} $. So $ r \\geq 2 $, and solving for $ \\vec{u}_k $ shows that $ \\vec{u}_k $ is a linear combination of the other vectors in the current set. By part a, removing $ \\vec{u}_k $ leaves a set that still spans $ H $.</li>
</ol>

<p>
Each removal makes the set smaller, and $ S $ has only $ p $ vectors, so the process must stop. It can only stop in step 1, when the remaining set is linearly independent and still spans $ H $. That remaining set is a subset of $ S $ and is a basis for $ H $.
</p>`,

    2: `<p>
Let $ B $ be the reduced echelon form of $ A $. Row operations do not change the solution set of a homogeneous system, so for every vector $ \\vec{x} $,
$$
A\\vec{x} = \\vec{0} \\quad \\text{if and only if} \\quad B\\vec{x} = \\vec{0}.
$$
Since $ A\\vec{x} $ is the combination of the columns of $ A $ with weights $ x_1, \\dots, x_n $, this says that the columns of $ A $ and the columns of $ B $ satisfy exactly the same linear dependence relations. (If $ A $ has no pivot columns, then $ A $ is the zero matrix, $ \\operatorname{Col} A = \\{ \\vec{0} \\} $, and the empty set is its basis by convention, so assume $ A $ has pivot columns.)
</p>

<p>
<b>The pivot columns of $ A $ are linearly independent.</b> In $ B $, the pivot columns are distinct columns of the identity matrix, $ \\vec{e}_1, \\dots, \\vec{e}_r $, so they are linearly independent. Suppose some combination of the pivot columns of $ A $ equals $ \\vec{0} $. Let $ \\vec{x} $ hold those weights in the pivot positions and zeros elsewhere. Then $ A\\vec{x} = \\vec{0} $, so $ B\\vec{x} = \\vec{0} $, which is a relation among the pivot columns of $ B $ alone. Their independence forces all the weights to be zero. So the pivot columns of $ A $ are linearly independent.
</p>

<p>
<b>The pivot columns of $ A $ span $ \\operatorname{Col} A $.</b> Let $ \\vec{b}_j $ be a nonpivot column of $ B $. The rows of $ B $ below row $ r $ are zero, so $ \\vec{b}_j $ has nonzero entries only in rows $ 1, \\dots, r $. Hence $ \\vec{b}_j = \\beta_1 \\vec{e}_1 + \\cdots + \\beta_r \\vec{e}_r $, a combination of the pivot columns of $ B $. Moving $ \\vec{b}_j $ to the other side gives a vector $ \\vec{x} $ with $ B\\vec{x} = \\vec{0} $. Then $ A\\vec{x} = \\vec{0} $ as well, which says that the column $ \\vec{a}_j $ of $ A $ is the same combination of the pivot columns of $ A $. So every nonpivot column of $ A $ is a linear combination of the pivot columns of $ A $.
</p>

<p>
By part a of the Spanning Set Theorem, we can remove the nonpivot columns of $ A $ one at a time without changing the span. What remains, the pivot columns, still spans $ \\operatorname{Col} A $. Being linearly independent and spanning $ \\operatorname{Col} A $, the pivot columns of $ A $ form a basis for $ \\operatorname{Col} A $.
</p>`,
  },

  "coordinate-systems": {
    0: `<p>
<b>Existence.</b> Since $ \\mathcal{B} $ is a basis for $ V $, it spans $ V $. So every $ \\vec{x} \\in V $ can be written as
$$
\\vec{x} = c_1 \\vec{b}_1 + \\cdots + c_n \\vec{b}_n
$$
for some scalars $ c_1, \\dots, c_n $.
</p>

<p>
<b>Uniqueness.</b> Suppose $ \\vec{x} $ also has a representation
$$
\\vec{x} = d_1 \\vec{b}_1 + \\cdots + d_n \\vec{b}_n.
$$
Subtracting the two expressions for $ \\vec{x} $ gives
$$
\\vec{0} = \\vec{x} - \\vec{x} = (c_1 - d_1)\\vec{b}_1 + \\cdots + (c_n - d_n)\\vec{b}_n.
$$
Since $ \\mathcal{B} $ is a basis, it is linearly independent, so the only way a combination of $ \\vec{b}_1, \\dots, \\vec{b}_n $ can equal $ \\vec{0} $ is with all weights zero. Therefore $ c_i - d_i = 0 $, that is $ c_i = d_i $, for every $ i = 1, \\dots, n $. The two representations are the same, so the scalars $ c_1, \\dots, c_n $ are unique.
</p>`,

    1: `<p>
By the Unique Representation Theorem, each $ \\vec{x} \\in V $ can be written in exactly one way as $ \\vec{x} = c_1 \\vec{b}_1 + \\cdots + c_n \\vec{b}_n $, and $ [\\vec{x}]_\\mathcal{B} $ is the vector in $ \\mathbb{R}^n $ with entries $ c_1, \\dots, c_n $. So the coordinate mapping $ T(\\vec{x}) = [\\vec{x}]_\\mathcal{B} $ is a well defined function from $ V $ to $ \\mathbb{R}^n $. We check that it is linear, one-to-one, and onto.
</p>

<ol>
<li><b>Linear.</b> Let $ \\vec{x} = c_1 \\vec{b}_1 + \\cdots + c_n \\vec{b}_n $ and $ \\vec{y} = d_1 \\vec{b}_1 + \\cdots + d_n \\vec{b}_n $, and let $ k $ be a scalar. Then
$$
\\vec{x} + \\vec{y} = (c_1 + d_1)\\vec{b}_1 + \\cdots + (c_n + d_n)\\vec{b}_n, \\qquad k\\vec{x} = (kc_1)\\vec{b}_1 + \\cdots + (kc_n)\\vec{b}_n.
$$
Because representations are unique, these weights are the coordinates. So
$$
[\\vec{x} + \\vec{y}]_\\mathcal{B} = \\begin{bmatrix} c_1 + d_1 \\\\ \\vdots \\\\ c_n + d_n \\end{bmatrix} = [\\vec{x}]_\\mathcal{B} + [\\vec{y}]_\\mathcal{B}, \\qquad [k\\vec{x}]_\\mathcal{B} = \\begin{bmatrix} kc_1 \\\\ \\vdots \\\\ kc_n \\end{bmatrix} = k[\\vec{x}]_\\mathcal{B}.
$$
</li>
<li><b>One-to-one.</b> Suppose $ [\\vec{x}]_\\mathcal{B} = [\\vec{y}]_\\mathcal{B} $, with common entries $ c_1, \\dots, c_n $. Then
$$
\\vec{x} = c_1 \\vec{b}_1 + \\cdots + c_n \\vec{b}_n = \\vec{y}.
$$
So different vectors in $ V $ have different coordinate vectors.</li>
<li><b>Onto.</b> Let $ \\vec{c} $ be any vector in $ \\mathbb{R}^n $ with entries $ c_1, \\dots, c_n $. The vector $ \\vec{x} = c_1 \\vec{b}_1 + \\cdots + c_n \\vec{b}_n $ lies in $ V $, because $ V $ is closed under addition and scalar multiplication, and by definition $ [\\vec{x}]_\\mathcal{B} = \\vec{c} $. So every vector in $ \\mathbb{R}^n $ is the image of some vector in $ V $.</li>
</ol>

<p>
Therefore $ \\vec{x} \\mapsto [\\vec{x}]_\\mathcal{B} $ is a one-to-one linear transformation from $ V $ onto $ \\mathbb{R}^n $.
</p>`,
  },

  "the-dimension-of-a-vector-space": {
    0: `<p>
First let $ \\{ \\vec{u}_1, \\dots, \\vec{u}_p \\} $ be a finite set in $ V $ with $ p > n $. Consider the coordinate vectors
$$
[\\vec{u}_1]_\\mathcal{B}, \\dots, [\\vec{u}_p]_\\mathcal{B} \\in \\mathbb{R}^n.
$$
This is a set of $ p $ vectors in $ \\mathbb{R}^n $, and $ p > n $. A set in $ \\mathbb{R}^n $ with more vectors than entries in each vector is linearly dependent (from the section on linear independence). So there are scalars $ c_1, \\dots, c_p $, not all zero, with
$$
c_1 [\\vec{u}_1]_\\mathcal{B} + \\cdots + c_p [\\vec{u}_p]_\\mathcal{B} = \\vec{0}.
$$
The coordinate mapping is a linear transformation (theorem from Coordinate Systems), so the left side equals $ [c_1 \\vec{u}_1 + \\cdots + c_p \\vec{u}_p]_\\mathcal{B} $. Thus the vector $ \\vec{w} = c_1 \\vec{u}_1 + \\cdots + c_p \\vec{u}_p $ has coordinate vector $ \\vec{0} $, which means
$$
\\vec{w} = 0\\vec{b}_1 + \\cdots + 0\\vec{b}_n = \\vec{0}.
$$
So $ c_1 \\vec{u}_1 + \\cdots + c_p \\vec{u}_p = \\vec{0} $ with the $ c_i $ not all zero. This is a nontrivial linear dependence relation, so $ \\{ \\vec{u}_1, \\dots, \\vec{u}_p \\} $ is linearly dependent.
</p>

<p>
If a set in $ V $ is infinite, it contains a finite subset of $ n + 1 $ vectors. By the argument above that subset has a nontrivial dependence relation, and this relation is also a dependence relation for the whole set. So every set in $ V $ with more than $ n $ vectors is linearly dependent.
</p>`,

    1: `<p>
Let $ \\mathcal{B}_1 $ be a basis of $ V $ with $ n $ vectors, and let $ \\mathcal{B}_2 $ be any other basis of $ V $.
</p>

<p>
Since $ \\mathcal{B}_1 $ is a basis with $ n $ vectors, the previous theorem says every set in $ V $ with more than $ n $ vectors is linearly dependent. But $ \\mathcal{B}_2 $ is a basis, so it is linearly independent. Therefore $ \\mathcal{B}_2 $ has at most $ n $ vectors. In particular $ \\mathcal{B}_2 $ is finite; say it has $ m $ vectors, with $ m \\leq n $.
</p>

<p>
Now reverse the roles. Since $ \\mathcal{B}_2 $ is a basis with $ m $ vectors, the previous theorem says every set in $ V $ with more than $ m $ vectors is linearly dependent. The basis $ \\mathcal{B}_1 $ is linearly independent, so it has at most $ m $ vectors, that is $ n \\leq m $.
</p>

<p>
Combining $ m \\leq n $ and $ n \\leq m $ gives $ m = n $. So every basis of $ V $ consists of exactly $ n $ vectors.
</p>`,

    2: `<p>
Let $ n = \\dim V $. If $ H = \\{ \\vec{0} \\} $, then $ \\dim H = 0 \\leq n $ and the only linearly independent set in $ H $ is the empty set, which is a basis for $ \\{ \\vec{0} \\} $ by convention. So assume $ H \\neq \\{ \\vec{0} \\} $.
</p>

<p>
Let $ S = \\{ \\vec{u}_1, \\dots, \\vec{u}_k \\} $ be a linearly independent set in $ H $. Since $ S $ also lies in $ V $, and $ V $ has a basis of $ n $ vectors, the theorem that any set in $ V $ with more than $ n $ vectors is dependent shows that $ k \\leq n $. (We may also take $ S $ to be empty, with $ k = 0 $.) We enlarge $ S $ step by step.
</p>

<ol>
<li>If $ S $ spans $ H $, then $ S $ is a linearly independent spanning set, so it is a basis for $ H $, and we stop.</li>
<li>If $ S $ does not span $ H $, pick a vector $ \\vec{u}_{k+1} \\in H $ that is not in $ \\operatorname{Span} S $. We claim $ \\{ \\vec{u}_1, \\dots, \\vec{u}_{k+1} \\} $ is still linearly independent. Suppose
$$
c_1 \\vec{u}_1 + \\cdots + c_k \\vec{u}_k + c_{k+1} \\vec{u}_{k+1} = \\vec{0}.
$$
If $ c_{k+1} \\neq 0 $, we could solve for $ \\vec{u}_{k+1} $ as a combination of $ \\vec{u}_1, \\dots, \\vec{u}_k $, so it would lie in $ \\operatorname{Span} S $, which is false. Hence $ c_{k+1} = 0 $, and then $ c_1 \\vec{u}_1 + \\cdots + c_k \\vec{u}_k = \\vec{0} $, so $ c_1 = \\cdots = c_k = 0 $ because $ S $ is independent. Replace $ S $ by this larger set and go back to step 1.</li>
</ol>

<p>
Every set produced is a linearly independent set in $ V $, so by the same theorem it has at most $ n $ vectors. Each pass through step 2 adds one vector, so step 2 can happen only finitely many times, and the process ends in step 1. At that point we have expanded the original independent set to a basis for $ H $, and this basis has at most $ n $ vectors.
</p>

<p>
Starting from the empty set, the same process produces a basis for $ H $ with at most $ n $ vectors. So $ H $ is finite-dimensional and
$$
\\dim H \\leq n = \\dim V.
$$
</p>`,

    3: `<p>
Let $ V $ be $ p $-dimensional with $ p \\geq 1 $, so every basis of $ V $ has exactly $ p $ vectors (by the theorem that all bases of $ V $ have the same number of vectors).
</p>

<p>
<b>A linearly independent set of $ p $ elements is a basis.</b> Let $ S $ be a linearly independent set of exactly $ p $ elements in $ V $. Apply the previous theorem with $ H = V $: the set $ S $ can be expanded, if necessary, to a basis $ \\mathcal{B} $ of $ V $, with $ S \\subseteq \\mathcal{B} $. The basis $ \\mathcal{B} $ has exactly $ p $ elements, and $ S $ already has $ p $ elements. So no vectors were added, $ \\mathcal{B} = S $, and $ S $ is a basis for $ V $.
</p>

<p>
<b>A spanning set of $ p $ elements is a basis.</b> Let $ S $ be a set of exactly $ p $ elements that spans $ V $. Since $ p \\geq 1 $, $ V \\neq \\{ \\vec{0} \\} $. By part b of the Spanning Set Theorem, some subset $ S' \\subseteq S $ is a basis for $ V $. Then $ S' $ has exactly $ p $ elements. A subset of $ S $ with as many elements as $ S $ must be all of $ S $, so $ S' = S $, and $ S $ is a basis for $ V $.
</p>`,

    4: `<p>
<b>The dimension of $ \\operatorname{Col} A $.</b> The pivot columns of $ A $ form a basis for $ \\operatorname{Col} A $ (theorem from Linearly Independent Sets and Bases). The number of vectors in a basis is the dimension, so $ \\dim \\operatorname{Col} A $ equals the number of pivot columns of $ A $.
</p>

<p>
<b>The dimension of $ \\operatorname{Nul} A $.</b> Let the free variables of $ A\\vec{x} = \\vec{0} $ be $ x_{j_1}, \\dots, x_{j_k} $. If $ k = 0 $, the equation has only the trivial solution, so $ \\operatorname{Nul} A = \\{ \\vec{0} \\} $ and $ \\dim \\operatorname{Nul} A = 0 = k $. Now suppose $ k \\geq 1 $.
</p>

<p>
Row reduce $ A $ to reduced echelon form. Each basic variable is then expressed as a linear combination of the free variables, and the free variables can take any values. For each $ i = 1, \\dots, k $, let $ \\vec{u}_i $ be the solution obtained by setting $ x_{j_i} = 1 $ and every other free variable equal to $ 0 $. Because the basic variables depend linearly on the free variables, every solution can be written as
$$
\\vec{x} = x_{j_1} \\vec{u}_1 + x_{j_2} \\vec{u}_2 + \\cdots + x_{j_k} \\vec{u}_k.
$$
So $ \\operatorname{Nul} A = \\operatorname{Span} \\{ \\vec{u}_1, \\dots, \\vec{u}_k \\} $.
</p>

<p>
These vectors are linearly independent. Look at entry $ j_i $ of each vector: $ \\vec{u}_i $ has a $ 1 $ there, and every other $ \\vec{u}_l $ has a $ 0 $ there, since in $ \\vec{u}_l $ the free variable $ x_{j_i} $ was set to $ 0 $. If $ c_1 \\vec{u}_1 + \\cdots + c_k \\vec{u}_k = \\vec{0} $, then entry $ j_i $ of the left side is $ c_i $, so $ c_i = 0 $ for every $ i $.
</p>

<p>
Thus $ \\{ \\vec{u}_1, \\dots, \\vec{u}_k \\} $ is a basis for $ \\operatorname{Nul} A $ with $ k $ vectors, and $ \\dim \\operatorname{Nul} A = k $, the number of free variables.
</p>`,
  },

  rank: {
    0: `<p>
<b>Row equivalent matrices have the same row space.</b> First suppose $ B $ is obtained from $ A $ by a single row operation. In each case, every row of $ B $ is a linear combination of the rows of $ A $:
</p>

<ol>
<li>An interchange only reorders the rows.</li>
<li>A scaling replaces a row $ \\vec{r}_i $ by $ k\\vec{r}_i $.</li>
<li>A replacement replaces a row $ \\vec{r}_i $ by $ \\vec{r}_i + c\\vec{r}_j $.</li>
</ol>

<p>
So every row of $ B $ lies in $ \\operatorname{Row} A $. Since $ \\operatorname{Row} A $ is a subspace, it contains every linear combination of the rows of $ B $, so $ \\operatorname{Row} B \\subseteq \\operatorname{Row} A $. Each row operation can be undone by a row operation of the same type, so $ A $ is obtained from $ B $ by a single row operation and the same argument gives $ \\operatorname{Row} A \\subseteq \\operatorname{Row} B $. Hence $ \\operatorname{Row} A = \\operatorname{Row} B $. If $ A $ and $ B $ are row equivalent through a sequence of row operations, the row space stays the same at each step, so again $ \\operatorname{Row} A = \\operatorname{Row} B $.
</p>

<p>
<b>The nonzero rows of an echelon form are a basis.</b> Now let $ B $ be in echelon form, and let $ \\vec{r}_1, \\dots, \\vec{r}_k $ be its nonzero rows from top to bottom. Zero rows add nothing to a linear combination, so these rows span $ \\operatorname{Row} B $.
</p>

<p>
To show they are linearly independent, suppose $ c_1 \\vec{r}_1 + \\cdots + c_k \\vec{r}_k = \\vec{0} $ with not all $ c_i $ zero, and let $ i $ be the smallest index with $ c_i \\neq 0 $. Let column $ j $ hold the leading entry of $ \\vec{r}_i $. Rows $ \\vec{r}_{i+1}, \\dots, \\vec{r}_k $ have their leading entries further to the right, so they have $ 0 $ in column $ j $. The rows before $ \\vec{r}_i $ have weight $ 0 $. So entry $ j $ of the combination is $ c_i $ times the leading entry of $ \\vec{r}_i $, which is nonzero. This contradicts the combination being $ \\vec{0} $. So all $ c_i = 0 $, and the nonzero rows are linearly independent.
</p>

<p>
Therefore the nonzero rows of $ B $ form a basis for $ \\operatorname{Row} B $. If $ B $ is an echelon form of $ A $, then $ \\operatorname{Row} A = \\operatorname{Row} B $ by the first part, so these rows are also a basis for $ \\operatorname{Row} A $.
</p>`,

    1: `<p>
Row reduce $ A $ to an echelon form $ B $, and let $ r $ be the number of pivot positions of $ A $.
</p>

<ol>
<li><b>Column space.</b> The pivot columns of $ A $ form a basis for $ \\operatorname{Col} A $ (theorem from Linearly Independent Sets and Bases). There is one pivot column for each pivot position, so $ \\dim \\operatorname{Col} A = r $.</li>
<li><b>Row space.</b> By the previous theorem, the nonzero rows of $ B $ form a basis for $ \\operatorname{Row} A $. Each nonzero row of an echelon form has exactly one leading entry, and the leading entries are exactly the pivot positions. So $ B $ has $ r $ nonzero rows, and $ \\dim \\operatorname{Row} A = r $.</li>
</ol>

<p>
So the column space and row space have the same dimension $ r $, which is the number of pivot positions. This common value is $ \\operatorname{rank} A $.
</p>

<p>
<b>The rank equation.</b> Each of the $ n $ columns of $ A $ is either a pivot column or a nonpivot column. In the equation $ A\\vec{x} = \\vec{0} $, the nonpivot columns correspond exactly to the free variables, so there are $ n - r $ free variables. The dimension of $ \\operatorname{Nul} A $ is the number of free variables (theorem from The Dimension of a Vector Space), so $ \\dim \\operatorname{Nul} A = n - r $. Therefore
$$
\\operatorname{rank} A + \\dim \\operatorname{Nul} A = r + (n - r) = n.
$$
</p>`,

    2: `<p>
We use the Invertible Matrix Theorem (Characterizations of Invertible Matrices), in particular these statements, each equivalent to "$ A $ is invertible":
</p>

<ol>
<li>(d) The equation $ A\\vec{x} = \\vec{0} $ has only the trivial solution.</li>
<li>(e) The columns of $ A $ form a linearly independent set.</li>
<li>(h) The columns of $ A $ span $ \\mathbb{R}^n $.</li>
</ol>

<p>
We show each new statement is equivalent to invertibility, or to a statement already shown to be equivalent to it.
</p>

<ol>
<li><b>(m) is equivalent to invertibility.</b> The columns form a basis of $ \\mathbb{R}^n $ exactly when they are linearly independent and span $ \\mathbb{R}^n $, that is, when (e) and (h) both hold. If $ A $ is invertible, (e) and (h) hold, so (m) holds. If (m) holds, then (e) holds, so $ A $ is invertible.</li>
<li><b>(n) is equivalent to invertibility.</b> $ \\operatorname{Col} A $ is the span of the columns of $ A $. So $ \\operatorname{Col} A = \\mathbb{R}^n $ says exactly that the columns span $ \\mathbb{R}^n $, which is (h).</li>
<li><b>(n) is equivalent to (o).</b> If $ \\operatorname{Col} A = \\mathbb{R}^n $, then $ \\dim \\operatorname{Col} A = \\dim \\mathbb{R}^n = n $. Conversely, suppose $ \\dim \\operatorname{Col} A = n $. A basis of $ \\operatorname{Col} A $ is a linearly independent set of $ n $ vectors in $ \\mathbb{R}^n $, which is $ n $-dimensional. By the Basis Theorem it is a basis for $ \\mathbb{R}^n $, so it spans $ \\mathbb{R}^n $. Since these vectors lie in the subspace $ \\operatorname{Col} A $, every combination of them does too, so $ \\mathbb{R}^n \\subseteq \\operatorname{Col} A \\subseteq \\mathbb{R}^n $, and $ \\operatorname{Col} A = \\mathbb{R}^n $.</li>
<li><b>(o) is equivalent to (p).</b> By the Rank Theorem, $ \\operatorname{rank} A = \\dim \\operatorname{Col} A $, so these two statements say the same thing.</li>
<li><b>(p) is equivalent to (r).</b> The Rank Theorem gives $ \\operatorname{rank} A + \\dim \\operatorname{Nul} A = n $. So $ \\operatorname{rank} A = n $ if and only if $ \\dim \\operatorname{Nul} A = 0 $.</li>
<li><b>(r) is equivalent to (q).</b> If $ \\operatorname{Nul} A = \\{ \\vec{0} \\} $, its dimension is $ 0 $. Conversely, if $ \\dim \\operatorname{Nul} A = 0 $, a basis of $ \\operatorname{Nul} A $ has no vectors, so $ \\operatorname{Nul} A $ contains no nonzero vector (a nonzero vector would form a linearly independent set of one vector, forcing the dimension to be at least $ 1 $ by the theorem on expanding independent sets to a basis). So $ \\operatorname{Nul} A = \\{ \\vec{0} \\} $.</li>
<li><b>(q) is equivalent to invertibility.</b> $ \\operatorname{Nul} A $ is the solution set of $ A\\vec{x} = \\vec{0} $. So $ \\operatorname{Nul} A = \\{ \\vec{0} \\} $ says exactly that this equation has only the trivial solution, which is (d).</li>
</ol>

<p>
Statements (m), (n), and (q) are each equivalent to $ A $ being invertible. Statement (o) is equivalent to (n), and (p) and (r) are linked to (o) and (q) by the chain of equivalences above. Therefore all of (m) through (r) are equivalent to the statement that $ A $ is an invertible matrix.
</p>`,
  },
};
