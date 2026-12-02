import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Linear Algebra Units 5–6: linear transformations and eigenvalues. */
export const laC: NoteSpec[] = [
  /* ---------------- Unit 5: Linear Transformations ---------------- */
  {
    id: 'la-u5-5-1',
    title: 'Linear Maps',
    core: r`A map $T:V\to W$ between vector spaces is **linear** if for all vectors $\mathbf u,\mathbf v$ and scalars $c$:
$$T(\mathbf u+\mathbf v)=T(\mathbf u)+T(\mathbf v),\qquad T(c\mathbf u)=c\,T(\mathbf u).$$
Equivalently, $T$ preserves linear combinations: $T(c_1\mathbf v_1+\dots+c_p\mathbf v_p)=c_1T(\mathbf v_1)+\dots+c_pT(\mathbf v_p)$. This is the **superposition principle** of physics and engineering.

Consequences: $T(\mathbf 0)=\mathbf 0$ always (a quick test: if $T(\mathbf 0)\ne\mathbf 0$, $T$ is not linear), and $T$ is completely determined by what it does to a basis.

Examples: every matrix map $\mathbf x\mapsto A\mathbf x$; rotations and reflections through the origin; projections onto a line through the origin; **differentiation** $D(p)=p'$ on polynomials; **integration** $f\mapsto\int_0^1f$; the transpose $A\mapsto A^{\mathsf T}$.

Non-examples: translations $\mathbf x\mapsto\mathbf x+\mathbf b$ ($\mathbf b\ne\mathbf 0$); $x\mapsto x^2$; $\mathbf x\mapsto\|\mathbf x\|$. A map like $f(x)=3x+2$ is called “linear” in school algebra but is **affine** in linear algebra.`,
    terms: [
      ['Linear map (transformation)', 'A map preserving addition and scalar multiplication.'],
      ['Superposition', 'The response to a sum of inputs is the sum of the responses.'],
      ['Affine map', r`A linear map followed by a translation: $\mathbf x\mapsto A\mathbf x+\mathbf b$.`],
    ],
    math: [[r`D(3+2t-t^2)=2-2t,\qquad D(p+q)=D(p)+D(q),\ D(cp)=c\,D(p)`, 'Differentiation is linear.']],
    example: {
      title: 'Using a basis to determine T',
      q: r`$T:\mathbb R^2\to\mathbb R^3$ is linear with $T(\mathbf e_1)=(1,0,2)$, $T(\mathbf e_2)=(-1,3,1)$. Find $T(4,-2)$.`,
      a: r`$T(4,-2)=4T(\mathbf e_1)-2T(\mathbf e_2)=(4,0,8)-(-2,6,2)=(6,-6,6)$.`,
    },
    pitfall: [r`$f(x)=2x+1$ is a linear map.`, r`$f(0)=1\ne0$. It is affine; linear maps must send 0 to 0.`],
    extension: ['Linearity in physics', r`Maxwell’s equations, the Schrödinger equation and small-vibration mechanics are linear, so solutions superpose. That is why Fourier analysis works: decompose an input into sine waves, find each response, add. Non-linear systems (turbulence, lasers at high power) break superposition.`],
    checks: [
      { p: r`Is $T(x,y)=(x+y,\ 2x)$ linear?`, hint: 'Each output is a combination of inputs with no constant.', choices: ['Yes', 'No'], correct: 0, why: r`It is $A\mathbf x$ with $A=\begin{bmatrix}1&1\\2&0\end{bmatrix}$.` },
      { p: r`Is $T(x,y)=(x,\ y+1)$ linear?`, hint: r`Compute $T(\mathbf 0)$.`, choices: ['No', 'Yes'], correct: 0, why: r`$T(0,0)=(0,1)\ne\mathbf 0$.` },
    ],
    qs: [
      mc('concept', 'Which map is linear?', [
        [r`$T(x,y)=(3x-y,\ 0)$`, 'Correct.'],
        [r`$T(x,y)=(xy,\ x)$`, 'Product of inputs.'],
        [r`$T(x,y)=(x+1,\ y)$`, 'Translation.'],
        [r`$T(x,y)=(|x|,\ y)$`, '|·| is not linear: |−1| ≠ −|1|.'],
      ], 'Linear = combinations of inputs, no constants or non-linear functions.', 'Recognising linear maps', 1),
      mc('concept', 'Which is a linear map on the space of differentiable functions?', [
        [r`$f\mapsto f'+3f$`, 'Correct: sums of linear maps are linear.'],
        [r`$f\mapsto f^2$`, 'Squares are not linear.'],
        [r`$f\mapsto f+1$`, 'Constant shift.'],
        [r`$f\mapsto f'f$`, 'Product.'],
      ], 'Differential operators with constant coefficients are linear.', 'Operators'),
      nq('application', r`$T$ linear, $T(1,0)=(2,5)$, $T(0,1)=(-1,4)$. Find the second entry of $T(3,2)$.`, 23, 0, r`$3(2,5)+2(-1,4)=(4,23)$.`, 'Determined by a basis'),
      nq('application', r`$T$ linear with $T(\mathbf u)=(1,2)$ and $T(\mathbf v)=(3,-1)$. What is the first entry of $T(2\mathbf u-\mathbf v)$?`, -1, 0, r`$2(1,2)-(3,-1)=(-1,5)$.`, 'Linearity'),
      mc('transfer', 'A linear amplifier outputs 2 V for input signal A and 5 V for signal B. A test feeds it A + B and measures 9 V. What do you conclude?', [
        ['The amplifier is not behaving linearly (expected 7 V), perhaps it is saturating or has an offset', 'Correct.'],
        ['It is linear, with a gain of 9', 'Gain is a factor, and superposition predicts 7 V.'],
        ['Signals A and B are dependent', 'Irrelevant to superposition.'],
        ['The measurement proves linearity', 'It refutes it.'],
      ], 'Superposition test.', 'Testing linearity'),
      mc('interpretation', 'A spreadsheet converts temperatures by F = 1.8C + 32. Is this a linear map in the linear-algebra sense, and why does it matter?', [
        ['No, it is affine: F(0) = 32 ≠ 0, so averages convert correctly but sums of temperatures do not', 'Correct: 1.8(C₁ + C₂) + 32 ≠ F(C₁) + F(C₂).'],
        ['Yes, its graph is a line', 'Graphs that are lines through other points are affine.'],
        ['Yes, because 1.8 is constant', 'The +32 breaks linearity.'],
        ['It makes no difference', 'Adding converted values gives wrong totals.'],
      ], 'Linear vs affine.', 'Affine maps'),
    ],
  },
  {
    id: 'la-u5-5-2',
    title: 'The Matrix of a Linear Map',
    core: r`Every linear map $T:\mathbb R^n\to\mathbb R^m$ is a matrix map. Its **standard matrix** is
$$A=\big[\,T(\mathbf e_1)\ \ T(\mathbf e_2)\ \cdots\ T(\mathbf e_n)\,\big],$$
because $T(\mathbf x)=T(x_1\mathbf e_1+\dots+x_n\mathbf e_n)=x_1T(\mathbf e_1)+\dots+x_nT(\mathbf e_n)=A\mathbf x$.

So to find a matrix, **ask where the basis vectors go**. Standard examples in $\mathbb R^2$:
- Rotation by $\theta$: $\begin{bmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{bmatrix}$.
- Reflection in the $x$-axis: $\begin{bmatrix}1&0\\0&-1\end{bmatrix}$; in the line $y=x$: $\begin{bmatrix}0&1\\1&0\end{bmatrix}$.
- Horizontal shear: $\begin{bmatrix}1&k\\0&1\end{bmatrix}$. Projection onto the $x$-axis: $\begin{bmatrix}1&0\\0&0\end{bmatrix}$.

For abstract spaces, choose bases $\mathcal B$ of $V$ and $\mathcal C$ of $W$. The **matrix** of $T$ relative to $\mathcal B,\mathcal C$ has columns $[T(\mathbf b_j)]_{\mathcal C}$, and $[T(\mathbf x)]_{\mathcal C}=M[\mathbf x]_{\mathcal B}$. Differentiation on $\mathbb P_2$ with basis $1,t,t^2$ has matrix $\begin{bmatrix}0&1&0\\0&0&2\\0&0&0\end{bmatrix}$.`,
    terms: [
      ['Standard matrix', r`The matrix whose columns are $T(\mathbf e_1),\dots,T(\mathbf e_n)$.`],
      ['Rotation matrix', 'The matrix of a rotation about the origin.'],
      ['Shear', 'A map sliding points parallel to an axis by an amount proportional to the other coordinate.'],
    ],
    math: [[r`R_{90^\circ}=\begin{bmatrix}0&-1\\1&0\end{bmatrix}:\ \mathbf e_1\mapsto\mathbf e_2,\ \mathbf e_2\mapsto-\mathbf e_1`, 'Read the columns as images of the basis vectors.']],
    example: {
      title: 'Compose two geometric maps',
      q: r`Find the standard matrix of: reflect in the $x$-axis, then rotate by $90^\circ$.`,
      a: r`$\mathbf e_1\mapsto\mathbf e_1\mapsto\mathbf e_2=(0,1)$. $\mathbf e_2\mapsto-\mathbf e_2\mapsto\mathbf e_1=(1,0)$. Matrix $\begin{bmatrix}0&1\\1&0\end{bmatrix}$, reflection in $y=x$. (Equivalently $R_{90}F=\begin{bmatrix}0&-1\\1&0\end{bmatrix}\begin{bmatrix}1&0\\0&-1\end{bmatrix}$.)`,
    },
    pitfall: ['The images of the basis vectors go in the rows.', r`They go in the **columns**: $A\mathbf e_j$ is column $j$.`],
    extension: ['Homogeneous coordinates', r`Translations are not linear on $\mathbb R^2$, but on $\mathbb R^3$ the map $(x,y,1)\mapsto(x+a,y+b,1)$ is $\begin{bmatrix}1&0&a\\0&1&b\\0&0&1\end{bmatrix}$. Graphics pipelines use $4\times4$ matrices this way so that every transformation, translation included, is a matrix product.`],
    checks: [
      { p: r`The standard matrix of $T(x,y)=(x-2y,\ 3x)$ has top-right entry…`, hint: r`Column 2 is $T(\mathbf e_2)=T(0,1)$.`, num: -2, tol: 0, why: r`$T(0,1)=(-2,0)$.` },
      { p: r`What is the $(2,1)$ entry of the rotation matrix for $\theta=30^\circ$?`, hint: r`$\sin\theta$.`, num: 0.5, tol: 0.001, why: r`$\sin30^\circ=0.5$.` },
    ],
    qs: [
      mc('concept', 'The standard matrix of reflection in the y-axis is…', [
        [r`$\begin{bmatrix}-1&0\\0&1\end{bmatrix}$`, 'Correct: e₁ ↦ −e₁, e₂ ↦ e₂.'],
        [r`$\begin{bmatrix}1&0\\0&-1\end{bmatrix}$`, 'That reflects in the x-axis.'],
        [r`$\begin{bmatrix}0&1\\1&0\end{bmatrix}$`, 'That reflects in y = x.'],
        [r`$\begin{bmatrix}-1&0\\0&-1\end{bmatrix}$`, 'That is rotation by 180°.'],
      ], 'Columns = images of basis vectors.', 'Geometric matrices', 1),
      nq('application', r`$T:\mathbb R^3\to\mathbb R^2$, $T(x,y,z)=(x+2z,\ y-z)$. What is the $(1,3)$ entry of its standard matrix?`, 2, 0, r`Column 3 is $T(0,0,1)=(2,-1)$.`, 'Standard matrix'),
      nq('application', r`Rotate $(2,0)$ by $90^\circ$ counter-clockwise. What is the second coordinate?`, 2, 0, r`$(0,2)$.`, 'Rotation'),
      mc('application', 'The matrix of differentiation D on ℙ₂ (basis 1, t, t²) applied to coordinates (5, 3, 4), that is p = 5 + 3t + 4t², gives…', [
        [r`$(3,8,0)$, i.e. $p'=3+8t$`, 'Correct.'],
        [r`$(5,3,4)$`, 'D changes p.'],
        [r`$(0,3,8)$`, 'Coordinates shift down, not up.'],
        [r`$(3,4,0)$`, 'Forgot the factor 2 from t².'],
      ], 'Matrix of D: columns [D1] = 0, [Dt] = (1,0,0), [Dt²] = (0,2,0).', 'Matrices of abstract maps'),
      mc('transfer', 'A game rotates a sprite by 30° and then scales it by 2. A programmer stores a single matrix for this. Which is it?', [
        [r`$2\begin{bmatrix}\cos30^\circ&-\sin30^\circ\\\sin30^\circ&\cos30^\circ\end{bmatrix}$`, 'Correct: scaling by 2 commutes with rotation.'],
        [r`$\begin{bmatrix}\cos60^\circ&-\sin60^\circ\\\sin60^\circ&\cos60^\circ\end{bmatrix}$`, 'Scaling is not doubling the angle.'],
        [r`$\begin{bmatrix}2&0\\0&2\end{bmatrix}+\begin{bmatrix}\cos30^\circ&-\sin30^\circ\\\sin30^\circ&\cos30^\circ\end{bmatrix}$`, 'Composition is a product, not a sum.'],
        ['No single matrix can do both', 'Compositions of linear maps are linear.'],
      ], 'Compose by multiplying.', 'Composite transforms'),
      mc('interpretation', 'A student’s standard matrix for a map ℝ² → ℝ² sends e₁ to (0, 0). What does that tell you about the map?', [
        ['It collapses the x-direction to the origin, so it is not invertible', 'Correct: a zero column means a non-trivial kernel.'],
        ['It must be the zero map', 'Only if e₂ also goes to 0.'],
        ['It is a rotation', 'Rotations never send non-zero vectors to 0.'],
        ['There is an error, since T(e₁) cannot be 0', 'It can, e.g. projection onto the y-axis.'],
      ], 'A zero column ⇒ singular.', 'Reading a matrix'),
    ],
  },
  {
    id: 'la-u5-5-3',
    title: 'Kernel and Image',
    core: r`For a linear map $T:V\to W$:
- The **kernel** $\ker T=\{\mathbf v\in V: T(\mathbf v)=\mathbf 0\}$ is a subspace of $V$: the inputs $T$ destroys.
- The **image** (range) $\operatorname{im}T=\{T(\mathbf v):\mathbf v\in V\}$ is a subspace of $W$: the outputs $T$ can reach.

For $T(\mathbf x)=A\mathbf x$ these are exactly $\operatorname{Nul}A$ and $\operatorname{Col}A$.

Two crucial facts:
- $T$ is **one-to-one** (injective) iff $\ker T=\{\mathbf 0\}$. Proof idea: $T(\mathbf u)=T(\mathbf v)\iff T(\mathbf u-\mathbf v)=\mathbf 0$.
- $T$ is **onto** (surjective) iff $\operatorname{im}T=W$.

For a matrix map $\mathbb R^n\to\mathbb R^m$: one-to-one ⇔ a pivot in every column ⇔ columns independent; onto ⇔ a pivot in every row ⇔ columns span $\mathbb R^m$.

Examples: projection onto the $x$-axis in $\mathbb R^2$ has kernel the $y$-axis and image the $x$-axis. Differentiation on $\mathbb P_n$ has kernel the constants and image $\mathbb P_{n-1}$.`,
    terms: [
      ['Kernel', r`$\ker T$: everything mapped to $\mathbf 0$.`],
      ['Image (range)', 'The set of all outputs.'],
      ['One-to-one (injective)', 'Distinct inputs give distinct outputs.'],
      ['Onto (surjective)', 'Every element of the codomain is an output.'],
    ],
    math: [[r`T\ \text{one-to-one}\iff\ker T=\{\mathbf 0\}`, 'A single zero test replaces checking all pairs.']],
    example: {
      title: 'Kernel and image of a projection',
      q: r`$T(x,y,z)=(x,y,0)$. Find $\ker T$ and $\operatorname{im}T$. Is $T$ one-to-one or onto $\mathbb R^3$?`,
      a: r`$\ker T$: $(x,y)=(0,0)$, so the $z$-axis. $\operatorname{im}T$: the $xy$-plane. Neither one-to-one (non-zero kernel) nor onto (misses $(0,0,1)$).`,
    },
    pitfall: ['A map with a large kernel can still be one-to-one.', 'Any non-zero kernel vector k gives T(k) = T(0), two inputs with one output. One-to-one needs the kernel to be {0}.'],
    extension: ['First isomorphism theorem', r`$V/\ker T\cong\operatorname{im}T$: collapsing the kernel to a point leaves exactly a copy of the image. In finite dimensions this is the rank–nullity theorem; in algebra it is a theme across groups and rings.`],
    checks: [
      { p: r`What is the kernel of differentiation on $\mathbb P_3$? Give its dimension.`, hint: r`Which polynomials have $p'=0$?`, num: 1, tol: 0, why: 'The constants, a 1-dimensional subspace.' },
      { p: r`Can a linear map $\mathbb R^5\to\mathbb R^3$ be one-to-one?`, hint: 'Pivots per column.', choices: ['No', 'Yes'], correct: 0, why: 'A 3 × 5 matrix has at most 3 pivots, so free variables exist and the kernel is non-zero.' },
    ],
    qs: [
      mc('concept', r`$T$ is one-to-one exactly when…`, [
        [r`$\ker T=\{\mathbf 0\}$`, 'Correct.'],
        [r`$\operatorname{im}T=W$`, 'That is onto.'],
        ['T is a square matrix map', 'Not needed.'],
        [r`$T(\mathbf 0)=\mathbf 0$`, 'True for every linear map.'],
      ], 'Trivial kernel ⇔ injective.', 'Injectivity', 1),
      mc('concept', 'Can a linear map ℝ³ → ℝ⁵ be onto?', [
        ['No: its image has dimension at most 3', 'Correct.'],
        ['Yes, if the matrix has rank 5', 'A 5 × 3 matrix has rank ≤ 3.'],
        ['Yes, always', 'No.'],
        ['Only if it is one-to-one', 'Even then, the image is 3-dimensional.'],
      ], 'dim im T ≤ dim V.', 'Surjectivity'),
      mc('application', r`$T(x,y)=(x-y,\ 2x-2y)$. Its kernel is…`, [
        [r`the line $y=x$`, 'Correct: x − y = 0.'],
        [r`$\{\mathbf 0\}$`, '(1,1) is a non-zero kernel vector.'],
        [r`the line $y=2x$`, 'That is the image.'],
        [r`$\mathbb R^2$`, '(1,0) is not killed.'],
      ], 'Solve T(x) = 0.', 'Computing a kernel'),
      mc('application', r`The image of $T(x,y)=(x-y,\ 2x-2y)$ is…`, [
        [r`the line through the origin in direction $(1,2)$`, 'Correct: every output is (x−y)(1,2).'],
        [r`$\mathbb R^2$`, 'The columns are parallel.'],
        [r`the line $y=x$`, 'That is the kernel.'],
        [r`$\{\mathbf 0\}$`, 'T(1,0) = (1,2).'],
      ], 'Image = span of the columns.', 'Computing an image'),
      mc('transfer', 'A camera projects the 3D world onto a 2D sensor (roughly a linear map ℝ³ → ℝ²). Why can’t a single photo determine depth?', [
        ['The map has a non-zero kernel: moving along the viewing direction does not change the image', 'Correct: points differing by a kernel vector look the same.'],
        ['The map is not linear', 'Even linear projection loses depth.'],
        ['Sensors have too few pixels', 'More pixels do not recover a lost dimension.'],
        ['The image is not a subspace', 'It is.'],
      ], 'Kernel = information lost.', 'Loss of information'),
      mc('interpretation', 'A linear encoder maps 8-bit messages (as vectors in a space of dimension 8) to codewords in dimension 12. Engineers check that its kernel is {0}. Why do they care?', [
        ['Then distinct messages give distinct codewords, so decoding is possible in principle', 'Correct: injective encoders lose nothing.'],
        ['It makes the encoder onto', 'An 8 → 12 map cannot be onto.'],
        ['It halves the error rate', 'Kernel triviality is about uniqueness, not error rate.'],
        ['It is required for the map to be linear', 'Linearity is a separate property.'],
      ], 'Injective = lossless.', 'Interpreting the kernel'),
    ],
  },
  {
    id: 'la-u5-5-4',
    title: 'The Rank–Nullity Theorem',
    core: r`For a linear map $T:V\to W$ with $V$ finite-dimensional,
$$\dim\ker T+\dim\operatorname{im}T=\dim V.$$
The **nullity** (dimension of the kernel) and the **rank** (dimension of the image) always add up to the dimension of the **domain**. Dimension is conserved: whatever the map loses in the kernel is missing from the image.

For a matrix, this is the rank theorem $\operatorname{rank}A+\dim\operatorname{Nul}A=n$ (number of columns).

Consequences:
- A map from a bigger space to a smaller one ($\dim V>\dim W$) **cannot be one-to-one**.
- A map from a smaller space to a bigger one **cannot be onto**.
- If $\dim V=\dim W$, then **one-to-one ⇔ onto ⇔ invertible**. For square matrices this is the heart of the Invertible Matrix Theorem: checking one of the two halves is enough.`,
    terms: [
      ['Nullity', r`$\dim\ker T$.`],
      ['Rank of a map', r`$\dim\operatorname{im}T$.`],
      ['Isomorphism', 'A one-to-one and onto linear map.'],
    ],
    math: [[r`\underbrace{\dim\ker T}_{\text{lost}}+\underbrace{\dim\operatorname{im}T}_{\text{kept}}=\dim V`, 'Dimension of the domain is split between kernel and image.']],
    example: {
      title: 'Differentiation',
      q: r`Check rank–nullity for $D:\mathbb P_4\to\mathbb P_4$, $D(p)=p'$.`,
      a: r`$\dim\mathbb P_4=5$. $\ker D$ = constants (dimension 1). $\operatorname{im}D=\mathbb P_3$ (dimension 4). $1+4=5$ ✓. Since $\ker D\ne\{0\}$, $D$ is not onto $\mathbb P_4$: no polynomial of degree ≤ 4 has derivative $t^4$.`,
    },
    pitfall: ['Rank + nullity equals the dimension of the codomain.', 'It equals the dimension of the domain (the number of columns), not of the codomain.'],
    extension: ['The Fredholm alternative', r`For square $A$, either $A\mathbf x=\mathbf b$ has a unique solution for every $\mathbf b$, or $A\mathbf x=\mathbf 0$ has non-trivial solutions; never both, never neither. Versions of this “alternative” govern integral equations and boundary-value problems.`],
    checks: [
      { p: r`$T:\mathbb R^7\to\mathbb R^4$ is onto. What is $\dim\ker T$?`, hint: 'Rank is 4.', num: 3, tol: 0, why: r`$7-4=3$.` },
      { p: r`$T:\mathbb R^6\to\mathbb R^6$ has $\ker T=\{\mathbf 0\}$. Is $T$ onto?`, hint: 'Same dimension.', choices: ['Yes', 'No', 'Cannot tell'], correct: 0, why: 'Rank = 6 − 0 = 6 = dim of codomain.' },
    ],
    qs: [
      nq('concept', r`$T:\mathbb R^9\to\mathbb R^5$ has rank 5. What is its nullity?`, 4, 0, r`$9-5=4$.`, 'Rank–nullity', ),
      nq('application', r`A $6\times8$ matrix has a 3-dimensional null space. What is its rank?`, 5, 0, r`$8-3=5$.`, 'Rank–nullity for matrices'),
      mc('concept', r`Can a linear map $\mathbb R^4\to\mathbb R^4$ be one-to-one but not onto?`, [
        ['No: in equal dimensions one-to-one ⇔ onto', 'Correct.'],
        ['Yes, rotations do this', 'Rotations are both.'],
        ['Yes, if the matrix has a zero entry', 'Entries do not decide it.'],
        ['Only in infinite dimensions', r`True, in infinite dimensions it can happen (e.g. the shift map), but the question is about ℝ⁴.`],
      ], 'Rank–nullity in equal dimensions.', 'Equal dimensions'),
      mc('application', r`$T:\mathbb P_3\to\mathbb R^2$, $T(p)=(p(0),p(1))$. It is onto. What is $\dim\ker T$?`, [
        ['2', 'Correct: 4 − 2 = 2; the kernel is spanned by t(t−1) and t²(t−1).'],
        ['1', 'dim ℙ₃ = 4.'],
        ['3', 'The image has dimension 2.'],
        ['0', 'Many cubics vanish at 0 and 1.'],
      ], 'dim domain − rank.', 'Rank–nullity on polynomials'),
      mc('transfer', 'A sensor network has 10 sensors measuring linear combinations of 15 unknown pollutant sources. Even with perfect readings, how many independent “invisible” source patterns at least must exist?', [
        ['At least 5: the kernel of a map ℝ¹⁵ → ℝ¹⁰ has dimension at least 15 − 10', 'Correct.'],
        ['None, if the sensors are accurate', 'Accuracy cannot beat dimension.'],
        ['Exactly 10', 'Nullity = 15 − rank ≥ 5.'],
        ['15', 'Only if every sensor reads zero.'],
      ], 'Underdetermined systems have non-trivial kernels.', 'Underdetermined problems'),
      mc('interpretation', 'Compressed sensing recovers a signal of length 1000 from only 200 linear measurements. Rank–nullity says the measurement map has a kernel of dimension at least 800. How can recovery possibly work?', [
        ['Extra assumptions (the signal is sparse) single out one solution among the infinitely many consistent ones', 'Correct: linear algebra alone cannot, extra structure can.'],
        ['Rank–nullity does not apply to signals', 'It applies to any linear map.'],
        ['The kernel is actually 0', 'Impossible for a map ℝ¹⁰⁰⁰ → ℝ²⁰⁰.'],
        ['It cannot work', 'It does, under sparsity assumptions.'],
      ], 'Prior knowledge picks a solution from an affine set.', 'Beyond rank–nullity', 3),
    ],
  },
  {
    id: 'la-u5-5-5',
    title: 'Composition and Similarity',
    core: r`Doing $S$ after $T$ is the **composition** $S\circ T$, and its matrix is the **product**: if $T(\mathbf x)=B\mathbf x$ and $S(\mathbf y)=A\mathbf y$, then $(S\circ T)(\mathbf x)=AB\mathbf x$. Read products **right to left**: $AB$ means “first $B$, then $A$”. This is why matrix multiplication is defined the way it is, and why $AB\ne BA$ in general (rotate then reflect ≠ reflect then rotate).

A linear map $T:V\to V$ has a different matrix in each basis. If $A$ is its matrix in the standard basis and $P$ has the vectors of basis $\mathcal B$ as columns, then its matrix in $\mathcal B$ is
$$B=P^{-1}AP.$$
Matrices related this way are **similar**. Similar matrices describe the **same map** in different coordinates, so they share everything intrinsic to the map: determinant, trace, rank, characteristic polynomial and eigenvalues.

Similarity is the key to Unit 6: the goal of diagonalisation is to find a basis in which the map’s matrix is as simple as possible.`,
    terms: [
      ['Composition', r`$(S\circ T)(\mathbf x)=S(T(\mathbf x))$; its matrix is the product.`],
      ['Similar matrices', r`$B=P^{-1}AP$ for some invertible $P$.`],
      ['Similarity invariant', 'A quantity equal for all similar matrices (det, trace, rank, eigenvalues).'],
    ],
    math: [[r`[T]_{\mathcal B}=P^{-1}[T]_{\text{std}}\,P,\qquad P=[\mathbf b_1\ \cdots\ \mathbf b_n]`, 'Convert to standard coordinates, apply T, convert back.']],
    example: {
      title: 'A reflection in a better basis',
      q: r`$A=\begin{bmatrix}0&1\\1&0\end{bmatrix}$ reflects in $y=x$. Find its matrix in the basis $\mathbf b_1=(1,1)$, $\mathbf b_2=(1,-1)$.`,
      a: r`$A\mathbf b_1=\mathbf b_1$ and $A\mathbf b_2=-\mathbf b_2$. So the columns of $[T]_{\mathcal B}$ are $(1,0)$ and $(0,-1)$: $\begin{bmatrix}1&0\\0&-1\end{bmatrix}$. In a basis along and across the mirror, the reflection is diagonal.`,
    },
    pitfall: [r`$AB$ means apply $A$ first.`, r`$AB\mathbf x=A(B\mathbf x)$: $B$ acts first. Order matters because matrix multiplication is not commutative.`],
    extension: ['Canonical forms', r`Not every matrix is similar to a diagonal one, but every complex matrix is similar to a **Jordan form**: diagonal plus some 1s just above the diagonal. Classifying matrices up to similarity is a central problem of algebra.`],
    checks: [
      { p: r`$A$ is similar to $B$ and $\det A=6$. What is $\det B$?`, hint: 'Similarity invariants.', num: 6, tol: 0, why: r`$\det(P^{-1}AP)=\det P^{-1}\det A\det P=\det A$.` },
      { p: r`Rotation by $90^\circ$ then reflection in the $x$-axis. Image of $\mathbf e_1$: second coordinate?`, hint: r`$\mathbf e_1\mapsto\mathbf e_2\mapsto-\mathbf e_2$.`, num: -1, tol: 0, why: r`$(0,-1)$.` },
    ],
    qs: [
      mc('concept', r`The matrix of “first $T$ (matrix $B$), then $S$ (matrix $A$)” is…`, [
        [r`$AB$`, 'Correct: applied right to left.'],
        [r`$BA$`, 'That is first S, then T.'],
        [r`$A+B$`, 'Composition is a product.'],
        [r`$A^{-1}B$`, 'No inverse is involved.'],
      ], 'Right to left.', 'Composition', 1),
      mc('concept', 'Which quantity can differ between similar matrices?', [
        ['The individual entries', 'Correct: similar matrices usually look different.'],
        ['The determinant', 'Invariant.'],
        ['The trace', 'Invariant.'],
        ['The eigenvalues', 'Invariant.'],
      ], 'Same map, different coordinates.', 'Similarity invariants'),
      nq('application', r`$A$ and $B$ are similar; $A$ has trace 7 and rank 2. What is the trace of $B$?`, 7, 0, 'Trace is a similarity invariant.', 'Trace invariance'),
      mc('application', r`Are $\begin{bmatrix}1&0\\0&2\end{bmatrix}$ and $\begin{bmatrix}1&0\\0&3\end{bmatrix}$ similar?`, [
        ['No: their determinants (2 and 3) differ', 'Correct.'],
        ['Yes: both are diagonal', 'Diagonal is not enough.'],
        ['Yes: both have rank 2', 'Rank alone does not decide similarity.'],
        ['Cannot tell', 'One invariant differing is enough.'],
      ], 'Different invariants ⇒ not similar.', 'Testing similarity'),
      mc('transfer', 'A crystallographer describes a strain map in lab axes (matrix A) and in the crystal’s own axes (matrix B). The two matrices look completely different. Must the volume change they predict agree?', [
        ['Yes: B = P⁻¹AP, so det B = det A', 'Correct: volume change is intrinsic.'],
        ['No, they are different matrices', 'They describe the same map.'],
        ['Only if the axes are orthogonal', 'Similarity preserves det for any invertible P.'],
        ['Only if P is symmetric', 'Not needed.'],
      ], 'Physical quantities are similarity invariants.', 'Invariants in physics'),
      mc('interpretation', r`A student shows that for two specific matrices $AB=BA$ and concludes that matrix multiplication is commutative. What is wrong?`, [
        ['One example cannot prove a general law; e.g. rotation and reflection do not commute', 'Correct.'],
        ['Nothing; matrix products commute', 'They generally do not.'],
        ['AB = BA is impossible', 'It happens for some pairs (e.g. powers of one matrix).'],
        ['The student should have used determinants', 'det(AB) = det(BA) always, which still does not make AB = BA.'],
      ], 'Commuting pairs exist; commutativity in general does not.', 'Non-commutativity'),
    ],
  },

  /* ---------------- Unit 6: Eigenvalues and Eigenvectors ---------------- */
  {
    id: 'la-u6-6-1',
    title: 'Eigenvalues and Eigenvectors',
    core: r`A non-zero vector $\mathbf v$ is an **eigenvector** of the square matrix $A$ if
$$A\mathbf v=\lambda\mathbf v$$
for some scalar $\lambda$, the **eigenvalue**. Geometrically, $A$ does not turn $\mathbf v$: it only stretches it ($|\lambda|>1$), shrinks it ($|\lambda|<1$), reverses it ($\lambda<0$) or kills it ($\lambda=0$).

**Testing a vector** is easy: compute $A\mathbf v$ and see whether it is a multiple of $\mathbf v$.

**Finding the eigenvectors** for a known $\lambda$: rewrite as $(A-\lambda I)\mathbf v=\mathbf 0$. The solutions form the **eigenspace** $E_\lambda=\operatorname{Nul}(A-\lambda I)$, a subspace. $\lambda$ is an eigenvalue exactly when this null space is non-trivial.

Quick facts:
- $0$ is an eigenvalue ⇔ $A$ is singular.
- A triangular matrix has its **diagonal entries** as eigenvalues.
- Eigenvectors for **distinct** eigenvalues are linearly independent.
- A projection has eigenvalues 1 (on its image) and 0 (on its kernel); a reflection has 1 and −1.`,
    terms: [
      ['Eigenvector', r`$\mathbf v\ne\mathbf 0$ with $A\mathbf v=\lambda\mathbf v$.`],
      ['Eigenvalue', r`A scalar $\lambda$ for which $A\mathbf v=\lambda\mathbf v$ has a non-zero solution.`],
      ['Eigenspace', r`$E_\lambda=\operatorname{Nul}(A-\lambda I)$.`],
    ],
    math: [[r`A=\begin{bmatrix}4&-2\\1&1\end{bmatrix},\ \mathbf v=\begin{bmatrix}2\\1\end{bmatrix}:\ A\mathbf v=\begin{bmatrix}6\\3\end{bmatrix}=3\mathbf v`, 'v is an eigenvector with eigenvalue 3.']],
    example: {
      title: 'Find an eigenspace',
      q: r`For the same $A$, find the eigenspace for $\lambda=2$.`,
      a: r`$A-2I=\begin{bmatrix}2&-2\\1&-1\end{bmatrix}\sim\begin{bmatrix}1&-1\\0&0\end{bmatrix}$, so $x_1=x_2$: $E_2=\operatorname{Span}\{(1,1)\}$. Check: $A(1,1)=(2,2)$ ✓.`,
    },
    pitfall: ['The zero vector is an eigenvector for every λ.', r`Eigenvectors are non-zero by definition (otherwise every λ would qualify). The eigenvalue λ = 0 is allowed; the vector 0 is not.`],
    extension: ['Google’s PageRank', r`The ranking of web pages is the eigenvector with eigenvalue 1 of a huge link matrix: the steady state of a random surfer. Finding one eigenvector of a billion-by-billion matrix is done by repeated multiplication (power iteration, topic 6.5).`],
    checks: [
      { p: r`$A=\begin{bmatrix}3&1\\0&5\end{bmatrix}$. Name the larger eigenvalue.`, hint: 'Triangular.', num: 5, tol: 0, why: 'Diagonal entries of a triangular matrix.' },
      { p: r`Is $(1,1)$ an eigenvector of $\begin{bmatrix}2&1\\1&2\end{bmatrix}$? Give its eigenvalue (or 0 if not).`, hint: r`Compute $A\mathbf v$.`, num: 3, tol: 0, why: r`$A(1,1)=(3,3)=3(1,1)$.` },
    ],
    qs: [
      mc('concept', r`$A\mathbf v=-2\mathbf v$ with $\mathbf v\ne\mathbf 0$. Geometrically, $A$…`, [
        [r`reverses $\mathbf v$ and doubles its length`, 'Correct.'],
        [r`rotates $\mathbf v$ by 90°`, 'Eigenvectors stay on their line.'],
        [r`shrinks $\mathbf v$ to half`, 'That is λ = ±1/2.'],
        [r`kills $\mathbf v$`, 'That is λ = 0.'],
      ], 'λ is a stretch factor along v’s line.', 'Meaning of λ', 1),
      nq('application', r`$A=\begin{bmatrix}1&6\\5&2\end{bmatrix}$, $\mathbf v=(6,-5)$. $A\mathbf v=\lambda\mathbf v$. Find $\lambda$.`, -4, 0, r`$A\mathbf v=(6-30,\ 30-10)=(-24,20)=-4(6,-5)$.`, 'Testing an eigenvector'),
      mc('concept', r`$\lambda=0$ is an eigenvalue of $A$ exactly when…`, [
        ['A is not invertible', r`Correct: $A\mathbf v=\mathbf 0$ has a non-zero solution.`],
        ['A is the zero matrix', 'Many non-zero matrices are singular.'],
        ['A has a zero on the diagonal', 'Not in general.'],
        ['Never; 0 cannot be an eigenvalue', 'It can.'],
      ], '0 eigenvalue ⇔ singular.', 'Zero eigenvalue'),
      nq('application', r`What is $\dim E_3$ for $A=\begin{bmatrix}3&0&0\\0&3&1\\0&0&3\end{bmatrix}$?`, 2, 0, r`$A-3I=\begin{bmatrix}0&0&0\\0&0&1\\0&0&0\end{bmatrix}$ has rank 1, so nullity 2.`, 'Eigenspace dimension'),
      mc('transfer', 'A bridge vibrates. Engineers model small oscillations with a stiffness matrix K and look for vectors v with Kv = λv. What do these eigenvectors represent physically?', [
        ['Normal modes: shapes in which every point moves in step, at a frequency set by λ', 'Correct.'],
        ['The weakest bolts', 'Not directly.'],
        ['Wind directions', 'No.'],
        ['The bridge’s total mass', 'No.'],
      ], 'Eigenvectors are modes; eigenvalues set frequencies.', 'Normal modes'),
      mc('interpretation', 'A 2 × 2 matrix rotates every vector in the plane by 90°. A student says it has no eigenvectors. Is that right?', [
        ['Right over the real numbers: no real direction is left unturned; over ℂ it has eigenvalues ±i', 'Correct.'],
        ['Wrong: every matrix has real eigenvectors', 'Rotations are a counter-example.'],
        ['Wrong: (1,0) is an eigenvector', 'It is rotated to (0,1).'],
        ['Right, and it also has no complex eigenvalues', 'Over ℂ it does.'],
      ], 'Real eigenvectors can fail to exist (see 6.4).', 'Rotation matrices'),
    ],
  },
  {
    id: 'la-u6-6-2',
    title: 'The Characteristic Polynomial',
    core: r`$\lambda$ is an eigenvalue of $A$ exactly when $A-\lambda I$ is singular, that is, when
$$\det(A-\lambda I)=0.$$
This is the **characteristic equation**. The left side is a polynomial of degree $n$ in $\lambda$, the **characteristic polynomial** $p(\lambda)$. So an $n\times n$ matrix has at most $n$ eigenvalues, and exactly $n$ counted with multiplicity over $\mathbb C$.

For $2\times2$:
$$p(\lambda)=\lambda^2-(\operatorname{tr}A)\lambda+\det A.$$
In general the **sum** of the eigenvalues is the **trace** and their **product** is the **determinant**.

The **algebraic multiplicity** of $\lambda$ is its multiplicity as a root of $p$. The **geometric multiplicity** is $\dim E_\lambda$. Always $1\le$ geometric $\le$ algebraic. When they differ the matrix is called **defective**, as with $\begin{bmatrix}1&1\\0&1\end{bmatrix}$: $\lambda=1$ is a double root but $E_1$ is only a line.

Similar matrices have the same characteristic polynomial, hence the same eigenvalues.`,
    terms: [
      ['Characteristic polynomial', r`$p(\lambda)=\det(A-\lambda I)$.`],
      ['Algebraic multiplicity', r`Multiplicity of $\lambda$ as a root of $p$.`],
      ['Geometric multiplicity', r`$\dim E_\lambda$.`],
      ['Trace', 'Sum of the diagonal entries; equals the sum of the eigenvalues.'],
    ],
    math: [[r`\det\begin{bmatrix}2-\lambda&3\\3&-6-\lambda\end{bmatrix}=\lambda^2+4\lambda-21=(\lambda+7)(\lambda-3)`, 'Eigenvalues 3 and −7; check: sum −4 = trace, product −21 = det.']],
    example: {
      title: 'A 3 × 3 with a repeated root',
      q: r`Find the eigenvalues and multiplicities of $\begin{bmatrix}5&-2&6\\0&3&-8\\0&0&5\end{bmatrix}$.`,
      a: r`Triangular, so $p(\lambda)=(5-\lambda)^2(3-\lambda)$: $\lambda=5$ (algebraic multiplicity 2) and $\lambda=3$ (multiplicity 1). For $\lambda=5$: $A-5I$ has rows $(0,-2,6),(0,-2,-8),(0,0,0)$, rank 2, so $\dim E_5=1<2$: defective.`,
    },
    pitfall: ['Row reduce A first, then read the eigenvalues off the diagonal.', 'Row operations change eigenvalues. Only a triangular A itself (not its echelon form) shows them on the diagonal.'],
    extension: ['Cayley–Hamilton', r`Every matrix satisfies its own characteristic equation: $p(A)=0$. For $2\times2$, $A^2-(\operatorname{tr}A)A+(\det A)I=0$, which gives quick formulas for $A^{-1}$ and high powers.`],
    checks: [
      { p: r`For $\begin{bmatrix}4&1\\2&3\end{bmatrix}$, the characteristic polynomial is $\lambda^2-7\lambda+c$. What is $c$?`, hint: 'c = det A.', num: 10, tol: 0, why: r`$12-2=10$.` },
      { p: r`Hence the larger eigenvalue is…`, hint: r`Factor $\lambda^2-7\lambda+10$.`, num: 5, tol: 0, why: r`$(\lambda-5)(\lambda-2)$.` },
    ],
    qs: [
      nq('application', r`Eigenvalues of $\begin{bmatrix}1&2\\2&1\end{bmatrix}$: give the smaller one.`, -1, 0, r`$\lambda^2-2\lambda-3=(\lambda-3)(\lambda+1)$.`, 'Characteristic equation', ),
      nq('concept', r`A $3\times3$ matrix has eigenvalues 2, −1 and 4. What is $\det A$?`, -8, 0, r`Product: $2\cdot(-1)\cdot4=-8$.`, 'Product of eigenvalues'),
      nq('concept', r`Same matrix: what is $\operatorname{tr}A$?`, 5, 0, r`Sum: $2-1+4=5$.`, 'Sum of eigenvalues'),
      mc('application', r`For $\begin{bmatrix}2&1\\0&2\end{bmatrix}$, the eigenvalue 2 has…`, [
        ['algebraic multiplicity 2, geometric multiplicity 1', 'Correct: A − 2I has rank 1.'],
        ['algebraic 2, geometric 2', 'E₂ is only the x-axis.'],
        ['algebraic 1, geometric 1', 'p(λ) = (2 − λ)².'],
        ['algebraic 1, geometric 2', 'Geometric never exceeds algebraic.'],
      ], 'Defective matrices.', 'Multiplicities'),
      mc('transfer', 'A population model has matrix A with trace 1.5 and determinant 0.5. Without solving, what are its eigenvalues?', [
        ['1 and 0.5: they must add to 1.5 and multiply to 0.5', 'Correct.'],
        ['1.5 and 0.5', 'Product would be 0.75.'],
        ['0.75 and 0.75', 'Product would be 0.5625.'],
        ['Cannot be found without the entries', 'For 2 × 2, trace and det determine them.'],
      ], 'λ² − (tr)λ + det.', 'Trace–determinant shortcut'),
      mc('interpretation', 'Numerical software never computes eigenvalues of large matrices by finding roots of det(A − λI). Why?', [
        ['Polynomial roots are extremely sensitive to tiny coefficient errors; iterative methods (QR algorithm) on A itself are stable', 'Correct.'],
        ['Characteristic polynomials do not exist for large matrices', 'They do.'],
        ['Determinants are illegal in software', 'No.'],
        ['The eigenvalues are always integers', 'No.'],
      ], 'Theory vs computation.', 'Computing eigenvalues'),
    ],
  },
  {
    id: 'la-u6-6-3',
    title: 'Diagonalisation',
    core: r`$A$ is **diagonalisable** if $A=PDP^{-1}$ with $D$ diagonal. Then the columns of $P$ are eigenvectors of $A$ and the diagonal entries of $D$ are the matching eigenvalues, because $AP=PD$ says $A\mathbf p_j=d_j\mathbf p_j$.

**Diagonalisation theorem**: an $n\times n$ matrix is diagonalisable iff it has $n$ **linearly independent eigenvectors**, that is, iff for every eigenvalue the geometric multiplicity equals the algebraic multiplicity. A sufficient (not necessary) condition: $n$ **distinct** eigenvalues.

Steps: (1) find the eigenvalues; (2) find a basis of each eigenspace; (3) if you have $n$ vectors in total, put them in $P$ and the eigenvalues in the same order in $D$.

The payoff is **powers**: $A^k=PD^kP^{-1}$, and $D^k$ just raises each diagonal entry to the $k$-th power. In the eigenvector basis the map is a set of independent stretches along the axes.

The identity is diagonalisable with a repeated eigenvalue; $\begin{bmatrix}1&1\\0&1\end{bmatrix}$ is not.`,
    terms: [
      ['Diagonalisable', r`Similar to a diagonal matrix: $A=PDP^{-1}$.`],
      ['Eigenbasis', r`A basis of $\mathbb R^n$ consisting of eigenvectors of $A$.`],
      ['Defective matrix', 'A matrix without a full set of independent eigenvectors.'],
    ],
    math: [[r`A=\begin{bmatrix}4&-2\\1&1\end{bmatrix}=\begin{bmatrix}2&1\\1&1\end{bmatrix}\begin{bmatrix}3&0\\0&2\end{bmatrix}\begin{bmatrix}2&1\\1&1\end{bmatrix}^{-1}`, 'Eigenvectors (2,1) for 3 and (1,1) for 2.']],
    example: {
      title: 'A high power',
      q: r`Use the factorisation above to compute $A^{5}\mathbf x$ for $\mathbf x=(3,2)$.`,
      a: r`Write $\mathbf x$ in the eigenbasis: $(3,2)=1\cdot(2,1)+1\cdot(1,1)$. Then $A^5\mathbf x=3^5(2,1)+2^5(1,1)=243(2,1)+32(1,1)=(518,275)$.`,
    },
    pitfall: ['A matrix with a repeated eigenvalue cannot be diagonalised.', r`It can, if the eigenspace is big enough: $2I$ has eigenvalue 2 repeated and is already diagonal. What matters is geometric = algebraic multiplicity.`],
    extension: ['Functions of a matrix', r`Diagonalisation lets you define $f(A)=Pf(D)P^{-1}$ for any function: $e^{A}$ solves systems of differential equations $\mathbf x'=A\mathbf x$, $\sqrt A$ appears in statistics, and $A^{1/2}$ whitens data.`],
    checks: [
      { p: r`$A=PDP^{-1}$ with $D=\operatorname{diag}(2,-1)$. What is the $(1,1)$ entry of $D^4$?`, hint: 'Raise entries to the 4th power.', num: 16, tol: 0, why: r`$2^4=16$.` },
      { p: r`A $3\times3$ matrix has eigenvalues 1, 2, 3. Is it diagonalisable?`, hint: 'Distinct eigenvalues.', choices: ['Yes', 'Not necessarily', 'No'], correct: 0, why: 'Three distinct eigenvalues give three independent eigenvectors.' },
    ],
    qs: [
      mc('concept', r`In $A=PDP^{-1}$, the columns of $P$ are…`, [
        ['eigenvectors of A, in the same order as the eigenvalues on D’s diagonal', 'Correct.'],
        ['eigenvalues of A', 'Those are on D.'],
        ['rows of A', 'No.'],
        ['any basis of ℝⁿ', 'It must be an eigenbasis.'],
      ], 'AP = PD column by column.', 'Structure of PDP⁻¹', 1),
      mc('concept', 'Which matrix is NOT diagonalisable?', [
        [r`$\begin{bmatrix}3&1\\0&3\end{bmatrix}$`, 'Correct: λ = 3 twice, eigenspace only 1-dimensional.'],
        [r`$\begin{bmatrix}3&0\\0&3\end{bmatrix}$`, 'Already diagonal.'],
        [r`$\begin{bmatrix}3&1\\0&4\end{bmatrix}$`, 'Distinct eigenvalues.'],
        [r`$\begin{bmatrix}0&1\\1&0\end{bmatrix}$`, 'Eigenvalues ±1, distinct.'],
      ], 'Geometric < algebraic ⇒ defective.', 'Recognising defective matrices'),
      nq('application', r`$A=PDP^{-1}$ with $D=\operatorname{diag}(1,\tfrac12)$. As $k\to\infty$, $D^k\to\operatorname{diag}(a,0)$. What is $a$?`, 1, 0, r`$1^k=1$, $(1/2)^k\to0$.`, 'Long-run powers'),
      nq('application', r`$A$ has eigenvectors $\mathbf v_1$ ($\lambda=2$) and $\mathbf v_2$ ($\lambda=-1$). $\mathbf x=\mathbf v_1+3\mathbf v_2$. $A^3\mathbf x=a\mathbf v_1+b\mathbf v_2$. Find $b$.`, -3, 0, r`$3\cdot(-1)^3=-3$ (and $a=8$).`, 'Powers via eigenvectors'),
      mc('transfer', 'Fibonacci numbers satisfy (F_{k+1}, F_k) = A(F_k, F_{k−1}) with A = [[1,1],[1,0]]. Why does F_k grow roughly like φᵏ, with φ ≈ 1.618?', [
        ['φ is A’s largest eigenvalue, and diagonalising A shows its power dominates Aᵏ', 'Correct: the other eigenvalue has |λ| < 1.'],
        ['Because Fibonacci numbers are prime', 'They are not all prime.'],
        ['Because det A = φ', 'det A = −1.'],
        ['It is a coincidence', 'It follows from diagonalisation.'],
      ], 'Dominant eigenvalue sets growth rate.', 'Diagonalisation in recurrences'),
      mc('interpretation', 'Two engineers diagonalise the same matrix and get different P matrices. Is one of them wrong?', [
        ['Not necessarily: eigenvectors can be scaled and reordered (with D reordered to match)', 'Correct.'],
        ['Yes, P is unique', 'Never unique.'],
        ['Yes, unless the D matrices also differ in values', 'D’s values are the same up to order.'],
        ['Only if A is symmetric', 'Non-uniqueness is general.'],
      ], 'P is unique only up to scaling and ordering.', 'Non-uniqueness'),
    ],
  },
  {
    id: 'la-u6-6-4',
    title: 'Complex Eigenvalues',
    core: r`A real matrix can have **complex** eigenvalues. They come in **conjugate pairs** $a\pm bi$, with conjugate eigenvectors. Over $\mathbb R$ they signal **rotation**: no real direction is left on its own line.

The model case is
$$C=\begin{bmatrix}a&-b\\b&a\end{bmatrix}=r\begin{bmatrix}\cos\varphi&-\sin\varphi\\\sin\varphi&\cos\varphi\end{bmatrix},\qquad r=|\lambda|=\sqrt{a^2+b^2},$$
with eigenvalues $a\pm bi$. It **rotates** by the angle $\varphi=\arg\lambda$ and **scales** by $r$.

Theorem: if a real $2\times2$ matrix $A$ has eigenvalue $\lambda=a-bi$ ($b\ne0$) with eigenvector $\mathbf v$, then $A=PCP^{-1}$ where $P=[\operatorname{Re}\mathbf v\ \ \operatorname{Im}\mathbf v]$. So every such $A$ is a **rotation–scaling** in suitable (possibly skewed) coordinates.

Consequences for iteration $\mathbf x_{k+1}=A\mathbf x_k$: points move on spirals. If $r<1$ they spiral **in**, if $r>1$ **out**, and if $r=1$ they circle on ellipses.`,
    terms: [
      ['Complex conjugate pair', r`$a+bi$ and $a-bi$; real matrices have eigenvalues in such pairs.`],
      ['Modulus', r`$|\lambda|=\sqrt{a^2+b^2}$: the scaling factor.`],
      ['Argument', 'The angle of λ in the complex plane: the rotation angle.'],
    ],
    math: [[r`A=\begin{bmatrix}0.8&-0.6\\0.6&0.8\end{bmatrix}:\ \lambda=0.8\pm0.6i,\ |\lambda|=1`, 'A pure rotation by about 36.87°.']],
    example: {
      title: 'Eigenvalues of a rotation–scaling',
      q: r`Find the eigenvalues of $A=\begin{bmatrix}1&-1\\1&1\end{bmatrix}$ and describe the map.`,
      a: r`$p(\lambda)=(1-\lambda)^2+1=0\Rightarrow\lambda=1\pm i$. $|\lambda|=\sqrt2$, $\arg\lambda=45^\circ$. The map rotates by $45^\circ$ and scales by $\sqrt2\approx1.414$; iterates spiral outward.`,
    },
    pitfall: ['A matrix with complex eigenvalues has no meaning for real vectors.', 'It acts on real vectors perfectly well; the complex eigenvalue encodes the rotation angle and the scale of that action.'],
    extension: ['Oscillations', r`In $\mathbf x'=A\mathbf x$, eigenvalues $\alpha\pm i\omega$ give solutions like $e^{\alpha t}\cos\omega t$: decaying oscillations when $\alpha<0$. Electrical circuits, springs with friction and predator–prey cycles all live here.`],
    checks: [
      { p: r`The eigenvalues of $\begin{bmatrix}3&-4\\4&3\end{bmatrix}$ are $3\pm bi$. What is $b$?`, hint: 'Compare with the model matrix C.', num: 4, tol: 0, why: r`$a=3$, $b=4$.` },
      { p: r`What is $|\lambda|$ for that matrix?`, hint: r`$\sqrt{a^2+b^2}$.`, num: 5, tol: 0, why: r`$\sqrt{9+16}=5$.` },
    ],
    qs: [
      mc('concept', 'A real 3 × 3 matrix has eigenvalue 2 + 3i. Which must also be an eigenvalue?', [
        ['2 − 3i', 'Correct: complex eigenvalues of real matrices come in conjugate pairs.'],
        ['−2 + 3i', 'Not the conjugate.'],
        ['3 + 2i', 'No.'],
        ['13', 'That is |λ|², not an eigenvalue.'],
      ], 'Conjugate pairs.', 'Conjugate pairs', 1),
      nq('application', r`$A=\begin{bmatrix}0.6&-0.8\\0.8&0.6\end{bmatrix}$. What is $|\lambda|$?`, 1, 0.001, r`$\sqrt{0.36+0.64}=1$.`, 'Modulus'),
      nq('application', r`For $A=\begin{bmatrix}1&-\sqrt3\\\sqrt3&1\end{bmatrix}$, the rotation angle in degrees is…`, 60, 0.5, r`$\lambda=1\pm\sqrt3 i$, $\arg=\arctan\sqrt3=60^\circ$ (and $r=2$).`, 'Rotation angle'),
      mc('application', r`Iterates $\mathbf x_{k+1}=A\mathbf x_k$ with $A$'s eigenvalues $0.5\pm0.5i$ will…`, [
        [r`spiral in towards $\mathbf 0$, since $|\lambda|\approx0.707<1$`, 'Correct.'],
        ['spiral out', '|λ| < 1.'],
        ['move along a fixed line', 'Complex λ means rotation.'],
        ['stay on a circle', 'That needs |λ| = 1.'],
      ], '|λ| decides in or out.', 'Spirals'),
      mc('transfer', 'A predator–prey model linearised near equilibrium has eigenvalues −0.02 ± 0.3i (per month). What do you predict?', [
        ['Populations oscillate around the equilibrium with slowly shrinking swings', 'Correct: negative real part damps, imaginary part oscillates.'],
        ['Populations crash immediately', 'The decay is slow.'],
        ['Populations explode', 'Real part is negative.'],
        ['No oscillation', 'The imaginary part causes cycles.'],
      ], 'Real part: growth/decay; imaginary part: oscillation.', 'Oscillating systems'),
      mc('interpretation', 'A student finds a 2 × 2 real matrix has eigenvalues ±i and concludes the map has no geometric meaning. What is the right reading?', [
        ['It is (in suitable coordinates) a quarter-turn with no scaling; applying it four times gives the identity', 'Correct: i⁴ = 1.'],
        ['It is a reflection', 'Reflections have real eigenvalues ±1.'],
        ['It is singular', 'det = (i)(−i) = 1.'],
        ['It has no meaning over ℝ', 'It is a rotation.'],
      ], 'Complex eigenvalues = rotation.', 'Geometric meaning', 2),
    ],
  },
  {
    id: 'la-u6-6-5',
    title: 'Discrete Dynamical Systems',
    core: r`A **discrete dynamical system** evolves by $\mathbf x_{k+1}=A\mathbf x_k$, so $\mathbf x_k=A^k\mathbf x_0$. Examples: age-structured populations, Markov chains, economic models, recurrences.

If $A$ has an eigenbasis $\mathbf v_1,\dots,\mathbf v_n$ and $\mathbf x_0=c_1\mathbf v_1+\dots+c_n\mathbf v_n$, then
$$\mathbf x_k=c_1\lambda_1^k\mathbf v_1+\dots+c_n\lambda_n^k\mathbf v_n.$$
Each eigen-direction evolves independently. In the long run the term with the largest $|\lambda|$ (the **dominant eigenvalue**) wins: $\mathbf x_k\approx c_1\lambda_1^k\mathbf v_1$. So
- $|\lambda_1|<1$: everything decays to $\mathbf 0$ (an **attractor**);
- $|\lambda_1|>1$: growth along $\mathbf v_1$ at rate $\lambda_1$ per step;
- $\lambda_1=1$: convergence to a **steady state** in the direction of $\mathbf v_1$ (Markov chains).

In 2D with real eigenvalues, the origin is an attractor (both $|\lambda|<1$), a repeller (both $>1$) or a **saddle** (one of each). The **power method** exploits dominance: repeatedly multiply a vector by $A$ and normalise, and it lines up with $\mathbf v_1$.`,
    terms: [
      ['Dominant eigenvalue', 'The eigenvalue of largest absolute value.'],
      ['Steady state', r`A vector with $A\mathbf x=\mathbf x$ (eigenvalue 1).`],
      ['Saddle point', 'Origin attracts along one eigen-direction and repels along another.'],
      ['Markov matrix', 'Non-negative entries with each column summing to 1.'],
    ],
    math: [[r`\mathbf x_k=c_1\lambda_1^k\mathbf v_1+c_2\lambda_2^k\mathbf v_2\approx c_1\lambda_1^k\mathbf v_1\quad(|\lambda_1|>|\lambda_2|)`, 'The dominant eigenvector takes over.']],
    example: {
      title: 'Two cities',
      q: r`Each year 10% of city A moves to B and 20% of B moves to A: $M=\begin{bmatrix}0.9&0.2\\0.1&0.8\end{bmatrix}$. What fraction ends up in A?`,
      a: r`Steady state: $(M-I)\mathbf q=\mathbf 0$ gives $-0.1q_1+0.2q_2=0$, so $q_1=2q_2$. Normalising, $\mathbf q=(2/3,1/3)$. The other eigenvalue is $\operatorname{tr}M-1=0.7$, so the approach to $2/3$ is geometric with ratio 0.7.`,
    },
    pitfall: ['If every entry of A is less than 1, the system decays to zero.', r`Entries do not decide it; eigenvalues do. $\begin{bmatrix}0.9&0.9\\0.9&0.9\end{bmatrix}$ has eigenvalue 1.8 and grows.`],
    extension: ['Leslie models and conservation', r`An age-structured **Leslie matrix** has a dominant eigenvalue equal to the long-run growth factor of a population, and its eigenvector gives the stable age distribution. Conservation biologists use the sensitivity of $\lambda_1$ to each entry to decide whether protecting eggs or adults helps more.`],
    checks: [
      { p: r`$\mathbf x_k=3(0.5)^k\mathbf v_1+2(1.2)^k\mathbf v_2$. Long-run growth factor per step?`, hint: 'Dominant eigenvalue.', num: 1.2, tol: 0.001, why: r`$1.2^k$ dominates $0.5^k$.` },
      { p: r`A system has eigenvalues 1.3 and 0.6. Classify the origin.`, hint: 'One above 1, one below.', choices: ['Saddle', 'Attractor', 'Repeller'], correct: 0, why: 'Attracts along the 0.6 direction, repels along 1.3.' },
    ],
    qs: [
      mc('concept', 'A 2 × 2 system has eigenvalues 0.9 and 0.4. In the long run…', [
        [r`every trajectory tends to $\mathbf 0$, eventually along the 0.9-eigenvector`, 'Correct.'],
        ['trajectories grow without bound', 'Both |λ| < 1.'],
        ['the origin is a saddle', 'Both are below 1.'],
        ['trajectories approach the 0.4-eigenvector', 'The slower-decaying 0.9 term dominates.'],
      ], 'Dominant term rules the tail.', 'Long-run behaviour', 1),
      nq('application', r`A Markov matrix $\begin{bmatrix}0.7&0.4\\0.3&0.6\end{bmatrix}$. Steady state is $(q,1-q)$. Find $q$ to 3 d.p.`, 0.571, 0.002, r`$-0.3q+0.4(1-q)=0\Rightarrow q=4/7\approx0.571$.`, 'Steady states'),
      nq('application', r`Same matrix: what is the second eigenvalue?`, 0.3, 0.001, r`Eigenvalues sum to the trace 1.3; one is 1, so the other is 0.3.`, 'Rate of convergence'),
      mc('application', r`$\mathbf x_0=\mathbf v_1+\mathbf v_2$ with $\lambda_1=2$, $\lambda_2=-1$. Which describes $\mathbf x_k$?`, [
        [r`$2^k\mathbf v_1+(-1)^k\mathbf v_2$: grows along $\mathbf v_1$ while the $\mathbf v_2$ part flips sign`, 'Correct.'],
        [r`$2^k(\mathbf v_1+\mathbf v_2)$`, 'Each component has its own eigenvalue.'],
        ['Tends to 0', '|2| > 1.'],
        ['Stays fixed', 'No.'],
      ], 'Evolve each eigen-component separately.', 'Eigen-decomposition of trajectories'),
      mc('transfer', 'A Leslie matrix for a fish population has dominant eigenvalue 0.96. Managers can raise juvenile survival, pushing it to 1.03. What changes, qualitatively?', [
        ['The population switches from slow decline (4% a year) to slow growth (3% a year)', 'Correct: λ₁ crosses 1.'],
        ['Nothing important; both are close to 1', 'Crossing 1 is the difference between extinction and persistence.'],
        ['The population doubles each year', 'That would need λ₁ = 2.'],
        ['The age distribution stops mattering', 'It still follows the dominant eigenvector.'],
      ], 'λ₁ = 1 is the threshold.', 'Population growth'),
      mc('interpretation', 'The power method is applied to a matrix whose two largest eigenvalues are 5 and −5. The iterates never settle. Why?', [
        ['No single eigenvalue dominates: the two components keep equal size and the sign of one flips each step', 'Correct.'],
        ['The matrix is not square', 'Then multiplication would fail.'],
        ['The starting vector was zero', 'Then all iterates are 0, which is settled.'],
        ['Rounding errors', 'The failure is structural.'],
      ], 'Power iteration needs a strictly dominant eigenvalue.', 'Power method'),
    ],
  },
];
