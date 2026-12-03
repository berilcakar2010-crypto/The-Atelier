import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Functional Analysis Units 1–2: normed, Banach and Hilbert spaces. */
export const faA: NoteSpec[] = [
  {
    id: 'fa-u1-1-1',
    title: 'Normed Spaces and Norms',
    core: r`A **norm** on a real or complex vector space $X$ is a function $\|\cdot\|:X\to[0,\infty)$ with
- $\|x\|=0$ only for $x=0$;
- $\|\lambda x\|=|\lambda|\,\|x\|$;
- the **triangle inequality** $\|x+y\|\le\|x\|+\|y\|$.

Then $d(x,y)=\|x-y\|$ is a distance, so limits and continuity make sense.

**On $\mathbb R^n$.** $\|x\|_1=\sum|x_k|$, $\|x\|_2=\big(\sum|x_k|^2\big)^{1/2}$, $\|x\|_\infty=\max|x_k|$, and generally $\|x\|_p=\big(\sum|x_k|^p\big)^{1/p}$ for $p\ge1$. Their unit balls in $\mathbb R^2$ are a diamond, a disc and a square. For $x=(3,-4)$: $\|x\|_1=7$, $\|x\|_2=5$, $\|x\|_\infty=4$.

**Sequence spaces.** $\ell^p$ is the space of sequences with $\|x\|_p<\infty$; $\ell^\infty$ the bounded sequences.

**Function spaces.** On $C[0,1]$, the **sup norm** $\|f\|_\infty=\max|f|$ measures the largest gap, and $\|f\|_1=\int_0^1|f|$ the average gap. For $f(x)=x-x^2$, $\|f\|_\infty=\frac14$.

For $p<1$ the formula fails the triangle inequality: with $x=(1,0)$, $y=(0,1)$ and $p=\frac12$, $\|x+y\|=4>\|x\|+\|y\|=2$.`,
    terms: [
      ['Norm', 'A length function: zero only at 0, scaling with |λ|, and satisfying the triangle inequality.'],
      ['ℓᵖ norm', r`$\|x\|_p=(\sum|x_k|^p)^{1/p}$.`],
      ['Sup norm', 'The largest absolute value of a function.'],
      ['Unit ball', '{x : ‖x‖ ≤ 1}.'],
      ['Normed space', 'A vector space with a norm.'],
    ],
    math: [
      [r`\|x\|_p=\Big(\sum_k|x_k|^p\Big)^{1/p},\qquad\|x\|_\infty=\max_k|x_k|`, 'ℓᵖ norms.'],
      [r`\|x+y\|\le\|x\|+\|y\|`, 'Triangle inequality.'],
    ],
    example: {
      title: 'Three lengths of one vector',
      q: r`Compute $\|(3,-4)\|_p$ for $p=1,2,\infty$.`,
      a: r`$\|x\|_1=3+4=7$, $\|x\|_2=\sqrt{9+16}=5$, $\|x\|_\infty=4$. In general $\|x\|_\infty\le\|x\|_2\le\|x\|_1$.`,
    },
    pitfall: ['“Any formula (Σ|xₖ|ᵖ)^(1/p) is a norm.”', 'Only for p ≥ 1. For p = 1/2 the vectors (1, 0) and (0, 1) have length 1 each, but their sum has length 4.'],
    extension: ['Taxicab distance', 'In a city laid out in blocks, the walking distance between two corners is the ℓ¹ norm of the difference, not the straight-line ℓ² distance.'],
    checks: [
      { p: r`What is $\|(3,-4)\|_1$?`, hint: 'Add the absolute values.', num: 7, tol: 0, why: r`$3+4=7$.` },
      { p: r`What is $\|(3,-4)\|_\infty$?`, hint: 'The largest absolute value.', num: 4, tol: 0, why: r`$\max(3,4)=4$.` },
    ],
    qs: [
      nq('application', r`What is $\|(1,2,2)\|_2$?`, 3, 0, r`$\sqrt{1+4+4}=3$.`, 'ℓ² norm'),
      nq('application', r`What is the sup norm of $f(x)=x-x^2$ on $[0,1]$?`, 0.25, 1e-9, r`The maximum is at $x=\frac12$: $\frac14$.`, 'Sup norm'),
      nq('application', r`What is $\|2x-1\|_1=\int_0^1|2x-1|\,dx$?`, 0.5, 1e-9, r`Two triangles of area $\frac14$.`, 'L¹ norm'),
      mc('concept', 'Which axiom fails for (|x₁|^(1/2) + |x₂|^(1/2))² on ℝ²?', [
        ['The triangle inequality', 'Correct: (1, 0) + (0, 1) has length 4, more than 1 + 1.'],
        ['Homogeneity', 'It scales correctly by |λ|.'],
        ['Positivity', 'It is zero only at 0.'],
        ['None; it is a norm', 'The triangle inequality fails.'],
      ], 'The ℓᵖ formula is a norm only for p ≥ 1.', 'Norm axioms'),
      mc('transfer', 'A taxi drives 3 blocks east and 4 blocks north on a grid of streets. Which norm gives the driving distance?', [
        ['The ℓ¹ norm: 7 blocks', 'Correct.'],
        ['The ℓ² norm: 5 blocks', 'That is the straight-line distance.'],
        ['The ℓ∞ norm: 4 blocks', 'That is the longer leg only.'],
        ['None of them', 'ℓ¹ fits exactly.'],
      ], 'Grid distance is ℓ¹.', 'ℓ¹ norm'),
      mc('interpretation', 'What does the unit ball of ‖·‖∞ in ℝ² look like?', [
        ['A square with corners (±1, ±1)', 'Correct.'],
        ['A disc', 'That is ℓ².'],
        ['A diamond with corners (±1, 0), (0, ±1)', 'That is ℓ¹.'],
        ['A line segment', 'It is two-dimensional.'],
      ], 'Unit balls show the shape of a norm.', 'Unit balls'),
    ],
  },
  {
    id: 'fa-u1-1-2',
    title: 'Banach Spaces and Completeness',
    core: r`A normed space is **complete**, or a **Banach space**, if every Cauchy sequence converges in it.

**Examples.** $\mathbb R^n$ with any norm; $\ell^p$ for $1\le p\le\infty$; $L^p$ (Riesz–Fischer); $C[0,1]$ with the sup norm, because a uniform limit of continuous functions is continuous.

**Non-examples.**
- $C[0,1]$ with $\|f\|_1=\int|f|$. The ramps $f_n(x)=\min\big(1,\max(0,n(x-\frac12))\big)$ satisfy $\|f_n-\mathbf 1_{[1/2,1]}\|_1=\frac1{2n}$, so they are Cauchy, but their limit is a step function, not continuous.
- Polynomials on $[0,1]$ with the sup norm: the Taylor polynomials of $e^x$ are Cauchy, with limit $e^x$, which is not a polynomial.
- Sequences with finitely many nonzero terms, in the $\ell^2$ norm.

**Series test.** A normed space is complete exactly when every **absolutely convergent** series $\sum\|x_k\|<\infty$ converges. For example $\sum\frac{x^k}{k!}$ has $\sum\|\frac{x^k}{k!}\|_\infty=e-1$ on $[0,1]$, so it converges uniformly.

Completeness is what makes fixed-point iterations, series of operators and limits of approximations land inside the space.`,
    terms: [
      ['Cauchy sequence', 'Terms eventually stay arbitrarily close to each other.'],
      ['Banach space', 'A complete normed space.'],
      ['Absolutely convergent series', 'Σ‖xₖ‖ < ∞.'],
      ['Completion', 'The smallest complete space containing a normed space as a dense subspace.'],
    ],
    math: [
      [r`\|x_n-x_m\|\to0\ \Rightarrow\ \exists x:\ \|x_n-x\|\to0`, 'Completeness.'],
      [r`\sum\|x_k\|<\infty\ \Rightarrow\ \sum x_k\text{ converges}`, 'The series test.'],
    ],
    example: {
      title: 'Ramps approaching a step',
      q: r`For the ramps $f_n$ above, compute $\|f_4-f_8\|_1$.`,
      a: r`$f_8\ge f_4$ everywhere, and $\int(1-f_n)$ over the ramp is $\frac1{2n}$. So $\|f_4-f_8\|_1=\frac18-\frac1{16}=\frac1{16}$. The distances shrink, but the limit is not continuous.`,
    },
    pitfall: ['“A Cauchy sequence of continuous functions has a continuous limit.”', 'Only in the sup norm. In the L¹ norm the ramps fₙ are Cauchy and approach a step.'],
    extension: ['Fixed points', 'Banach’s fixed-point theorem: a contraction with factor q < 1 on a complete space has exactly one fixed point, and iterating reaches it with error at most qⁿ/(1 − q) times the first step. Picard’s proof of existence for differential equations uses it in C[0, T].'],
    checks: [
      { p: r`For the ramps, what is $\|f_{10}-\mathbf 1_{[1/2,1]}\|_1$?`, hint: r`$\frac1{2n}$.`, num: 0.05, tol: 1e-9, why: r`A triangle of base $\frac1{10}$ and height 1.` },
      { p: r`What is $\sum_{k\ge1}\big\|\frac{x^k}{k!}\big\|_\infty$ on $[0,1]$?`, hint: 'Each norm is attained at x = 1.', num: Math.E - 1, tol: 0.001, why: r`$\sum_{k\ge1}\frac1{k!}=e-1\approx1.7183$.` },
    ],
    qs: [
      nq('application', r`What is $\|f_4-f_8\|_1$ for the ramps?`, 0.0625, 1e-9, r`$\frac18-\frac1{16}=\frac1{16}$.`, 'Cauchy sequences'),
      nq('application', r`What is the sup-norm distance on $[0,1]$ between $e^x$ and $1+x+\frac{x^2}2+\frac{x^3}6$?`, Math.E - 8 / 3, 0.0005, r`The remainder is increasing, so the maximum is at $x=1$: $e-\frac83\approx0.0516$.`, 'Sup norm'),
      nq('application', r`What is $\|(1,\frac12,\frac13,\dots)\|_2$?`, Math.PI / Math.sqrt(6), 0.001, r`$\sqrt{\sum\frac1{k^2}}=\frac\pi{\sqrt6}\approx1.2825$.`, 'ℓ²'),
      mc('concept', 'Why does completeness matter in analysis?', [
        ['Limits of Cauchy sequences and sums of absolutely convergent series exist inside the space', 'Correct: approximation schemes need somewhere to converge to.'],
        ['It makes the space finite-dimensional', 'ℓ² is complete and infinite-dimensional.'],
        ['It makes every linear map bounded', 'Not in infinite dimensions.'],
        ['It makes the unit ball compact', 'Not in infinite dimensions.'],
      ], 'Complete spaces contain their limits.', 'Completeness'),
      mc('transfer', 'An iteration x ↦ g(x) on a complete space halves distances (q = 1/2). The first step moves 1 unit. What error bound holds after 10 steps?', [
        ['(1/2)¹⁰/(1 − 1/2) ≈ 0.00195', 'Correct: Banach’s fixed-point estimate.'],
        ['(1/2)¹⁰ ≈ 0.00098', 'The estimate has the extra factor 1/(1 − q).'],
        ['10 × 1/2', 'Errors shrink geometrically.'],
        ['No bound: the iteration may diverge', 'A contraction on a complete space converges.'],
      ], 'Contractions converge geometrically.', 'Fixed points'),
      mc('interpretation', 'Why is C[0, 1] with the norm ∫|f| not a Banach space?', [
        ['Continuous ramps can approach a step function in that norm, and the step is not continuous', 'Correct.'],
        ['Because ∫|f| is not a norm', 'It is a norm on continuous functions.'],
        ['Because C[0, 1] is infinite-dimensional', 'With the sup norm it is complete.'],
        ['Because continuous functions are unbounded', 'On [0, 1] they are bounded.'],
      ], 'Completeness depends on the norm.', 'Completeness'),
    ],
  },
  {
    id: 'fa-u1-1-3',
    title: 'Finite versus Infinite Dimensions',
    core: r`**Finite dimensions.** On $\mathbb R^n$ all norms are **equivalent**: for any two norms there are constants with $c\|x\|\le\|x\|'\le C\|x\|$. For example
$$\|x\|_\infty\le\|x\|_2\le\sqrt n\,\|x\|_\infty,\qquad\|x\|_2\le\|x\|_1\le\sqrt n\,\|x\|_2,$$
with equality for $x=(1,\dots,1)$. Consequences: every finite-dimensional normed space is complete, every linear map from it is bounded, and closed bounded sets are compact (Heine–Borel).

**Infinite dimensions.** The constants above grow with $n$, and in the limit they fail.
- In $\ell^2$, the unit vectors $e_n$ satisfy $\|e_n-e_m\|_2=\sqrt2$ for $n\ne m$, so the closed unit ball contains a sequence with no convergent subsequence: it is **not compact**.
- **Riesz’s lemma** shows this always happens: the closed unit ball of a normed space is compact exactly when the space is finite-dimensional.
- In $C[0,1]$, $\|x^n-x^{2n}\|_\infty=\frac14$ for every $n$ (the maximum of $t-t^2$), so the functions $x^n$ have no uniformly convergent subsequence either.
- Norms can be inequivalent: on $C[0,1]$, $\|f\|_1\le\|f\|_\infty$, but no constant gives the reverse.`,
    terms: [
      ['Equivalent norms', 'Norms bounded by constant multiples of each other.'],
      ['Compact set', 'Every sequence in it has a subsequence converging in it.'],
      ['Riesz’s lemma', 'Gives unit vectors far from any closed proper subspace; implies the unit ball is compact only in finite dimensions.'],
      ['Heine–Borel theorem', 'In ℝⁿ, closed bounded sets are compact.'],
    ],
    math: [
      [r`\|x\|_2\le\|x\|_1\le\sqrt n\,\|x\|_2`, 'Equivalence constants on ℝⁿ.'],
      [r`\|e_n-e_m\|_2=\sqrt2\quad(n\ne m)`, 'No convergent subsequence in ℓ².'],
    ],
    example: {
      title: 'Constants that grow with dimension',
      q: r`For $x=(1,\dots,1)\in\mathbb R^n$, compare $\|x\|_1$ and $\|x\|_2$.`,
      a: r`$\|x\|_1=n$ and $\|x\|_2=\sqrt n$, so the ratio is $\sqrt n$. No single constant works for every $n$, which is why $\ell^1$ and $\ell^2$ are different spaces.`,
    },
    pitfall: ['“Closed and bounded means compact.”', 'Only in finite dimensions. The unit vectors of ℓ² lie in the closed unit ball and stay √2 apart.'],
    extension: ['High-dimensional data', 'In data with thousands of features, the ratio between ℓ¹ and ℓ² lengths can be as large as the square root of the dimension, so the choice of norm changes which points count as close.'],
    checks: [
      { p: r`What is $\|e_1-e_2\|_2$ in $\ell^2$?`, hint: r`$(1,-1,0,\dots)$.`, num: Math.SQRT2, tol: 0.001, why: r`$\sqrt2\approx1.4142$.` },
      { p: r`What is the best constant $C$ with $\|x\|_1\le C\|x\|_2$ on $\mathbb R^4$?`, hint: r`$\sqrt n$.`, num: 2, tol: 0, why: r`$\sqrt4=2$, attained at $(1,1,1,1)$.` },
    ],
    qs: [
      nq('application', r`What is the best constant $C$ with $\|x\|_2\le C\|x\|_\infty$ on $\mathbb R^9$?`, 3, 0, r`$\sqrt9=3$, attained at $(1,\dots,1)$.`, 'Equivalent norms'),
      nq('application', r`What is $\|e_3-e_7\|_\infty$ in $\ell^\infty$?`, 1, 0, r`The largest entry of $(0,0,1,0,0,0,-1,\dots)$ in absolute value.`, 'Unit vectors'),
      nq('application', r`What is $\|x^n-x^{2n}\|_\infty$ on $[0,1]$?`, 0.25, 1e-9, r`With $t=x^n$, the maximum of $t-t^2$ is $\frac14$.`, 'Non-compactness'),
      mc('concept', 'Why is the closed unit ball of ℓ² not compact?', [
        ['The unit vectors eₙ lie in it and are all √2 apart, so no subsequence converges', 'Correct.'],
        ['Because it is not closed', 'It is closed.'],
        ['Because it is unbounded', 'It is bounded by 1.'],
        ['It is compact', 'Only finite-dimensional unit balls are.'],
      ], 'Infinite dimensions leave room to escape.', 'Compactness'),
      mc('transfer', 'A data set has 10,000 features. By what factor can the ℓ¹ length of a data vector exceed its ℓ² length?', [
        ['Up to 100, the square root of the dimension', 'Correct: attained when all features are equal in size.'],
        ['Up to 10,000', 'The bound is √n.'],
        ['At most 2', 'The factor grows with dimension.'],
        ['They are always equal', 'Only for vectors with one nonzero entry.'],
      ], 'Equivalence constants depend on dimension.', 'Equivalent norms'),
      mc('interpretation', 'On a finite-dimensional space, xₙ → x in one norm. What can you say about another norm?', [
        ['xₙ → x in that norm too, since all norms are equivalent', 'Correct.'],
        ['Nothing', 'Equivalence gives convergence.'],
        ['Only if both norms are ℓᵖ norms', 'It holds for all norms.'],
        ['It may converge to a different limit', 'Equivalent norms give the same limits.'],
      ], 'In finite dimensions, convergence does not depend on the norm.', 'Equivalent norms'),
    ],
  },
  {
    id: 'fa-u2-2-1',
    title: 'Inner Products and Orthogonality',
    core: r`An **inner product** on a real vector space is a symmetric bilinear map $\langle x,y\rangle$ with $\langle x,x\rangle>0$ for $x\ne0$ (on complex spaces, conjugate-symmetric and linear in the first slot). It gives a norm $\|x\|=\sqrt{\langle x,x\rangle}$. A complete inner-product space is a **Hilbert space**.

**Examples.** $\langle x,y\rangle=\sum x_ky_k$ on $\ell^2$; $\langle f,g\rangle=\int f\bar g$ on $L^2$. On $L^2[0,1]$, $\langle x,x^2\rangle=\int_0^1x^3dx=\frac14$.

**Geometry.**
- **Cauchy–Schwarz:** $|\langle x,y\rangle|\le\|x\|\,\|y\|$, so angles make sense: $\cos\theta=\frac{\langle x,y\rangle}{\|x\|\|y\|}$. The angle between $1$ and $x$ in $L^2[0,1]$ has $\cos\theta=\frac{1/2}{1\cdot1/\sqrt3}=\frac{\sqrt3}2$, so $\theta=30^\circ$.
- **Orthogonality:** $x\perp y$ if $\langle x,y\rangle=0$; then **Pythagoras** $\|x+y\|^2=\|x\|^2+\|y\|^2$. On $[-\pi,\pi]$, $\sin x\perp\cos x$.
- **Parallelogram law:** $\|x+y\|^2+\|x-y\|^2=2\|x\|^2+2\|y\|^2$. A norm comes from an inner product exactly when this law holds. In $\ell^1$ it fails: for $x=e_1$, $y=e_2$ the left side is $8$ and the right side $4$.`,
    terms: [
      ['Inner product', 'A positive symmetric (or Hermitian) bilinear form.'],
      ['Hilbert space', 'A complete inner-product space.'],
      ['Cauchy–Schwarz inequality', '|⟨x, y⟩| ≤ ‖x‖‖y‖.'],
      ['Orthogonal', '⟨x, y⟩ = 0.'],
      ['Parallelogram law', '‖x + y‖² + ‖x − y‖² = 2‖x‖² + 2‖y‖².'],
    ],
    math: [
      [r`|\langle x,y\rangle|\le\|x\|\,\|y\|`, 'Cauchy–Schwarz.'],
      [r`\|x+y\|^2+\|x-y\|^2=2\|x\|^2+2\|y\|^2`, 'Parallelogram law.'],
    ],
    example: {
      title: 'The angle between two functions',
      q: r`Find the angle between $1$ and $x$ in $L^2[0,1]$.`,
      a: r`$\langle1,x\rangle=\frac12$, $\|1\|=1$, $\|x\|=\frac1{\sqrt3}$. So $\cos\theta=\frac{\sqrt3}2$ and $\theta=30^\circ$: the functions are far from orthogonal.`,
    },
    pitfall: ['“Every norm comes from an inner product.”', 'Only norms satisfying the parallelogram law. ℓ¹, ℓ∞ and the sup norm do not, so they have no angles.'],
    extension: ['Correlation', 'The correlation coefficient of two data sets is the cosine of the angle between their centred data vectors. Uncorrelated means orthogonal.'],
    checks: [
      { p: r`What is $\langle(1,2,3),(4,-5,6)\rangle$?`, hint: 'Multiply and add.', num: 12, tol: 0, why: r`$4-10+18=12$.` },
      { p: r`In $\ell^2$, with $x=e_1$ and $y=e_2$, what is $\|x+y\|^2+\|x-y\|^2$?`, hint: 'Both vectors have length √2.', num: 4, tol: 0, why: r`$2+2=4=2\|x\|^2+2\|y\|^2$.` },
    ],
    qs: [
      nq('application', r`What is $\langle x,x^2\rangle$ in $L^2[0,1]$?`, 0.25, 1e-9, r`$\int_0^1x^3dx=\frac14$.`, 'Inner products'),
      nq('application', r`What is the cosine of the angle between $1$ and $x$ in $L^2[0,1]$?`, Math.sqrt(3) / 2, 0.001, r`$\frac{1/2}{1/\sqrt3}=\frac{\sqrt3}2\approx0.8660$.`, 'Angles'),
      nq('application', r`In $\ell^1$, with $x=e_1$ and $y=e_2$, what is $\|x+y\|_1^2+\|x-y\|_1^2$?`, 8, 0, r`$2^2+2^2=8\ne4$, so $\ell^1$ is not an inner-product space.`, 'Parallelogram law'),
      mc('concept', 'What does the parallelogram law decide?', [
        ['Whether a norm comes from an inner product', 'Correct: the law holds exactly for inner-product norms.'],
        ['Whether a space is complete', 'Completeness is separate.'],
        ['Whether two vectors are orthogonal', 'That is ⟨x, y⟩ = 0.'],
        ['Whether a space is finite-dimensional', 'ℓ² satisfies it and is infinite-dimensional.'],
      ], 'The law characterises inner-product norms.', 'Parallelogram law'),
      mc('transfer', 'Two centred data vectors have correlation 0. What does that mean geometrically?', [
        ['They are orthogonal in ℝⁿ', 'Correct: correlation is the cosine of the angle.'],
        ['They are equal', 'Equal vectors have correlation 1.'],
        ['One of them is zero', 'Both can be nonzero.'],
        ['They are parallel', 'Parallel vectors have correlation ±1.'],
      ], 'Correlation is a cosine.', 'Angles'),
      mc('interpretation', r`On $[-\pi,\pi]$, $\int\sin x\cos x\,dx=0$. What does this say?`, [
        ['sin and cos are orthogonal in L²[−π, π]', 'Correct: the integral is their inner product.'],
        ['sin and cos are equal', 'They differ.'],
        ['sin x cos x = 0 everywhere', 'Only its integral vanishes.'],
        ['sin has norm 0', 'Its norm is √π.'],
      ], 'Integrals of products are inner products.', 'Orthogonality'),
    ],
  },
  {
    id: 'fa-u2-2-2',
    title: 'Orthogonal Projections',
    core: r`**Projection theorem.** If $M$ is a closed subspace of a Hilbert space $H$ and $x\in H$, there is exactly one closest point $Px\in M$, and it is characterised by
$$x-Px\perp M.$$
The map $P$ is linear, $P^2=P$, $\|P\|\le1$, and $H=M\oplus M^\perp$. Completeness and closedness are both needed: they guarantee that a minimising sequence converges inside $M$.

**Formula.** If $e_1,\dots,e_n$ is an orthonormal basis of $M$, then $Px=\sum_k\langle x,e_k\rangle e_k$. For a non-orthonormal spanning set, either apply **Gram–Schmidt** first or solve the **normal equations** $\langle x-Px,v_j\rangle=0$.

**Best approximation.** In $L^2[0,1]$, the best constant approximation to $x$ is its mean $\frac12$. The best approximation to $x^2$ from $\operatorname{span}\{1,x\}$ is
$$Px^2=x-\tfrac16,$$
since $x^2-x+\frac16$ is orthogonal to both $1$ and $x$. The error is $\|x^2-x+\frac16\|_2=\frac1{\sqrt{180}}\approx0.0745$.

**Least squares.** Fitting a line to data minimises the $\ell^2$ distance to a subspace of $\mathbb R^n$: regression is an orthogonal projection.`,
    terms: [
      ['Orthogonal projection', 'The map sending x to the closest point of a closed subspace.'],
      ['Orthogonal complement', 'M⊥ = {y : ⟨y, m⟩ = 0 for all m ∈ M}.'],
      ['Normal equations', 'The conditions ⟨x − Px, vⱼ⟩ = 0 that determine Px.'],
      ['Gram–Schmidt process', 'Turns a linearly independent list into an orthonormal one with the same span.'],
    ],
    math: [
      [r`Px=\sum_k\langle x,e_k\rangle e_k,\qquad x-Px\perp M`, 'Projection onto a closed subspace.'],
      [r`\|x\|^2=\|Px\|^2+\|x-Px\|^2`, 'Pythagoras for the projection.'],
    ],
    example: {
      title: 'Best line for a parabola',
      q: r`Find the best approximation to $x^2$ in $L^2[0,1]$ by $a+bx$.`,
      a: r`The normal equations $\langle x^2-a-bx,1\rangle=0$ and $\langle x^2-a-bx,x\rangle=0$ read $\frac13=a+\frac b2$ and $\frac14=\frac a2+\frac b3$. So $b=1$, $a=-\frac16$: the best line is $x-\frac16$.`,
    },
    pitfall: ['“The best approximation from span{v₁, v₂} is ⟨x, v₁⟩v₁ + ⟨x, v₂⟩v₂ for any v₁, v₂.”', 'Only for an orthonormal pair. For 1 and x on [0, 1], which are not orthogonal, solve the normal equations or apply Gram–Schmidt first.'],
    extension: ['Regression', 'Least-squares regression projects the vector of observations onto the subspace spanned by the predictors. The residuals are orthogonal to every predictor, which is why they sum to zero when a constant is included.'],
    checks: [
      { p: r`In $\mathbb R^2$, what is the distance from $(3,4)$ to the line $\operatorname{span}\{(1,0)\}$?`, hint: 'The projection is (3, 0).', num: 4, tol: 0, why: r`$\|(0,4)\|=4$.` },
      { p: r`Project $(1,2,3)$ onto $\operatorname{span}\{(1,1,1)\}$. What is the coefficient $c$ in $c(1,1,1)$?`, hint: r`$\frac{\langle x,v\rangle}{\langle v,v\rangle}$.`, num: 2, tol: 0, why: r`$\frac63=2$.` },
    ],
    qs: [
      nq('application', r`What is the best constant approximation to $x$ in $L^2[0,1]$?`, 0.5, 1e-9, r`The mean, $\int_0^1x\,dx=\frac12$.`, 'Projections'),
      nq('application', r`What is the $L^2[0,1]$ distance from $x^2$ to $\operatorname{span}\{1,x\}$?`, 1 / Math.sqrt(180), 0.0005, r`$\|x^2-x+\frac16\|_2=\frac1{\sqrt{180}}\approx0.0745$.`, 'Best approximation'),
      nq('application', r`The best approximation to $x^2$ from $\operatorname{span}\{1,x\}$ is $p(x)=x-\frac16$. What is $p(1)$?`, 5 / 6, 0.001, r`$1-\frac16=\frac56\approx0.8333$.`, 'Best approximation'),
      mc('concept', 'Why does the projection theorem need M to be closed?', [
        ['A minimising sequence in M converges, and its limit must still lie in M', 'Correct: completeness gives a limit, closedness keeps it in M.'],
        ['Because open subspaces have no projections', 'Proper subspaces are never open.'],
        ['To make P linear', 'Linearity follows once the closest point exists.'],
        ['It does not need it', 'For a dense non-closed subspace no closest point exists for points outside it.'],
      ], 'Closest points need limits.', 'Projection theorem'),
      mc('transfer', 'In least-squares regression with an intercept, why do the residuals sum to 0?', [
        ['The residual vector is orthogonal to the constant vector (1, …, 1)', 'Correct.'],
        ['Because the data are centred', 'It holds for any data with an intercept.'],
        ['Because the fit is exact', 'Residuals are usually nonzero.'],
        ['By coincidence', 'It is forced by orthogonality.'],
      ], 'Residuals are orthogonal to the predictors.', 'Least squares'),
      mc('interpretation', 'What does x − Px ⊥ M say?', [
        ['The error of the best approximation is perpendicular to every element of M', 'Correct.'],
        ['x is perpendicular to M', 'Only the error is.'],
        ['Px = 0', 'Only if x ⊥ M.'],
        ['M is one-dimensional', 'It holds for any closed subspace.'],
      ], 'Best approximation means orthogonal error.', 'Projection theorem'),
    ],
  },
  {
    id: 'fa-u2-2-3',
    title: 'Orthonormal Bases and Fourier Series',
    core: r`An orthonormal family $(e_k)$ in a Hilbert space $H$ satisfies **Bessel’s inequality** $\sum_k|\langle x,e_k\rangle|^2\le\|x\|^2$. It is an **orthonormal basis** if its span is dense; then
$$x=\sum_k\langle x,e_k\rangle e_k\qquad\text{and}\qquad\|x\|^2=\sum_k|\langle x,e_k\rangle|^2\quad\text{(Parseval)}.$$
Every Hilbert space has an orthonormal basis. In infinite dimensions this is not a basis in the algebraic sense: the sums are infinite, converging in norm.

**Fourier series.** On $L^2[-\pi,\pi]$ the functions $\frac1{\sqrt{2\pi}}$, $\frac{\cos kx}{\sqrt\pi}$, $\frac{\sin kx}{\sqrt\pi}$ form an orthonormal basis. In the usual normalisation $f\sim\frac{a_0}2+\sum(a_k\cos kx+b_k\sin kx)$ with $b_k=\frac1\pi\int_{-\pi}^\pi f(x)\sin kx\,dx$, Parseval reads
$$\frac1\pi\int_{-\pi}^\pi|f|^2=\frac{a_0^2}2+\sum_k(a_k^2+b_k^2).$$

**Example.** For $f(x)=x$, $b_k=\frac{2(-1)^{k+1}}k$ and $a_k=0$. Since $\frac1\pi\int x^2=\frac{2\pi^2}3$, Parseval gives $\sum\frac4{k^2}=\frac{2\pi^2}3$, that is, $\sum\frac1{k^2}=\frac{\pi^2}6$.`,
    terms: [
      ['Orthonormal family', 'Unit vectors that are pairwise orthogonal.'],
      ['Orthonormal basis', 'An orthonormal family with dense span.'],
      ['Bessel’s inequality', 'Σ|⟨x, eₖ⟩|² ≤ ‖x‖².'],
      ['Parseval’s identity', 'Equality in Bessel for an orthonormal basis.'],
      ['Fourier coefficient', '⟨x, eₖ⟩.'],
    ],
    math: [
      [r`\sum_k|\langle x,e_k\rangle|^2\le\|x\|^2`, 'Bessel.'],
      [r`\|x\|^2=\sum_k|\langle x,e_k\rangle|^2`, 'Parseval, for an orthonormal basis.'],
    ],
    example: {
      title: 'Energy in the first terms',
      q: r`For $f(x)=x$ on $[-\pi,\pi]$, how much of $\frac1\pi\|f\|^2=\frac{2\pi^2}3\approx6.580$ do the first three sine terms carry?`,
      a: r`$b_1^2+b_2^2+b_3^2=4\big(1+\frac14+\frac19\big)\approx5.444$, about 83%. Bessel says partial sums never exceed the total; Parseval says they reach it in the limit.`,
    },
    pitfall: ['“An orthonormal basis of ℓ² lets every vector be written as a finite combination.”', 'Only as a convergent infinite series. A basis in the algebraic (finite-combination) sense of an infinite-dimensional Banach space is uncountable.'],
    extension: ['Compression', 'Audio and image compression keep the largest coefficients in a suitable orthonormal basis. By Parseval, the squared error is exactly the sum of the squares of the discarded coefficients.'],
    checks: [
      { p: r`What is $\int_{-\pi}^\pi x^2\,dx$?`, hint: r`$\frac{2\pi^3}3$.`, num: (2 * Math.PI ** 3) / 3, tol: 0.001, why: r`$\approx20.671$.` },
      { p: r`What is $b_1$ for $f(x)=x$ on $[-\pi,\pi]$?`, hint: r`$\frac1\pi\int x\sin x\,dx$.`, num: 2, tol: 1e-9, why: r`$\int_{-\pi}^\pi x\sin x\,dx=2\pi$.` },
    ],
    qs: [
      nq('application', r`What is $b_3$ for $f(x)=x$ on $[-\pi,\pi]$?`, 2 / 3, 0.001, r`$\frac{2(-1)^4}3=\frac23$.`, 'Fourier coefficients'),
      nq('application', r`What is $\sum_{k\ge1}b_k^2$ for $f(x)=x$?`, (2 * Math.PI ** 2) / 3, 0.001, r`By Parseval, $\frac1\pi\int x^2=\frac{2\pi^2}3\approx6.580$.`, 'Parseval'),
      nq('application', r`What is $b_1^2+b_2^2+b_3^2$ for $f(x)=x$?`, 4 * (1 + 1 / 4 + 1 / 9), 0.001, r`$4\cdot\frac{49}{36}\approx5.444$.`, 'Bessel'),
      mc('concept', 'What separates Parseval’s identity from Bessel’s inequality?', [
        ['Parseval needs the orthonormal family to be a basis (complete); Bessel holds for any orthonormal family', 'Correct.'],
        ['Parseval holds only in finite dimensions', 'It holds for any orthonormal basis.'],
        ['Bessel is an equality', 'It is an inequality.'],
        ['They are the same statement', 'Equality needs completeness of the family.'],
      ], 'Completeness of the family turns ≤ into =.', 'Parseval'),
      mc('transfer', 'A signal is compressed by dropping coefficients in an orthonormal basis whose squares sum to 0.3. What is the squared error?', [
        ['0.3', 'Correct: by Parseval the error energy equals the discarded energy.'],
        ['√0.3', 'That is the error itself, not its square.'],
        ['0', 'Dropped coefficients cause error.'],
        ['It depends on the basis', 'For any orthonormal basis it is 0.3.'],
      ], 'Parseval measures the error.', 'Compression'),
      mc('interpretation', 'The trigonometric system is orthonormal and complete in L²[−π, π]. What does completeness add?', [
        ['Every square-integrable function is the L² limit of its Fourier partial sums', 'Correct.'],
        ['Fourier series converge at every point', 'Pointwise convergence can fail.'],
        ['Only continuous functions have Fourier series', 'Every L² function does.'],
        ['The coefficients are all nonzero', 'Many vanish, as aₖ for odd functions.'],
      ], 'Norm convergence, not pointwise.', 'Orthonormal bases'),
    ],
  },
];
