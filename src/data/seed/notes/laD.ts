import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Linear Algebra Units 7–8: orthogonality, symmetric matrices, SVD and PCA. */
export const laD: NoteSpec[] = [
  /* ---------------- Unit 7: Inner Product Spaces and Orthogonality ---------------- */
  {
    id: 'la-u7-7-1',
    title: 'Inner Products and Norms',
    core: r`The **dot product** of $\mathbf u,\mathbf v\in\mathbb R^n$ is $\mathbf u\cdot\mathbf v=\mathbf u^{\mathsf T}\mathbf v=u_1v_1+\dots+u_nv_n$. It gives geometry:
- **Length (norm)**: $\|\mathbf v\|=\sqrt{\mathbf v\cdot\mathbf v}$. A **unit vector** has length 1; $\mathbf v/\|\mathbf v\|$ normalises $\mathbf v$.
- **Distance**: $\operatorname{dist}(\mathbf u,\mathbf v)=\|\mathbf u-\mathbf v\|$.
- **Angle**: $\mathbf u\cdot\mathbf v=\|\mathbf u\|\|\mathbf v\|\cos\theta$.
- **Orthogonality**: $\mathbf u\perp\mathbf v\iff\mathbf u\cdot\mathbf v=0$. Then $\|\mathbf u+\mathbf v\|^2=\|\mathbf u\|^2+\|\mathbf v\|^2$ (**Pythagoras**).

Two inequalities hold in every dimension: **Cauchy–Schwarz** $|\mathbf u\cdot\mathbf v|\le\|\mathbf u\|\|\mathbf v\|$ (which makes the angle formula legitimate) and the **triangle inequality** $\|\mathbf u+\mathbf v\|\le\|\mathbf u\|+\|\mathbf v\|$.

An **inner product** on any vector space is a rule $\langle\mathbf u,\mathbf v\rangle$ that is symmetric, linear in each argument and positive ($\langle\mathbf v,\mathbf v\rangle>0$ for $\mathbf v\ne\mathbf 0$). On functions, $\langle f,g\rangle=\int_a^bf(t)g(t)\,dt$ makes length, angle and orthogonality meaningful for signals: $\sin t$ and $\cos t$ are orthogonal on $[0,2\pi]$.

The **orthogonal complement** $W^\perp$ is the set of vectors orthogonal to every vector of $W$. A key fact: $(\operatorname{Row}A)^\perp=\operatorname{Nul}A$.`,
    terms: [
      ['Norm', r`$\|\mathbf v\|=\sqrt{\langle\mathbf v,\mathbf v\rangle}$.`],
      ['Orthogonal', r`$\langle\mathbf u,\mathbf v\rangle=0$.`],
      ['Inner product', 'A symmetric, bilinear, positive-definite pairing of vectors.'],
      ['Orthogonal complement', r`$W^\perp=\{\mathbf x:\mathbf x\cdot\mathbf w=0\ \forall\mathbf w\in W\}$.`],
    ],
    math: [[r`\cos\theta=\frac{\mathbf u\cdot\mathbf v}{\|\mathbf u\|\|\mathbf v\|}`, 'Defined in any dimension thanks to Cauchy–Schwarz.']],
    example: {
      title: 'Angle between two vectors',
      q: r`Find the angle between $\mathbf u=(1,2,2)$ and $\mathbf v=(2,0,-1)$, and between $\mathbf u$ and $\mathbf w=(2,1,2)$.`,
      a: r`$\mathbf u\cdot\mathbf v=2+0-2=0$: orthogonal, $90^\circ$. $\mathbf u\cdot\mathbf w=2+2+4=8$, $\|\mathbf u\|=\|\mathbf w\|=3$, so $\cos\theta=8/9$ and $\theta\approx27.3^\circ$.`,
    },
    pitfall: [r`$\|\mathbf u+\mathbf v\|=\|\mathbf u\|+\|\mathbf v\|$.`, 'Only when the vectors point the same way. In general the triangle inequality gives ≤, and for orthogonal vectors the squares add (Pythagoras).'],
    extension: ['Cosine similarity', r`Search engines and language models compare documents or embeddings by $\cos\theta$: vectors pointing the same way mean similar content, regardless of length (document size).`],
    checks: [
      { p: r`$\|(3,4,12)\|=?$`, hint: 'Square, add, root.', num: 13, tol: 0, why: r`$\sqrt{9+16+144}=13$.` },
      { p: r`For which $k$ is $(1,k,2)\perp(3,1,-1)$?`, hint: 'Dot product = 0.', num: -1, tol: 0, why: r`$3+k-2=0\Rightarrow k=-1$.` },
    ],
    qs: [
      nq('application', r`$\operatorname{dist}((1,2),(4,6))$`, 5, 0, r`$\|(3,4)\|=5$.`, 'Distance', ),
      nq('application', r`Angle in degrees between $(1,0)$ and $(1,1)$?`, 45, 0.5, r`$\cos\theta=1/\sqrt2$.`, 'Angle'),
      mc('concept', 'Which is an inner product on ℝ²?', [
        [r`$\langle\mathbf u,\mathbf v\rangle=2u_1v_1+3u_2v_2$`, 'Correct: symmetric, bilinear, positive.'],
        [r`$\langle\mathbf u,\mathbf v\rangle=u_1v_1-u_2v_2$`, r`⟨(0,1),(0,1)⟩ = −1 < 0.`],
        [r`$\langle\mathbf u,\mathbf v\rangle=u_1v_2$`, 'Not symmetric.'],
        [r`$\langle\mathbf u,\mathbf v\rangle=|u_1v_1|$`, 'Not linear.'],
      ], 'Positive weights give an inner product.', 'Inner product axioms', 2),
      mc('concept', r`If $\mathbf u\perp\mathbf v$, $\|\mathbf u\|=3$ and $\|\mathbf v\|=4$, then $\|\mathbf u+\mathbf v\|=$`, [
        ['5', 'Correct: Pythagoras.'],
        ['7', 'Only for parallel vectors in the same direction.'],
        ['1', 'No.'],
        ['12', 'No.'],
      ], 'Orthogonal ⇒ squares add.', 'Pythagoras', 1),
      mc('transfer', 'A music app represents each song as a vector of features. Two songs have cosine similarity 0.98 but very different vector lengths. What does that suggest?', [
        ['They have nearly the same feature profile in proportion, e.g. the same style at different intensities', 'Correct: cosine ignores length.'],
        ['They are very different songs', 'High cosine means similar direction.'],
        ['One song is twice as long in minutes', 'Vector length is not duration.'],
        ['The features must be wrong', 'No.'],
      ], 'Direction vs magnitude.', 'Cosine similarity'),
      mc('interpretation', r`On $[-\pi,\pi]$ with $\langle f,g\rangle=\int fg$, the functions $\sin t$ and $\cos t$ have inner product 0. What does this “orthogonality” mean in practice?`, [
        ['Their components can be measured independently: the sine content of a signal does not leak into its cosine content', 'Correct: the basis of Fourier analysis.'],
        ['The graphs cross at right angles', 'Orthogonality is about the integral, not graph angles.'],
        ['Their sum is zero', 'No.'],
        ['They have the same length', 'True here, but not what orthogonal means.'],
      ], 'Orthogonal functions decouple.', 'Function spaces'),
    ],
  },
  {
    id: 'la-u7-7-2',
    title: 'Orthogonal Sets and Projections',
    core: r`A set of non-zero vectors is **orthogonal** if each pair is orthogonal; **orthonormal** if, in addition, each has length 1. Orthogonal non-zero vectors are automatically **independent**.

Coordinates in an orthogonal basis need no row reduction:
$$\mathbf y=c_1\mathbf u_1+\dots+c_p\mathbf u_p,\qquad c_j=\frac{\mathbf y\cdot\mathbf u_j}{\mathbf u_j\cdot\mathbf u_j}.$$

The **projection** of $\mathbf y$ onto a line spanned by $\mathbf u$ is $\hat{\mathbf y}=\dfrac{\mathbf y\cdot\mathbf u}{\mathbf u\cdot\mathbf u}\mathbf u$, and $\mathbf y-\hat{\mathbf y}\perp\mathbf u$.

**Orthogonal decomposition theorem**: for a subspace $W$ with orthogonal basis $\mathbf u_1,\dots,\mathbf u_p$, every $\mathbf y$ splits uniquely as $\mathbf y=\hat{\mathbf y}+\mathbf z$ with $\hat{\mathbf y}\in W$, $\mathbf z\in W^\perp$, where
$$\hat{\mathbf y}=\operatorname{proj}_W\mathbf y=\sum_j\frac{\mathbf y\cdot\mathbf u_j}{\mathbf u_j\cdot\mathbf u_j}\mathbf u_j.$$

**Best approximation theorem**: $\hat{\mathbf y}$ is the point of $W$ **closest** to $\mathbf y$: $\|\mathbf y-\hat{\mathbf y}\|<\|\mathbf y-\mathbf v\|$ for every other $\mathbf v\in W$. That is why projections appear wherever we approximate.

With an orthonormal basis as columns of $U$, $\operatorname{proj}_W\mathbf y=UU^{\mathsf T}\mathbf y$.`,
    terms: [
      ['Orthonormal set', 'Mutually orthogonal unit vectors.'],
      ['Orthogonal projection', r`$\hat{\mathbf y}\in W$ with $\mathbf y-\hat{\mathbf y}\in W^\perp$.`],
      ['Best approximation', r`$\operatorname{proj}_W\mathbf y$ minimises the distance from $\mathbf y$ to $W$.`],
    ],
    math: [[r`\operatorname{proj}_{\mathbf u}\mathbf y=\frac{\mathbf y\cdot\mathbf u}{\mathbf u\cdot\mathbf u}\,\mathbf u`, 'The shadow of y on the line through u.']],
    example: {
      title: 'Distance to a line',
      q: r`Project $\mathbf y=(7,6)$ onto $\mathbf u=(4,2)$ and find the distance from $\mathbf y$ to the line.`,
      a: r`$\mathbf y\cdot\mathbf u=40$, $\mathbf u\cdot\mathbf u=20$, so $\hat{\mathbf y}=2(4,2)=(8,4)$. $\mathbf z=\mathbf y-\hat{\mathbf y}=(-1,2)$, and $\mathbf z\cdot\mathbf u=-4+4=0$ ✓. Distance $=\|\mathbf z\|=\sqrt5$.`,
    },
    pitfall: [r`The projection formula $\sum\frac{\mathbf y\cdot\mathbf u_j}{\mathbf u_j\cdot\mathbf u_j}\mathbf u_j$ works with any basis of $W$.`, 'Only with an orthogonal basis. For a non-orthogonal basis, orthogonalise first (Gram–Schmidt) or use the normal equations.'],
    extension: ['Fourier coefficients', r`A Fourier series is an orthogonal projection: $a_n=\langle f,\cos nt\rangle/\langle\cos nt,\cos nt\rangle$. Truncating it gives the best approximation of $f$ by a trigonometric polynomial of that degree, in the integral (energy) sense.`],
    checks: [
      { p: r`Project $(3,4)$ onto $(1,0)$. What is the second coordinate of $\mathbf z=\mathbf y-\hat{\mathbf y}$?`, hint: r`$\hat{\mathbf y}=(3,0)$.`, num: 4, tol: 0, why: r`$\mathbf z=(0,4)$.` },
      { p: r`$\mathbf u_1=(1,1)$, $\mathbf u_2=(1,-1)$, $\mathbf y=(5,1)$. Find $c_1$.`, hint: r`$\mathbf y\cdot\mathbf u_1/\mathbf u_1\cdot\mathbf u_1$.`, num: 3, tol: 0, why: r`$6/2=3$ (and $c_2=4/2=2$).` },
    ],
    qs: [
      mc('concept', 'Why are orthogonal bases convenient?', [
        ['Coordinates are single dot-product ratios; no system needs solving', 'Correct.'],
        ['They have fewer vectors', 'Same number as any basis.'],
        ['They are the only bases that span', 'All bases span.'],
        ['They make the determinant zero', 'No.'],
      ], 'c_j = y·u_j / u_j·u_j.', 'Orthogonal coordinates', 1),
      nq('application', r`Project $\mathbf y=(2,3,4)$ onto $\mathbf u=(1,1,1)$. What is each coordinate of $\hat{\mathbf y}$?`, 3, 0, r`$\frac{9}{3}(1,1,1)=(3,3,3)$.`, 'Projection onto a line'),
      nq('application', r`$W=\operatorname{Span}\{(1,0,0),(0,1,0)\}$, $\mathbf y=(3,-2,5)$. Distance from $\mathbf y$ to $W$?`, 5, 0, r`$\hat{\mathbf y}=(3,-2,0)$, $\mathbf z=(0,0,5)$.`, 'Distance to a subspace'),
      mc('application', r`$\mathbf y=\hat{\mathbf y}+\mathbf z$ with $\hat{\mathbf y}\in W$, $\mathbf z\in W^\perp$. Which is always true?`, [
        [r`$\|\mathbf y\|^2=\|\hat{\mathbf y}\|^2+\|\mathbf z\|^2$`, 'Correct: Pythagoras.'],
        [r`$\hat{\mathbf y}=\mathbf z$`, 'They are orthogonal.'],
        [r`$\|\mathbf y\|=\|\hat{\mathbf y}\|+\|\mathbf z\|$`, 'Lengths do not add, squares do.'],
        [r`$\mathbf z=\mathbf 0$`, r`Only if $\mathbf y\in W$.`],
      ], 'Orthogonal decomposition.', 'Pythagoras for projections'),
      mc('transfer', 'A GPS receiver gets more satellite equations than unknowns, and noise makes them inconsistent. Its estimate projects the measurement vector onto the column space of the model. Why projection?', [
        ['The projection is the closest consistent measurement vector, so it explains the data with the least total squared error', 'Correct: best approximation.'],
        ['Projection removes all noise', 'Noise inside the column space remains.'],
        ['Satellites orbit in planes', 'Irrelevant.'],
        ['Projections are fastest to compute', 'Speed is not the reason.'],
      ], 'Best approximation theorem.', 'Approximation'),
      mc('interpretation', 'A residual vector z = y − ŷ is found NOT to be orthogonal to the subspace W. What does that tell the analyst?', [
        ['ŷ is not the true orthogonal projection; a closer point in W exists', 'Correct.'],
        ['The fit is perfect', 'A perfect fit has z = 0.'],
        ['W is not a subspace', 'Unrelated.'],
        ['Nothing; residuals are never orthogonal', 'For the projection they always are.'],
      ], 'Orthogonal residual ⇔ best fit.', 'Checking a projection'),
    ],
  },
  {
    id: 'la-u7-7-3',
    title: 'Gram–Schmidt and QR',
    core: r`The **Gram–Schmidt process** turns any basis $\mathbf x_1,\dots,\mathbf x_p$ of $W$ into an orthogonal basis $\mathbf v_1,\dots,\mathbf v_p$ of the same space. At each step, subtract from the new vector its projections onto the vectors already built:
$$\mathbf v_1=\mathbf x_1,\qquad \mathbf v_k=\mathbf x_k-\sum_{j<k}\frac{\mathbf x_k\cdot\mathbf v_j}{\mathbf v_j\cdot\mathbf v_j}\mathbf v_j.$$
What remains is the part of $\mathbf x_k$ that is new. Normalise each $\mathbf v_k$ for an orthonormal basis. At every stage $\operatorname{Span}\{\mathbf v_1..\mathbf v_k\}=\operatorname{Span}\{\mathbf x_1..\mathbf x_k\}$.

Recording the steps gives the **QR factorisation**: if $A$ ($m\times n$) has independent columns, then
$$A=QR,$$
where $Q$ ($m\times n$) has orthonormal columns spanning $\operatorname{Col}A$ and $R$ ($n\times n$) is upper triangular with positive diagonal. Since $Q^{\mathsf T}Q=I$, $R=Q^{\mathsf T}A$.

QR is the workhorse of numerical linear algebra: stable least squares (topic 7.4) and the **QR algorithm** for eigenvalues both rest on it. In practice software uses Householder reflections or modified Gram–Schmidt, which are less sensitive to rounding than the classical formula.`,
    terms: [
      ['Gram–Schmidt process', 'Successive subtraction of projections to orthogonalise a basis.'],
      ['QR factorisation', r`$A=QR$ with orthonormal $Q$ and upper-triangular $R$.`],
      ['Orthonormal columns', r`$Q^{\mathsf T}Q=I$.`],
    ],
    math: [[r`\mathbf x_1=(1,1,0),\ \mathbf x_2=(1,0,1):\quad \mathbf v_2=\mathbf x_2-\tfrac12\mathbf x_1=(\tfrac12,-\tfrac12,1)`, 'Check: v₂ · x₁ = ½ − ½ + 0 = 0.']],
    example: {
      title: 'Orthonormal basis of a plane',
      q: r`Normalise the result above.`,
      a: r`$\mathbf q_1=\tfrac1{\sqrt2}(1,1,0)$. Scale $\mathbf v_2$ by 2 to $(1,-1,2)$ (same direction), length $\sqrt6$: $\mathbf q_2=\tfrac1{\sqrt6}(1,-1,2)$. Both unit length and orthogonal.`,
    },
    pitfall: ['Gram–Schmidt changes the subspace.', 'It only changes the basis. Each new vector is the old one minus combinations of earlier ones, so the spans stay the same.'],
    extension: ['Orthogonal polynomials', r`Run Gram–Schmidt on $1,t,t^2,\dots$ with $\langle f,g\rangle=\int_{-1}^1fg$ and you get the **Legendre polynomials**; with other weights, Hermite or Chebyshev polynomials. They power quantum mechanics and high-accuracy numerical integration.`],
    checks: [
      { p: r`Gram–Schmidt on $\mathbf x_1=(3,0)$, $\mathbf x_2=(1,2)$. What is the first coordinate of $\mathbf v_2$?`, hint: r`Subtract the projection of x₂ onto x₁.`, num: 0, tol: 0, why: r`$\mathbf v_2=(1,2)-\tfrac39(3,0)=(0,2)$.` },
      { p: r`If $A=QR$ and $A$ is $5\times3$, what size is $R$? (Give the number of rows.)`, hint: 'R is square, one row per column of A.', num: 3, tol: 0, why: r`$R$ is $3\times3$.` },
    ],
    qs: [
      mc('concept', 'What does each Gram–Schmidt step remove from the new vector?', [
        ['Its projections onto the previously built vectors', 'Correct.'],
        ['Its largest entry', 'No.'],
        ['Its length', 'Normalisation is separate.'],
        ['Its projection onto the next vector', 'Only earlier vectors are used.'],
      ], 'Subtract what is already accounted for.', 'Gram–Schmidt idea', 1),
      nq('application', r`Gram–Schmidt on $(1,1)$ and $(2,0)$: the second vector becomes $(a,-1)$. Find $a$.`, 1, 0, r`$(2,0)-\tfrac22(1,1)=(1,-1)$.`, 'Computing Gram–Schmidt'),
      mc('concept', r`In $A=QR$, $R$ can be computed as…`, [
        [r`$Q^{\mathsf T}A$`, r`Correct: $Q^{\mathsf T}Q=I$.`],
        [r`$QA$`, 'Wrong side and no transpose.'],
        [r`$A^{-1}Q$`, 'A may not be square.'],
        [r`$A^{\mathsf T}Q^{\mathsf T}$`, 'Sizes do not even match in general.'],
      ], 'Orthonormal columns make Qᵀ a left inverse.', 'Finding R'),
      mc('application', 'Gram–Schmidt applied to x₁, x₂, x₃ produces v₃ = 0. What does that mean?', [
        ['x₃ is in the span of x₁ and x₂: the original set was dependent', 'Correct.'],
        ['The process failed numerically', 'In exact arithmetic it signals dependence.'],
        ['x₃ is orthogonal to x₁ and x₂', 'Then v₃ = x₃ ≠ 0.'],
        ['x₃ = 0 necessarily', 'Not necessarily.'],
      ], 'Zero output ⇔ dependence.', 'Detecting dependence'),
      mc('transfer', 'A signal-processing engineer has five non-orthogonal template waveforms and wants to measure how much of each independent “new” shape a signal contains. Which tool fits?', [
        ['Gram–Schmidt the templates into an orthonormal set, then take dot products', 'Correct.'],
        ['Add the templates together', 'That loses the separation.'],
        ['Use only the first template', 'Ignores the others.'],
        ['Compute the determinant of the templates', 'Determinants need square matrices and do not separate content.'],
      ], 'Orthonormalise, then project.', 'Applying Gram–Schmidt'),
      mc('interpretation', 'Classical Gram–Schmidt on a computer returns vectors whose pairwise dot products are around 10⁻⁶ instead of 0 for a nearly dependent set. What is going on?', [
        ['Rounding errors accumulate when vectors are nearly parallel; modified Gram–Schmidt or Householder QR is more stable', 'Correct.'],
        ['The theorem is false', 'It is exact in exact arithmetic.'],
        ['The input vectors were orthogonal already', 'Then errors would be tiny.'],
        ['This is the expected exact answer', 'Exactly, they should be 0.'],
      ], 'Numerical loss of orthogonality.', 'Numerical stability'),
    ],
  },
  {
    id: 'la-u7-7-4',
    title: 'Least Squares',
    core: r`Overdetermined systems $A\mathbf x=\mathbf b$ (more equations than unknowns) are usually **inconsistent**: $\mathbf b\notin\operatorname{Col}A$. A **least-squares solution** $\hat{\mathbf x}$ minimises the error $\|\mathbf b-A\mathbf x\|$.

By the best approximation theorem, $A\hat{\mathbf x}=\operatorname{proj}_{\operatorname{Col}A}\mathbf b$, so the residual $\mathbf b-A\hat{\mathbf x}$ is orthogonal to every column of $A$: $A^{\mathsf T}(\mathbf b-A\hat{\mathbf x})=\mathbf 0$. This gives the **normal equations**
$$A^{\mathsf T}A\,\hat{\mathbf x}=A^{\mathsf T}\mathbf b.$$
If the columns of $A$ are independent, $A^{\mathsf T}A$ is invertible and $\hat{\mathbf x}=(A^{\mathsf T}A)^{-1}A^{\mathsf T}\mathbf b$ is unique. With $A=QR$, solve $R\hat{\mathbf x}=Q^{\mathsf T}\mathbf b$, which is numerically better.

**Fitting a line** $y=\beta_0+\beta_1x$ to points $(x_i,y_i)$: the **design matrix** has rows $(1,x_i)$ and the unknowns are $(\beta_0,\beta_1)$. The same set-up fits parabolas, exponentials (after taking logs) and any model **linear in its parameters**: this is linear regression.`,
    terms: [
      ['Least-squares solution', r`$\hat{\mathbf x}$ minimising $\|\mathbf b-A\mathbf x\|$.`],
      ['Normal equations', r`$A^{\mathsf T}A\hat{\mathbf x}=A^{\mathsf T}\mathbf b$.`],
      ['Residual', r`$\mathbf b-A\hat{\mathbf x}$; orthogonal to $\operatorname{Col}A$.`],
      ['Design matrix', 'The matrix whose columns are the model’s basis functions evaluated at the data.'],
    ],
    math: [[r`A=\begin{bmatrix}1&0\\1&1\\1&2\end{bmatrix},\ \mathbf b=\begin{bmatrix}1\\2\\4\end{bmatrix}:\ A^{\mathsf T}A=\begin{bmatrix}3&3\\3&5\end{bmatrix},\ A^{\mathsf T}\mathbf b=\begin{bmatrix}7\\10\end{bmatrix}`, 'Fitting y = β₀ + β₁x to (0,1), (1,2), (2,4).']],
    example: {
      title: 'Solve the normal equations',
      q: r`Finish the line fit above.`,
      a: r`$\det A^{\mathsf T}A=15-9=6$. $\beta_0=(5\cdot7-3\cdot10)/6=5/6$, $\beta_1=(3\cdot10-3\cdot7)/6=3/2$. Line $y=\tfrac56+\tfrac32x$. Residuals: $1-\tfrac56=\tfrac16$, $2-\tfrac73=-\tfrac13$, $4-\tfrac{23}6=\tfrac16$; they sum to 0 and are orthogonal to $(0,1,2)$ ✓.`,
    },
    pitfall: ['Least squares minimises the sum of absolute errors.', 'It minimises the sum of squared errors. Absolute errors give a different, more outlier-resistant fit (least absolute deviations) with no closed-form normal equations.'],
    extension: ['Regularisation', r`When $A^{\mathsf T}A$ is nearly singular (many correlated features), **ridge regression** solves $(A^{\mathsf T}A+\alpha I)\hat{\mathbf x}=A^{\mathsf T}\mathbf b$, trading a little bias for much more stability, a staple of machine learning.`],
    checks: [
      { p: r`Fit $y=\beta x$ (no intercept) to $(1,2),(2,3)$. $A^{\mathsf T}A=?$`, hint: r`$A=(1,2)^{\mathsf T}$.`, num: 5, tol: 0, why: r`$1+4=5$.` },
      { p: r`Then $\hat\beta=A^{\mathsf T}\mathbf b/A^{\mathsf T}A=?$`, hint: r`$A^{\mathsf T}\mathbf b=1\cdot2+2\cdot3$.`, num: 1.6, tol: 0.001, why: r`$8/5=1.6$.` },
    ],
    qs: [
      mc('concept', 'The least-squares residual b − Ax̂ is…', [
        ['orthogonal to every column of A', 'Correct: that is the normal equations.'],
        ['always zero', 'Only if the system is consistent.'],
        ['parallel to b', 'No.'],
        ['in Col A', 'It is in (Col A)⊥.'],
      ], 'Aᵀ(b − Ax̂) = 0.', 'Geometry of least squares', 1),
      nq('application', r`Least-squares fit of a constant $y=c$ to data $3,5,10$. Find $c$.`, 6, 0, r`$A=(1,1,1)^{\mathsf T}$: $3c=18$, $c=6$, the mean.`, 'Mean as least squares'),
      nq('application', r`Fit $y=\beta_0+\beta_1x$ to $(0,0),(1,1),(2,1)$. Find $\beta_1$.`, 0.5, 0.001, r`$A^{\mathsf T}A=\begin{bmatrix}3&3\\3&5\end{bmatrix}$, $A^{\mathsf T}\mathbf b=(2,3)$. $\beta_1=(3\cdot3-3\cdot2)/6=0.5$ (and $\beta_0=1/6$).`, 'Line fit'),
      mc('application', 'Which model can be fitted by linear least squares?', [
        [r`$y=a+b\sin x+c\,x^2$`, 'Correct: linear in a, b, c.'],
        [r`$y=a\sin(bx)$`, 'Non-linear in b.'],
        [r`$y=a/(1+e^{-b x})$`, 'Non-linear in b.'],
        [r`$y=x^a$`, 'Non-linear in a (though logs can rescue some such models).'],
      ], 'Linear in the parameters, whatever the functions of x.', 'Linear models'),
      mc('transfer', 'A physics class measures a spring’s extension at 8 loads. The data almost, but not exactly, lie on a line. How should the spring constant be estimated?', [
        ['Least-squares fit of a line through the data; the slope estimates 1/k', 'Correct: uses all 8 points.'],
        ['Use the two most extreme points only', 'Wastes data and is sensitive to their errors.'],
        ['Solve the 8 equations exactly', 'They are inconsistent.'],
        ['Average the ratios load/extension with no model', 'Possible, but least squares is the principled linear fit.'],
      ], 'Regression uses all data.', 'Fitting experimental data'),
      mc('interpretation', 'A regression reports R² close to 1 but the residual plot shows a clear U-shape. What should you conclude?', [
        ['The line misses curvature in the data; add a quadratic term (still linear least squares)', 'Correct: patterned residuals mean model misfit.'],
        ['The fit is perfect', 'Patterns in residuals indicate a wrong model.'],
        ['Least squares cannot be used', 'Just change the design matrix.'],
        ['The data have no relationship', 'There is a strong, curved one.'],
      ], 'Residuals reveal model error.', 'Diagnosing fits'),
    ],
  },
  {
    id: 'la-u7-7-5',
    title: 'Orthogonal Matrices',
    core: r`A square matrix $Q$ is **orthogonal** if its columns are orthonormal, equivalently
$$Q^{\mathsf T}Q=I\quad\Longleftrightarrow\quad Q^{-1}=Q^{\mathsf T}.$$
(The name is traditional; “orthonormal matrix” would be more accurate.) Its rows are then orthonormal too.

Orthogonal matrices are exactly the linear maps that **preserve geometry**:
$$\|Q\mathbf x\|=\|\mathbf x\|,\qquad (Q\mathbf x)\cdot(Q\mathbf y)=\mathbf x\cdot\mathbf y.$$
Lengths, angles and distances are unchanged: they are the rigid motions fixing the origin. Their determinant is $\pm1$: $+1$ for **rotations**, $-1$ for maps that include a **reflection**. Their (complex) eigenvalues all have $|\lambda|=1$.

Products and inverses of orthogonal matrices are orthogonal. A **Householder reflection** $H=I-2\mathbf u\mathbf u^{\mathsf T}$ ($\|\mathbf u\|=1$) reflects across the hyperplane $\mathbf u^\perp$; sequences of them produce QR factorisations stably.

Numerically, orthogonal matrices are ideal: they never amplify errors (condition number 1).`,
    terms: [
      ['Orthogonal matrix', r`Square with $Q^{\mathsf T}Q=I$.`],
      ['Isometry', 'A map preserving distances.'],
      ['Householder reflection', r`$I-2\mathbf u\mathbf u^{\mathsf T}$, a reflection across $\mathbf u^\perp$.`],
    ],
    math: [[r`Q=\frac15\begin{bmatrix}3&-4\\4&3\end{bmatrix},\quad Q^{\mathsf T}Q=\frac1{25}\begin{bmatrix}25&0\\0&25\end{bmatrix}=I`, 'A rotation by arctan(4/3) ≈ 53.13°.']],
    example: {
      title: 'A Householder reflection',
      q: r`Let $\mathbf u=\tfrac1{\sqrt2}(1,1)$ and $H=I-2\mathbf u\mathbf u^{\mathsf T}$. Find $H$ and $H(3,1)$.`,
      a: r`$\mathbf u\mathbf u^{\mathsf T}=\tfrac12\begin{bmatrix}1&1\\1&1\end{bmatrix}$, so $H=\begin{bmatrix}0&-1\\-1&0\end{bmatrix}$, reflection across $y=-x$. $H(3,1)=(-1,-3)$; length $\sqrt{10}$ is preserved ✓, $\det H=-1$.`,
    },
    pitfall: ['A matrix with orthogonal columns is an orthogonal matrix.', r`The columns must also have length 1. $\begin{bmatrix}2&0\\0&3\end{bmatrix}$ has orthogonal columns but stretches vectors.`],
    extension: ['Quantum gates', r`The complex version, a **unitary** matrix $U^*U=I$, describes every quantum logic gate and every closed-system time evolution: probabilities (squared lengths) must be preserved.`],
    checks: [
      { p: r`$Q$ is orthogonal and $\|\mathbf x\|=7$. What is $\|Q\mathbf x\|$?`, hint: 'Isometry.', num: 7, tol: 0, why: 'Orthogonal matrices preserve length.' },
      { p: r`Is $\begin{bmatrix}1&1\\1&-1\end{bmatrix}$ orthogonal?`, hint: 'Check the column lengths.', choices: ['No: columns have length √2', 'Yes'], correct: 0, why: r`Divide by $\sqrt2$ to make it orthogonal.` },
    ],
    qs: [
      mc('concept', 'For an orthogonal matrix Q, Q⁻¹ equals…', [
        [r`$Q^{\mathsf T}$`, 'Correct.'],
        [r`$Q$`, 'Only for symmetric orthogonal matrices like reflections.'],
        [r`$-Q$`, 'No.'],
        [r`$\frac1{\det Q}Q$`, 'No.'],
      ], 'Transpose = inverse.', 'Inverse of Q', 1),
      mc('concept', 'Which can be the determinant of an orthogonal matrix?', [
        ['−1', 'Correct (reflection type).'],
        ['2', 'Would scale volume.'],
        ['0', 'Orthogonal matrices are invertible.'],
        ['1/2', 'Would shrink volume.'],
      ], 'det Q = ±1.', 'Determinant'),
      nq('application', r`$Q=\begin{bmatrix}0.6&a\\0.8&0.6\end{bmatrix}$ is a rotation. Find $a$.`, -0.8, 0.001, r`Column 2 must be orthogonal to $(0.6,0.8)$ and the determinant must be $+1$: $a=-0.8$.`, 'Completing a rotation'),
      mc('application', r`$Q$ is $3\times3$ orthogonal. $(Q\mathbf x)\cdot(Q\mathbf y)=$`, [
        [r`$\mathbf x\cdot\mathbf y$`, r`Correct: $\mathbf x^{\mathsf T}Q^{\mathsf T}Q\mathbf y$.`],
        [r`$\det Q\,(\mathbf x\cdot\mathbf y)$`, 'No.'],
        [r`$0$`, 'Only if x ⊥ y.'],
        [r`$\|\mathbf x\|\|\mathbf y\|$`, 'Only if parallel.'],
      ], 'Dot products are preserved.', 'Preserving angles'),
      mc('transfer', 'A satellite’s attitude is stored as a 3 × 3 rotation matrix. After thousands of small updates, QᵀQ drifts away from I. What should the software do and why?', [
        ['Re-orthonormalise (e.g. with QR or SVD) because a non-orthogonal matrix would distort lengths and angles', 'Correct.'],
        ['Nothing; the drift is harmless', 'It slowly introduces shear and scaling.'],
        ['Set Q = I', 'That loses the attitude.'],
        ['Multiply by det Q', 'Does not restore orthogonality.'],
      ], 'Keep rotations orthogonal.', 'Numerical drift'),
      mc('interpretation', 'Why do numerical analysts prefer algorithms built from orthogonal transformations (Householder, Givens)?', [
        ['They preserve lengths, so rounding errors are not amplified', 'Correct: condition number 1.'],
        ['They are always faster', 'Often slightly slower than elimination.'],
        ['They avoid computing anything', 'No.'],
        ['They make every matrix symmetric', 'No.'],
      ], 'Stability via isometry.', 'Numerical stability'),
    ],
  },

  /* ---------------- Unit 8: Symmetric Matrices, SVD and PCA ---------------- */
  {
    id: 'la-u8-8-1',
    title: 'The Spectral Theorem for Symmetric Matrices',
    core: r`A matrix is **symmetric** if $A^{\mathsf T}=A$. Symmetric matrices are the best-behaved of all:

**Spectral theorem.** A real $n\times n$ matrix $A$ is symmetric **if and only if** it is **orthogonally diagonalisable**:
$$A=PDP^{\mathsf T},\qquad P^{\mathsf T}P=I,\ D\ \text{diagonal}.$$
In detail: (1) all eigenvalues are **real**; (2) eigenvectors for different eigenvalues are **orthogonal**; (3) each eigenspace has dimension equal to the algebraic multiplicity, so an **orthonormal eigenbasis** always exists.

Proof idea for (2): if $A\mathbf u=\lambda\mathbf u$ and $A\mathbf v=\mu\mathbf v$, then $\lambda\,\mathbf u\cdot\mathbf v=(A\mathbf u)\cdot\mathbf v=\mathbf u\cdot(A\mathbf v)=\mu\,\mathbf u\cdot\mathbf v$, so $\mathbf u\cdot\mathbf v=0$ when $\lambda\ne\mu$.

**Spectral decomposition**: $A=\lambda_1\mathbf u_1\mathbf u_1^{\mathsf T}+\dots+\lambda_n\mathbf u_n\mathbf u_n^{\mathsf T}$, a sum of projections onto perpendicular directions, each weighted by its eigenvalue.

Symmetric matrices are everywhere: covariance matrices, Hessians of second derivatives, stiffness matrices, graph Laplacians and quantum observables.`,
    terms: [
      ['Symmetric matrix', r`$A^{\mathsf T}=A$.`],
      ['Orthogonally diagonalisable', r`$A=PDP^{\mathsf T}$ with orthogonal $P$.`],
      ['Spectral decomposition', r`$A=\sum\lambda_i\mathbf u_i\mathbf u_i^{\mathsf T}$.`],
    ],
    math: [[r`\begin{bmatrix}2&1\\1&2\end{bmatrix}=3\,\tfrac12\begin{bmatrix}1&1\\1&1\end{bmatrix}+1\,\tfrac12\begin{bmatrix}1&-1\\-1&1\end{bmatrix}`, 'Eigenvalues 3 and 1, with orthonormal eigenvectors (1,1)/√2 and (1,−1)/√2.']],
    example: {
      title: 'Orthogonally diagonalise',
      q: r`Orthogonally diagonalise $A=\begin{bmatrix}5&-2\\-2&2\end{bmatrix}$.`,
      a: r`$p(\lambda)=\lambda^2-7\lambda+6=(\lambda-6)(\lambda-1)$. For 6: $A-6I=\begin{bmatrix}-1&-2\\-2&-4\end{bmatrix}$, eigenvector $(2,-1)$. For 1: $(1,2)$. They are orthogonal ✓. $P=\tfrac1{\sqrt5}\begin{bmatrix}2&1\\-1&2\end{bmatrix}$, $D=\operatorname{diag}(6,1)$.`,
    },
    pitfall: ['Every diagonalisable matrix has orthogonal eigenvectors.', r`Only symmetric (more generally, normal) matrices do. $\begin{bmatrix}4&-2\\1&1\end{bmatrix}$ is diagonalisable with eigenvectors (2,1) and (1,1), which are not orthogonal.`],
    extension: ['Quantum observables', r`In quantum mechanics, measurable quantities are **Hermitian** operators (the complex analogue of symmetric). The spectral theorem guarantees real measurement outcomes (eigenvalues) and orthogonal states for different outcomes.`],
    checks: [
      { p: r`A symmetric matrix has eigenvectors $(1,2,0)$ for $\lambda=3$ and $(a,1,0)$ for $\lambda=5$. Find $a$.`, hint: 'They must be orthogonal.', num: -2, tol: 0, why: r`$a+2=0$.` },
      { p: r`Can a real symmetric matrix have eigenvalue $2+i$?`, hint: 'Spectral theorem part 1.', choices: ['No', 'Yes'], correct: 0, why: 'All eigenvalues of a real symmetric matrix are real.' },
    ],
    qs: [
      mc('concept', 'Which statement is guaranteed for every real symmetric matrix?', [
        ['It has an orthonormal basis of eigenvectors', 'Correct.'],
        ['It is invertible', r`$\begin{bmatrix}1&1\\1&1\end{bmatrix}$ is symmetric and singular.`],
        ['All eigenvalues are positive', 'They are real, not necessarily positive.'],
        ['It is diagonal', 'It is diagonal in a suitable basis.'],
      ], 'Spectral theorem.', 'Spectral theorem', 1),
      nq('application', r`Eigenvalues of $\begin{bmatrix}3&4\\4&-3\end{bmatrix}$: give the positive one.`, 5, 0, r`$\lambda^2-25=0$.`, 'Real eigenvalues'),
      mc('application', r`In $A=PDP^{\mathsf T}$ for symmetric $A$, why can we write $P^{\mathsf T}$ instead of $P^{-1}$?`, [
        ['P has orthonormal columns, so it is orthogonal', 'Correct.'],
        ['Because A is symmetric, P is symmetric', 'P need not be symmetric.'],
        ['Because D is diagonal', 'D does not affect P’s inverse.'],
        ['It is an approximation', 'It is exact.'],
      ], 'Orthogonal P.', 'Orthogonal diagonalisation'),
      nq('application', r`$A=2\mathbf u_1\mathbf u_1^{\mathsf T}+5\mathbf u_2\mathbf u_2^{\mathsf T}$ with $\mathbf u_1,\mathbf u_2$ orthonormal in $\mathbb R^2$. What is $A\mathbf u_2$ as a multiple of $\mathbf u_2$?`, 5, 0, r`$\mathbf u_1^{\mathsf T}\mathbf u_2=0$, $\mathbf u_2^{\mathsf T}\mathbf u_2=1$.`, 'Spectral decomposition'),
      mc('transfer', 'A materials scientist measures a symmetric stress tensor at a point. Why can she always find three perpendicular directions with no shear stress?', [
        ['The spectral theorem gives an orthonormal eigenbasis: the principal stress directions', 'Correct.'],
        ['Because materials are isotropic', 'Not needed.'],
        ['Because the tensor is invertible', 'Not needed.'],
        ['Only for metals', 'It is pure linear algebra.'],
      ], 'Principal axes.', 'Principal stresses'),
      mc('interpretation', 'A covariance matrix of two variables has eigenvectors (1, 1)/√2 with eigenvalue 9 and (1, −1)/√2 with eigenvalue 1. What does that say about the data cloud?', [
        ['It is an ellipse stretched along y = x, with spread 3 along it and 1 across it (standard deviations)', 'Correct: √9 and √1.'],
        ['The variables are uncorrelated', 'The main axis is diagonal, so they are positively correlated.'],
        ['The data lie exactly on y = x', 'Variance 1 across the line.'],
        ['Variable 1 has variance 9', 'Variances along the axes differ from along eigenvectors.'],
      ], 'Eigen-decomposition of covariance = principal axes.', 'Covariance geometry', 2),
    ],
  },
  {
    id: 'la-u8-8-2',
    title: 'Quadratic Forms',
    core: r`A **quadratic form** on $\mathbb R^n$ is $Q(\mathbf x)=\mathbf x^{\mathsf T}A\mathbf x$ with $A$ symmetric. For example $5x_1^2+4x_1x_2+2x_2^2=\mathbf x^{\mathsf T}\begin{bmatrix}5&2\\2&2\end{bmatrix}\mathbf x$: the cross term is split equally between the two off-diagonal entries.

**Principal axes theorem**: with $A=PDP^{\mathsf T}$, the change of variables $\mathbf x=P\mathbf y$ gives
$$Q=\lambda_1y_1^2+\dots+\lambda_ny_n^2,$$
with no cross terms. The eigenvectors are the principal axes of the conic or quadric $Q(\mathbf x)=c$.

**Classification by eigenvalues**:
- **positive definite**: all $\lambda_i>0$ ($Q>0$ for $\mathbf x\ne\mathbf 0$): an elliptical bowl;
- **negative definite**: all $\lambda_i<0$;
- **indefinite**: both signs: a saddle;
- **semidefinite**: $\ge0$ (or $\le0$) with some zero.

For $2\times2$, $A$ is positive definite iff $a_{11}>0$ and $\det A>0$. In calculus, the **second-derivative test** is exactly this classification applied to the Hessian. On the unit sphere, $\max Q=\lambda_{\max}$ and $\min Q=\lambda_{\min}$, attained at the corresponding eigenvectors.`,
    terms: [
      ['Quadratic form', r`$\mathbf x^{\mathsf T}A\mathbf x$ with symmetric $A$.`],
      ['Positive definite', r`$\mathbf x^{\mathsf T}A\mathbf x>0$ for all $\mathbf x\ne\mathbf 0$; all eigenvalues positive.`],
      ['Indefinite', 'Takes both positive and negative values.'],
      ['Principal axes', 'The eigenvector directions that remove cross terms.'],
    ],
    math: [[r`\max_{\|\mathbf x\|=1}\mathbf x^{\mathsf T}A\mathbf x=\lambda_{\max},\qquad \min_{\|\mathbf x\|=1}\mathbf x^{\mathsf T}A\mathbf x=\lambda_{\min}`, 'Constrained optimisation via eigenvalues.']],
    example: {
      title: 'Classify and find principal axes',
      q: r`Classify $Q=3x_1^2+2x_1x_2+3x_2^2$.`,
      a: r`$A=\begin{bmatrix}3&1\\1&3\end{bmatrix}$, eigenvalues 4 and 2 (eigenvectors $(1,1)$, $(1,-1)$). Both positive: positive definite. In axes $y_1,y_2$ along those directions, $Q=4y_1^2+2y_2^2$, so $Q=1$ is an ellipse with semi-axes $1/2$ and $1/\sqrt2$.`,
    },
    pitfall: ['A matrix with all positive entries is positive definite.', r`$\begin{bmatrix}1&2\\2&1\end{bmatrix}$ has positive entries but eigenvalues 3 and −1: indefinite. Definiteness depends on eigenvalues, not entries.`],
    extension: ['Optimisation and machine learning', r`A function is convex near a point when its Hessian is positive semidefinite. Gradient descent converges at a rate set by the ratio $\lambda_{\max}/\lambda_{\min}$ of the Hessian: long thin bowls (large ratio) are slow, which is why optimisers precondition.`],
    checks: [
      { p: r`The matrix of $x_1^2-6x_1x_2+4x_2^2$ has off-diagonal entry…`, hint: 'Split the cross coefficient in two.', num: -3, tol: 0, why: r`$-6/2=-3$.` },
      { p: r`Is that form positive definite?`, hint: r`$\det=4-9$.`, choices: ['No, indefinite', 'Yes'], correct: 0, why: r`$\det A=-5<0$, so the eigenvalues have opposite signs.` },
    ],
    qs: [
      mc('concept', 'A symmetric matrix has eigenvalues 4, 1, −2. The quadratic form is…', [
        ['indefinite', 'Correct: both signs.'],
        ['positive definite', 'One eigenvalue is negative.'],
        ['negative definite', 'Two are positive.'],
        ['positive semidefinite', 'Needs all ≥ 0.'],
      ], 'Signs of eigenvalues classify.', 'Classification', 1),
      nq('application', r`Maximum of $Q(\mathbf x)=\mathbf x^{\mathsf T}\begin{bmatrix}3&1\\1&3\end{bmatrix}\mathbf x$ on the unit circle?`, 4, 0, r`$\lambda_{\max}=4$.`, 'Constrained maximum'),
      mc('application', r`For which $k$ is $\begin{bmatrix}2&k\\k&2\end{bmatrix}$ positive definite?`, [
        [r`$|k|<2$`, r`Correct: det = 4 − k² > 0 and a₁₁ = 2 > 0.`],
        [r`$k>0$`, 'k = 3 gives det < 0.'],
        [r`all $k$`, 'k = 3 fails.'],
        [r`$|k|>2$`, 'Then det < 0.'],
      ], '2 × 2 test: a₁₁ > 0, det > 0.', 'Parameter range'),
      mc('application', r`At a critical point, $f$ has Hessian $\begin{bmatrix}2&3\\3&2\end{bmatrix}$. The point is…`, [
        ['a saddle point', 'Correct: eigenvalues 5 and −1.'],
        ['a local minimum', 'Needs positive definite.'],
        ['a local maximum', 'Needs negative definite.'],
        ['undetermined', 'Indefinite gives a definite answer: saddle.'],
      ], 'Second-derivative test.', 'Hessians'),
      mc('transfer', 'A portfolio’s variance is wᵀΣw, where Σ is the covariance matrix of asset returns and w are the weights. Why must Σ be positive semidefinite?', [
        ['Variance can never be negative, for any choice of weights', 'Correct.'],
        ['Because returns are positive', 'Returns can be negative.'],
        ['Because Σ is diagonal', 'It is not, in general.'],
        ['Because weights sum to 1', 'The property holds for all w.'],
      ], 'Covariance matrices are PSD.', 'Variance as a quadratic form'),
      mc('interpretation', 'Gradient descent on a loss with Hessian eigenvalues 100 and 0.01 zig-zags and converges very slowly. Why?', [
        ['The bowl is extremely elongated (ratio 10⁴): a step size safe for the steep direction barely moves along the flat one', 'Correct.'],
        ['The loss has no minimum', 'Positive definite ⇒ a unique minimum.'],
        ['The eigenvalues are negative', 'Both are positive.'],
        ['Gradient descent never works on quadratics', 'It does, slowly when ill-conditioned.'],
      ], 'Condition number of the Hessian.', 'Ill-conditioning', 3),
    ],
  },
  {
    id: 'la-u8-8-3',
    title: 'The Singular Value Decomposition',
    core: r`Every $m\times n$ matrix, square or not, symmetric or not, has a **singular value decomposition**
$$A=U\Sigma V^{\mathsf T},$$
where $U$ ($m\times m$) and $V$ ($n\times n$) are orthogonal and $\Sigma$ ($m\times n$) is zero except for the **singular values** $\sigma_1\ge\sigma_2\ge\dots\ge\sigma_r>0$ on its diagonal, $r=\operatorname{rank}A$.

Geometrically, **every** linear map is: a rotation/reflection ($V^{\mathsf T}$), then axis stretches by the $\sigma_i$ ($\Sigma$), then another rotation/reflection ($U$). The unit sphere maps to an ellipsoid whose semi-axes are $\sigma_i\mathbf u_i$.

How to compute (by hand, small cases): the $\sigma_i^2$ are the eigenvalues of the symmetric matrix $A^{\mathsf T}A$, the **right singular vectors** $\mathbf v_i$ are its orthonormal eigenvectors, and the **left singular vectors** are $\mathbf u_i=A\mathbf v_i/\sigma_i$.

The SVD reveals everything: $\operatorname{rank}A=r$; $\mathbf u_1..\mathbf u_r$ is an orthonormal basis of $\operatorname{Col}A$; $\mathbf v_{r+1}..\mathbf v_n$ of $\operatorname{Nul}A$; $\|A\mathbf x\|\le\sigma_1\|\mathbf x\|$ (so $\sigma_1$ is the largest stretch); and the **condition number** $\sigma_1/\sigma_n$ measures how sensitive $A\mathbf x=\mathbf b$ is to errors.`,
    terms: [
      ['Singular values', r`$\sigma_i=\sqrt{\lambda_i(A^{\mathsf T}A)}$, listed in decreasing order.`],
      ['Left/right singular vectors', r`Columns of $U$ and $V$; $A\mathbf v_i=\sigma_i\mathbf u_i$.`],
      ['Condition number', r`$\sigma_{\max}/\sigma_{\min}$; large means ill-conditioned.`],
      ['Pseudoinverse', r`$A^+=V\Sigma^+U^{\mathsf T}$; gives the minimum-length least-squares solution.`],
    ],
    math: [[r`A\mathbf v_i=\sigma_i\mathbf u_i,\qquad A^{\mathsf T}\mathbf u_i=\sigma_i\mathbf v_i`, 'Each right singular vector is sent to a stretched left singular vector.']],
    example: {
      title: 'Singular values by hand',
      q: r`Find the singular values of $A=\begin{bmatrix}3&0\\4&5\end{bmatrix}$.`,
      a: r`$A^{\mathsf T}A=\begin{bmatrix}25&20\\20&25\end{bmatrix}$, eigenvalues $45$ and $5$. So $\sigma_1=\sqrt{45}=3\sqrt5\approx6.71$, $\sigma_2=\sqrt5\approx2.24$. Check: $\sigma_1\sigma_2=15=|\det A|$ ✓.`,
    },
    pitfall: ['Singular values are the absolute values of the eigenvalues.', r`Only for symmetric (normal) matrices. For $\begin{bmatrix}1&1\\0&1\end{bmatrix}$ both eigenvalues are 1, but the singular values are about 1.618 and 0.618.`],
    extension: ['The pseudoinverse', r`$A^+=V\Sigma^+U^{\mathsf T}$ (invert the non-zero $\sigma_i$) gives the least-squares solution of smallest length even when $A^{\mathsf T}A$ is singular. It is what numerical least-squares routines effectively compute.`],
    checks: [
      { p: r`$A^{\mathsf T}A$ has eigenvalues 16, 9, 0. What is $\sigma_1$?`, hint: 'Square root.', num: 4, tol: 0, why: r`$\sqrt{16}=4$.` },
      { p: r`What is $\operatorname{rank}A$?`, hint: 'Count non-zero singular values.', num: 2, tol: 0, why: r`$\sigma=4,3,0$.` },
    ],
    qs: [
      mc('concept', 'Which matrices have an SVD?', [
        ['Every real matrix, of any shape', 'Correct.'],
        ['Only square matrices', 'Rectangular matrices have SVDs too.'],
        ['Only symmetric matrices', 'Symmetric ones have the spectral theorem; all have SVDs.'],
        ['Only invertible matrices', 'Singular ones just have some σ = 0.'],
      ], 'SVD is universal.', 'Existence', 1),
      nq('application', r`Singular values of $\begin{bmatrix}0&-2\\3&0\end{bmatrix}$: give $\sigma_1$.`, 3, 0, r`$A^{\mathsf T}A=\operatorname{diag}(9,4)$, so $\sigma=3,2$.`, 'Computing singular values'),
      nq('application', r`A $4\times4$ matrix has singular values $10, 5, 1, 0.01$. What is its condition number?`, 1000, 0.5, r`$10/0.01=1000$.`, 'Condition number'),
      mc('application', 'The unit circle is mapped by A to an ellipse with semi-axes 6 and 2. Which is true?', [
        ['σ₁ = 6, σ₂ = 2 and |det A| = 12', 'Correct.'],
        ['The eigenvalues are 6 and 2', 'Only if A is symmetric (positive semidefinite).'],
        ['A is orthogonal', 'Orthogonal maps keep the circle.'],
        ['rank A = 1', 'Both axes are non-zero.'],
      ], 'Ellipse axes = singular values.', 'Geometric SVD'),
      mc('transfer', 'A recommendation engine factors the user × film rating matrix with the SVD. What do the top singular vectors typically capture?', [
        ['Dominant “taste” patterns: combinations of films that tend to be rated together, and how strongly each user follows them', 'Correct: latent factors.'],
        ['The highest-rated individual film', 'Singular vectors are patterns, not single items.'],
        ['Random noise', 'Noise lives mostly in the small singular values.'],
        ['The number of users', 'No.'],
      ], 'Leading singular vectors = main patterns.', 'Latent factors'),
      mc('interpretation', 'Solving Ax = b, an engineer finds the condition number of A is 10¹⁰ and the data b are known to 6 significant figures. What should they report?', [
        ['The computed solution may have essentially no correct digits; reformulate, regularise or get better data', 'Correct: relative error can be amplified by up to 10¹⁰.'],
        ['The answer is accurate to 6 figures', 'Ill-conditioning destroys that.'],
        ['The matrix is singular', 'Large but finite condition number means nearly singular.'],
        ['Condition number does not matter in double precision', 'It matters enormously.'],
      ], 'Error amplification ≈ condition number.', 'Conditioning', 3),
    ],
  },
  {
    id: 'la-u8-8-4',
    title: 'Low-Rank Approximation',
    core: r`The SVD writes any matrix as a sum of rank-one pieces, ordered by importance:
$$A=\sigma_1\mathbf u_1\mathbf v_1^{\mathsf T}+\sigma_2\mathbf u_2\mathbf v_2^{\mathsf T}+\dots+\sigma_r\mathbf u_r\mathbf v_r^{\mathsf T}.$$
Keeping only the first $k$ terms gives $A_k$.

**Eckart–Young theorem**: $A_k$ is the **best** approximation of $A$ by a matrix of rank at most $k$, both in the spectral norm ($\|A-A_k\|_2=\sigma_{k+1}$) and the Frobenius norm ($\|A-A_k\|_F^2=\sigma_{k+1}^2+\dots+\sigma_r^2$).

So the fraction of the total “energy” $\sum\sigma_i^2$ kept by $A_k$ is $\dfrac{\sigma_1^2+\dots+\sigma_k^2}{\sigma_1^2+\dots+\sigma_r^2}$.

**Storage**: an $m\times n$ matrix needs $mn$ numbers; $A_k$ needs only $k(m+n+1)$. A $1000\times1000$ greyscale image with $k=50$ needs about 10% of the storage and often looks nearly identical, because natural images have rapidly decaying singular values.

Uses: image compression, noise reduction (small $\sigma$’s are often noise), latent semantic analysis of documents, and completing missing entries in recommender systems.`,
    terms: [
      ['Rank-k approximation', r`$A_k=\sum_{i\le k}\sigma_i\mathbf u_i\mathbf v_i^{\mathsf T}$.`],
      ['Eckart–Young theorem', r`$A_k$ is the closest rank-$k$ matrix to $A$.`],
      ['Frobenius norm', r`$\|A\|_F=\sqrt{\sum a_{ij}^2}=\sqrt{\sum\sigma_i^2}$.`],
    ],
    math: [[r`\|A-A_k\|_2=\sigma_{k+1}`, 'The first discarded singular value is the error.']],
    example: {
      title: 'How much to keep',
      q: r`A matrix has singular values $8, 4, 2, 1$. What fraction of $\|A\|_F^2$ does $A_2$ keep, and what is $\|A-A_2\|_2$?`,
      a: r`$\sum\sigma^2=64+16+4+1=85$. $A_2$ keeps $80/85\approx94.1\%$. The spectral-norm error is $\sigma_3=2$.`,
    },
    pitfall: ['To approximate a matrix with rank k, keep its k largest entries.', 'Entry-wise truncation can destroy structure and does not give rank k. Truncating the SVD is optimal.'],
    extension: ['Randomised SVD', r`For matrices with millions of rows, randomised algorithms multiply $A$ by a few random vectors to capture its range, then compute an exact SVD of a small matrix. They give near-optimal $A_k$ at a fraction of the cost.`],
    checks: [
      { p: r`Storage for a rank-10 approximation of a $200\times300$ matrix: $k(m+n+1)=?$`, hint: '10 × 501.', num: 5010, tol: 0, why: r`$10\cdot501=5010$ versus $60{,}000$.` },
      { p: r`Singular values $5,3,1$. What is $\|A-A_1\|_2$?`, hint: r`$\sigma_2$.`, num: 3, tol: 0, why: 'The first discarded singular value.' },
    ],
    qs: [
      mc('concept', 'By Eckart–Young, the best rank-k approximation of A is obtained by…', [
        ['keeping the k largest singular values and their singular vectors', 'Correct.'],
        ['keeping the first k rows', 'Not optimal.'],
        ['keeping the k largest entries', 'Not rank k in general.'],
        ['keeping the k smallest singular values', 'Those carry the least.'],
      ], 'Truncated SVD.', 'Eckart–Young', 1),
      nq('application', r`Singular values $6,3,2$. Fraction of $\|A\|_F^2$ kept by $A_1$, to 3 d.p.`, 0.735, 0.002, r`$36/(36+9+4)=36/49\approx0.735$.`, 'Energy fraction'),
      nq('application', r`Same singular values: $\|A-A_1\|_F=?$`, 3.606, 0.002, r`$\sqrt{9+4}=\sqrt{13}\approx3.606$.`, 'Frobenius error'),
      mc('application', 'A photo’s singular values drop sharply after the 30th. What does that suggest?', [
        ['A rank-30 approximation will look almost the same while saving much storage', 'Correct.'],
        ['The photo has 30 pixels', 'No.'],
        ['The photo is corrupted', 'Fast decay is typical of natural images.'],
        ['Compression will not work', 'It will work very well.'],
      ], 'Decay of σ = compressibility.', 'Image compression'),
      mc('transfer', 'A neuroscientist records 200 neurons over 10,000 time points. The 200 × 10,000 activity matrix is well approximated by rank 5. What is a reasonable interpretation?', [
        ['Population activity is dominated by about five shared patterns (a low-dimensional neural manifold)', 'Correct.'],
        ['Only five neurons were active', 'Each pattern can involve all neurons.'],
        ['The recording failed', 'Low rank is a common, meaningful finding.'],
        ['Time does not matter', 'The time courses are the right singular vectors.'],
      ], 'Low rank = few latent signals.', 'Low-dimensional structure'),
      mc('interpretation', 'Denoising by truncated SVD removes the components with small singular values. When could this throw away real signal?', [
        ['When a genuine but weak pattern has a singular value comparable to the noise level', 'Correct: truncation cannot tell weak signal from noise.'],
        ['Never; small singular values are always noise', 'Not always.'],
        ['Only when the matrix is square', 'Shape is irrelevant.'],
        ['When the largest singular value is kept', 'Keeping it is fine.'],
      ], 'Choosing k is a judgement.', 'Limits of truncation', 3),
    ],
  },
  {
    id: 'la-u8-8-5',
    title: 'Principal Component Analysis',
    core: r`**Principal component analysis (PCA)** finds the directions in which a data set varies most.

Put $N$ observations of $p$ variables as rows of a matrix and **centre** each column (subtract its mean): call it $X$ ($N\times p$). The **sample covariance matrix** is
$$S=\frac1{N-1}X^{\mathsf T}X,$$
a symmetric positive semidefinite $p\times p$ matrix. Its orthonormal eigenvectors $\mathbf w_1,\mathbf w_2,\dots$ (eigenvalues $\lambda_1\ge\lambda_2\ge\dots\ge0$) are the **principal components**:
- $\mathbf w_1$ is the unit direction maximising the variance of the projected data $X\mathbf w$ (a quadratic-form maximum, topic 8.2); that variance is $\lambda_1$.
- $\mathbf w_2$ maximises variance among directions orthogonal to $\mathbf w_1$, and so on.

The **proportion of variance explained** by the first $k$ components is $(\lambda_1+\dots+\lambda_k)/\operatorname{tr}S$. A **scree plot** of the $\lambda_i$ helps choose $k$. The **scores** $X\mathbf w_j$ give each observation’s coordinates in the new axes.

In practice PCA is computed from the SVD of $X$: $X=U\Sigma V^{\mathsf T}$, the principal components are the columns of $V$ and $\lambda_i=\sigma_i^2/(N-1)$. Standardise variables (divide by their SDs) when they are in different units, or the largest-unit variable dominates.`,
    terms: [
      ['Principal component', 'An eigenvector of the covariance matrix; a direction of maximal remaining variance.'],
      ['Centring', 'Subtracting each variable’s mean so the data cloud is centred at 0.'],
      ['Explained variance', r`$\lambda_j/\sum\lambda_i$, the share of total variance along component $j$.`],
      ['Scores', 'Coordinates of the observations along the principal components.'],
    ],
    math: [[r`\max_{\|\mathbf w\|=1}\operatorname{Var}(X\mathbf w)=\max_{\|\mathbf w\|=1}\mathbf w^{\mathsf T}S\mathbf w=\lambda_1`, 'PCA is a quadratic-form optimisation.']],
    example: {
      title: 'Reading a covariance matrix',
      q: r`Two standardised exam scores have covariance matrix $S=\begin{bmatrix}1&0.8\\0.8&1\end{bmatrix}$. Find the principal components and the variance explained by the first.`,
      a: r`Eigenvalues $1.8$ and $0.2$, eigenvectors $\tfrac1{\sqrt2}(1,1)$ and $\tfrac1{\sqrt2}(1,-1)$. PC1 is an “overall ability” average; PC2 contrasts the two exams. PC1 explains $1.8/2=90\%$ of the variance.`,
    },
    pitfall: ['PCA finds the variables that matter most.', 'It finds directions (combinations of variables) of greatest variance. High variance is not the same as importance for a particular outcome, and PCA ignores any response variable.'],
    extension: ['Beyond linear PCA', r`If data lie on a curved surface, linear PCA needs many components. Kernel PCA, autoencoders and t-SNE/UMAP find non-linear low-dimensional structure, though PCA remains the first, interpretable step in genomics, neuroscience and finance.`],
    checks: [
      { p: r`Covariance eigenvalues are $6,3,1$. Fraction of variance explained by PC1?`, hint: 'Divide by the trace.', num: 0.6, tol: 0.001, why: r`$6/10=0.6$.` },
      { p: r`How many components are needed to explain at least 85% of that variance?`, hint: 'Cumulative: 60%, 90%, 100%.', num: 2, tol: 0, why: r`$(6+3)/10=90\%$.` },
    ],
    qs: [
      mc('concept', 'The first principal component of a centred data set is…', [
        ['the unit direction along which the projected data have the largest variance', 'Correct.'],
        ['the variable with the largest mean', 'Data are centred; means are 0.'],
        ['the first column of the data', 'No.'],
        ['the direction of smallest variance', 'That is the last component.'],
      ], 'Maximal variance direction.', 'Definition of PC1', 1),
      nq('application', r`Covariance eigenvalues $4, 2.5, 1, 0.5$. Proportion explained by the first two components?`, 0.8125, 0.001, r`$6.5/8=0.8125$.`, 'Cumulative variance'),
      mc('application', 'Why centre the data before PCA?', [
        ['Otherwise the first component tends to point towards the mean rather than along the spread', 'Correct.'],
        ['To make all variables positive', 'Centring creates negatives.'],
        ['To reduce the number of variables', 'Centring keeps all variables.'],
        ['It is optional and changes nothing', 'Without centring XᵀX is not the covariance.'],
      ], 'Covariance needs centred data.', 'Centring'),
      mc('application', 'A data set has height (cm) and weight (kg) and income (euros). PCA on the raw covariance gives PC1 ≈ the income axis. What is the likely issue?', [
        ['Variables are on very different scales; standardise them (use the correlation matrix)', 'Correct.'],
        ['Income is truly the only thing that varies', 'Scale, not substance, is driving it.'],
        ['PCA cannot handle three variables', 'It can.'],
        ['The data were not centred', 'Centring does not fix scale.'],
      ], 'Standardise mixed units.', 'Scaling'),
      mc('transfer', 'Geneticists run PCA on genotypes of thousands of people from many regions. The first two components, plotted, roughly reproduce a map of Europe. Why can this happen?', [
        ['Genetic similarity decays with geographic distance, so the main directions of variation align with geography', 'Correct.'],
        ['The data contained GPS coordinates', 'They did not need to.'],
        ['PCA always draws maps', 'Only when the variation has that structure.'],
        ['It is a coincidence', 'The pattern is well documented.'],
      ], 'Leading components capture dominant structure.', 'PCA in genetics'),
      mc('interpretation', 'A study reports that PC1 explains 35% of the variance and PC2 explains 12%, then interprets PC2 as “the stress factor”. What caution applies?', [
        ['Components are mathematical directions; naming them is an interpretation that needs outside evidence, and 12% may be a modest signal', 'Correct.'],
        ['PC2 must be noise because it is under 50%', 'Many meaningful components explain little variance.'],
        ['PC2 explains more than PC1', 'It explains less.'],
        ['Components cannot be interpreted at all', 'They can, with care.'],
      ], 'Interpreting components responsibly.', 'Interpreting PCA', 2),
    ],
  },
];
