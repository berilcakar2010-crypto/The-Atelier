import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Functional Analysis Units 3–4: bounded operators and the big theorems. */
export const faB: NoteSpec[] = [
  {
    id: 'fa-u3-3-1',
    title: 'Bounded Operators and Operator Norms',
    core: r`A linear map $T:X\to Y$ between normed spaces is **bounded** if $\|Tx\|\le C\|x\|$ for some $C$. The smallest such $C$ is the **operator norm**
$$\|T\|=\sup_{\|x\|\le1}\|Tx\|.$$
For linear maps, bounded $\Leftrightarrow$ continuous $\Leftrightarrow$ continuous at 0. The bounded operators $\mathcal B(X,Y)$ form a normed space, complete when $Y$ is, and $\|ST\|\le\|S\|\,\|T\|$.

**Matrices.** With $\|\cdot\|_\infty$ on both sides, $\|A\|$ is the largest absolute row sum; with $\|\cdot\|_1$, the largest absolute column sum; with $\|\cdot\|_2$, the largest **singular value**, which for a symmetric matrix is the largest $|\lambda|$. For $A=\begin{pmatrix}1&-2\\3&4\end{pmatrix}$ the row and column versions give 7 and 6.

**Operators on function spaces.**
- Multiplication $M_gf=gf$ on $L^2$: $\|M_g\|=\|g\|_\infty$.
- The **Volterra operator** $Vf(x)=\int_0^xf$ on $L^2[0,1]$ is bounded with $\|V\|=\frac2\pi$.
- Differentiation is **unbounded** on $C^1[0,1]$ with the sup norm: $f_n=\sin nx$ has $\|f_n\|_\infty\le1$ but $\|f_n'\|_\infty=n$ for $n\ge2$.`,
    terms: [
      ['Bounded operator', 'A linear map with ‖Tx‖ ≤ C‖x‖.'],
      ['Operator norm', 'The largest stretch factor sup ‖Tx‖ over the unit ball.'],
      ['Singular value', 'A square root of an eigenvalue of AᵀA.'],
      ['Volterra operator', 'Integration from 0 to x.'],
      ['Multiplication operator', 'f ↦ gf.'],
    ],
    math: [
      [r`\|T\|=\sup_{\|x\|\le1}\|Tx\|,\qquad\|ST\|\le\|S\|\|T\|`, 'Operator norm.'],
      [r`\|A\|_{\infty\to\infty}=\max_i\sum_j|a_{ij}|`, 'Row-sum norm.'],
    ],
    example: {
      title: 'How much a shear stretches',
      q: r`Find $\|T\|_2$ for $T=\begin{pmatrix}1&1.5\\0&1\end{pmatrix}$.`,
      a: r`The singular values of $\begin{pmatrix}1&t\\0&1\end{pmatrix}$ are $\frac{\sqrt{t^2+4}\pm t}2$. With $t=1.5$, $\sqrt{6.25}=2.5$, so $\|T\|=\frac{2.5+1.5}2=2$, although both eigenvalues are 1.`,
    },
    pitfall: ['“The norm of a matrix is its largest eigenvalue.”', 'Only for normal (for example symmetric) matrices. A shear has eigenvalues 1 and 1 but norm larger than 1.'],
    extension: ['Error amplification', 'When solving Ax = b, a perturbation of b by δ changes x by at most ‖A⁻¹‖δ. Engineers combine this with ‖A‖ into the condition number ‖A‖‖A⁻¹‖.'],
    checks: [
      { p: r`What is $\|\operatorname{diag}(3,-5)\|_2$?`, hint: 'Largest |entry| on the diagonal.', num: 5, tol: 0, why: r`$|-5|=5$.` },
      { p: r`What is the row-sum norm of $\begin{pmatrix}1&-2\\3&4\end{pmatrix}$?`, hint: 'Add absolute values along each row.', num: 7, tol: 0, why: r`Rows give 3 and 7.` },
    ],
    qs: [
      nq('application', r`What is the column-sum norm of $\begin{pmatrix}1&-2\\3&4\end{pmatrix}$?`, 6, 0, r`Columns give 4 and 6.`, 'Matrix norms'),
      nq('application', r`What is $\Big\|\begin{pmatrix}2&1\\1&2\end{pmatrix}\Big\|_2$?`, 3, 1e-9, r`Symmetric with eigenvalues 1 and 3.`, 'Matrix norms'),
      nq('application', r`What is $\|M_g\|$ on $L^2[0,1]$ for $g(x)=x^2+1$?`, 2, 1e-9, r`$\|g\|_\infty=2$.`, 'Multiplication operators'),
      mc('concept', 'Why is differentiation unbounded on C¹[0, 1] with the sup norm?', [
        ['sin(nx) has sup norm at most 1 but derivative with sup norm n, so no constant bounds the stretch', 'Correct.'],
        ['Because derivatives can be discontinuous', 'On C¹ they are continuous.'],
        ['Because it is not linear', 'It is linear.'],
        ['It is bounded', 'The example shows it is not.'],
      ], 'Unbounded means no single stretch factor.', 'Unbounded operators'),
      mc('transfer', 'A linear system Ax = b has ‖A⁻¹‖ = 1000, and b is known to within 0.001. How far off can x be?', [
        ['Up to 1, since ‖δx‖ ≤ ‖A⁻¹‖‖δb‖', 'Correct.'],
        ['At most 0.001', 'A⁻¹ can amplify the error.'],
        ['At most 10⁻⁶', 'Errors are multiplied, not divided.'],
        ['There is no bound', 'The operator norm gives one.'],
      ], 'The operator norm bounds amplification.', 'Operator norms'),
      mc('interpretation', 'For a linear map between normed spaces, what does “bounded” mean?', [
        ['It is continuous: small inputs give small outputs, uniformly', 'Correct: bounded and continuous are the same for linear maps.'],
        ['Its values are bounded on the whole space', 'Only the zero map has bounded range.'],
        ['Its domain is bounded', 'Domains are whole vector spaces.'],
        ['It is invertible', 'Unrelated.'],
      ], 'Bounded = continuous for linear maps.', 'Bounded operators'),
    ],
  },
  {
    id: 'fa-u3-3-2',
    title: 'Dual Spaces and the Riesz Representation Theorem',
    core: r`The **dual space** $X^*$ is the space of bounded linear functionals $\varphi:X\to\mathbb R$ (or $\mathbb C$), with $\|\varphi\|=\sup_{\|x\|\le1}|\varphi(x)|$. It is always a Banach space.

**Sequence and function spaces.** For $1\le p<\infty$ and $\frac1p+\frac1q=1$, every functional on $\ell^p$ has the form $\varphi(x)=\sum x_ky_k$ with $y\in\ell^q$ and $\|\varphi\|=\|y\|_q$: $(\ell^p)^*=\ell^q$, and likewise $(L^p)^*=L^q$. On $\mathbb R^2$ with $\|\cdot\|_\infty$, the functional $3x_1-4x_2$ has norm $|3|+|-4|=7$.

**Riesz representation theorem.** On a Hilbert space $H$, every bounded functional is an inner product: there is a unique $y\in H$ with
$$\varphi(x)=\langle x,y\rangle\quad\text{for all }x,\qquad\|\varphi\|=\|y\|.$$
So $H^*$ is $H$ itself. For example $\varphi(f)=\int_0^1f(x)\,x\,dx$ on $L^2[0,1]$ is represented by $y(x)=x$, and $\|\varphi\|=\|x\|_2=\frac1{\sqrt3}$.

**Point evaluation** $f\mapsto f(\frac12)$ is a bounded functional on $C[0,1]$ (norm 1), but it is not even defined on $L^2[0,1]$, whose elements are only defined almost everywhere.`,
    terms: [
      ['Linear functional', 'A linear map to the scalars.'],
      ['Dual space', 'The bounded linear functionals, with the operator norm.'],
      ['Conjugate exponent', 'q with 1/p + 1/q = 1.'],
      ['Riesz representation theorem', 'Every bounded functional on a Hilbert space is x ↦ ⟨x, y⟩.'],
    ],
    math: [
      [r`(\ell^p)^*=\ell^q,\qquad\tfrac1p+\tfrac1q=1`, 'Duals of ℓᵖ, 1 ≤ p < ∞.'],
      [r`\varphi(x)=\langle x,y\rangle,\qquad\|\varphi\|=\|y\|`, 'Riesz representation.'],
    ],
    example: {
      title: 'The norm of an averaging functional',
      q: r`Find the norm of $\varphi(f)=\int_0^1f(x)(1+x)\,dx$ on $L^2[0,1]$.`,
      a: r`By Riesz, $\varphi$ is represented by $y=1+x$, so $\|\varphi\|=\|1+x\|_2=\sqrt{\int_0^1(1+x)^2dx}=\sqrt{\frac73}\approx1.528$. Cauchy–Schwarz shows the bound is attained at $f=y/\|y\|$.`,
    },
    pitfall: ['“The dual of ℓ∞ is ℓ¹.”', 'ℓ¹ sits inside (ℓ∞)*, but the dual is strictly larger; the clean duality (ℓᵖ)* = ℓ^q needs p < ∞.'],
    extension: ['Measurements as functionals', 'In physics and signal processing, a linear measurement of a field or signal, such as a weighted average from a sensor, is a bounded functional. On L², Riesz says each such measurement is an inner product with a fixed weight function.'],
    checks: [
      { p: r`What is the norm of $\varphi(x)=3x_1-4x_2$ on $\mathbb R^2$ with $\|\cdot\|_2$?`, hint: 'Riesz: the representing vector is (3, −4).', num: 5, tol: 0, why: r`$\|(3,-4)\|_2=5$.` },
      { p: r`What is the norm of the same functional on $\mathbb R^2$ with $\|\cdot\|_\infty$?`, hint: 'The dual norm of ℓ∞ is ℓ¹.', num: 7, tol: 0, why: r`$3+4=7$, attained at $x=(1,-1)$.` },
    ],
    qs: [
      nq('application', r`What is the norm of $\varphi(f)=\int_0^1f(x)\,x\,dx$ on $L^2[0,1]$?`, 1 / Math.sqrt(3), 0.001, r`$\|x\|_2=\frac1{\sqrt3}\approx0.5774$.`, 'Riesz'),
      nq('application', r`What is the norm of $\varphi(x)=x_1+2x_2-3x_3$ on $\mathbb R^3$ with $\|\cdot\|_1$?`, 3, 0, r`The dual norm is $\max|y_k|=3$.`, 'Dual norms'),
      nq('application', r`What is the norm of $\varphi(f)=\int_0^1f(x)(1+x)\,dx$ on $L^2[0,1]$?`, Math.sqrt(7 / 3), 0.001, r`$\sqrt{\frac73}\approx1.5275$.`, 'Riesz'),
      mc('concept', 'What does the Riesz representation theorem say?', [
        ['Every bounded linear functional on a Hilbert space is the inner product with one fixed vector, of the same norm', 'Correct.'],
        ['Every functional on a Banach space is an inner product', 'Banach spaces need not have inner products.'],
        ['Every linear functional is bounded', 'Not in infinite dimensions.'],
        ['The dual of ℓ¹ is ℓ¹', 'It is ℓ∞.'],
      ], 'H* = H.', 'Riesz'),
      mc('transfer', 'A sensor reports ∫ s(t) w(t) dt for a signal s ∈ L². What is the largest reading over signals of energy ‖s‖₂ = 1?', [
        ['‖w‖₂, reached when s is proportional to w', 'Correct: the norm of the functional is the norm of its representer.'],
        ['∫ w', 'That is the reading for s = 1 only.'],
        ['max |w|', 'That is the dual norm for L¹ signals.'],
        ['Unbounded', 'The functional is bounded by Cauchy–Schwarz.'],
      ], 'Riesz gives the norm.', 'Riesz'),
      mc('interpretation', 'Why is f ↦ f(1/2) not a bounded functional on L²[0, 1]?', [
        ['Elements of L² are defined only almost everywhere, and functions with tiny L² norm can be huge at 1/2', 'Correct.'],
        ['Because it is not linear', 'It is linear where defined.'],
        ['Because L² is not complete', 'It is complete.'],
        ['It is bounded with norm 1', 'That holds on C[0, 1], not L².'],
      ], 'Norms decide which functionals are continuous.', 'Dual spaces'),
    ],
  },
  {
    id: 'fa-u3-3-3',
    title: 'Adjoints',
    core: r`For a bounded operator $T$ on a Hilbert space $H$, the **adjoint** $T^*$ is the unique bounded operator with
$$\langle Tx,y\rangle=\langle x,T^*y\rangle\quad\text{for all }x,y.$$
It exists by the Riesz representation theorem (fix $y$; $x\mapsto\langle Tx,y\rangle$ is a bounded functional).

**Properties.** $(ST)^*=T^*S^*$, $T^{**}=T$, $\|T^*\|=\|T\|$, and the **C*-identity** $\|T^*T\|=\|T\|^2$. Also $\ker T^*=(\operatorname{range}T)^\perp$.

**Examples.**
- Matrices: $T^*$ is the conjugate transpose.
- The right shift $S(x_1,x_2,\dots)=(0,x_1,x_2,\dots)$ on $\ell^2$ has adjoint the left shift $S^*(x_1,x_2,\dots)=(x_2,x_3,\dots)$. Then $S^*S=I$ but $SS^*\ne I$: $S$ is an isometry that is not onto.
- The Volterra operator $Vf(x)=\int_0^xf$ has $V^*f(x)=\int_x^1f$, by swapping the order of integration over the triangle $0\le t\le x\le1$.

**Self-adjoint** operators ($T=T^*$), such as real symmetric matrices and multiplication by a real function, satisfy $\langle Tx,x\rangle\in\mathbb R$. In quantum mechanics, observables are self-adjoint.`,
    terms: [
      ['Adjoint', 'T* with ⟨Tx, y⟩ = ⟨x, T*y⟩.'],
      ['Self-adjoint', 'T = T*.'],
      ['Isometry', '‖Tx‖ = ‖x‖ for all x.'],
      ['Unitary', 'An isometry onto H; T*T = TT* = I.'],
      ['C*-identity', '‖T*T‖ = ‖T‖².'],
    ],
    math: [
      [r`\langle Tx,y\rangle=\langle x,T^*y\rangle`, 'Definition of the adjoint.'],
      [r`\|T^*T\|=\|T\|^2,\qquad\ker T^*=(\operatorname{range}T)^\perp`, 'Two key identities.'],
    ],
    example: {
      title: 'The adjoint of integration',
      q: r`Check $\langle V1,1\rangle=\langle1,V^*1\rangle$ on $L^2[0,1]$.`,
      a: r`$V1(x)=x$, so $\langle V1,1\rangle=\int_0^1x\,dx=\frac12$. $V^*1(x)=\int_x^11=1-x$, so $\langle1,V^*1\rangle=\int_0^1(1-x)\,dx=\frac12$.`,
    },
    pitfall: ['“If S*S = I then S is invertible.”', 'In infinite dimensions S*S = I only makes S an isometry. The right shift satisfies it but misses e₁, so SS* ≠ I.'],
    extension: ['Observables', 'In quantum mechanics a measurable quantity is a self-adjoint operator A, and ⟨Aψ, ψ⟩ is its expected value in the state ψ. Self-adjointness is what makes that expected value real.'],
    checks: [
      { p: r`For $T=\begin{pmatrix}1&2\\3&4\end{pmatrix}$, what is the $(1,2)$ entry of $T^*$?`, hint: 'Transpose.', num: 3, tol: 0, why: r`$(T^*)_{12}=T_{21}=3$.` },
      { p: r`What is $\|T^*T\|$ for $T=\operatorname{diag}(2,3)$?`, hint: r`$\|T\|^2$.`, num: 9, tol: 0, why: r`$T^*T=\operatorname{diag}(4,9)$.` },
    ],
    qs: [
      nq('application', r`What is $\langle V1,1\rangle$ on $L^2[0,1]$?`, 0.5, 1e-9, r`$\int_0^1x\,dx=\frac12$.`, 'Volterra adjoint'),
      nq('application', r`What is the trace of $T^*T$ for $T=\begin{pmatrix}1&2\\3&4\end{pmatrix}$?`, 30, 0, r`The sum of squares of the entries: $1+4+9+16$.`, 'Adjoints'),
      nq('application', r`For the left shift $S^*$ on $\ell^2$ and $x=(1,2,3,0,\dots)$, what is $\|S^*x\|^2$?`, 13, 0, r`$S^*x=(2,3,0,\dots)$, so $4+9=13$.`, 'Shifts'),
      mc('concept', 'Why is the right shift S on ℓ² not unitary even though S*S = I?', [
        ['Its range misses e₁, so SS* ≠ I', 'Correct: an isometry that is not onto.'],
        ['Because ‖S‖ > 1', '‖S‖ = 1.'],
        ['Because S* = S', 'S* is the left shift.'],
        ['It is unitary', 'It is not onto.'],
      ], 'Isometry versus unitary.', 'Shifts'),
      mc('transfer', 'Why must quantum observables be self-adjoint?', [
        ['So that expected values ⟨Aψ, ψ⟩ are real numbers', 'Correct.'],
        ['So that they are bounded', 'Many observables are unbounded.'],
        ['So that they commute with each other', 'Position and momentum do not commute.'],
        ['So that they are invertible', 'Not required.'],
      ], 'Self-adjoint means real expectations.', 'Self-adjoint'),
      mc('interpretation', 'What does ker T* = (range T)⊥ say?', [
        ['A vector is killed by T* exactly when it is orthogonal to everything T can produce', 'Correct.'],
        ['T and T* have the same kernel', 'Not in general: the shift has trivial kernel and S* does not.'],
        ['T is injective', 'Unrelated.'],
        ['range T is closed', 'It need not be.'],
      ], 'Kernels and ranges are linked through orthogonality.', 'Adjoints'),
    ],
  },
  {
    id: 'fa-u4-4-1',
    title: 'Hahn–Banach Theorem',
    core: r`**Hahn–Banach theorem (normed version).** If $M$ is a subspace of a normed space $X$ and $\varphi:M\to\mathbb R$ is bounded, there is an extension $\Phi\in X^*$ with $\Phi|_M=\varphi$ and $\|\Phi\|=\|\varphi\|$.

The proof extends one dimension at a time, choosing $\Phi(x_0)$ in an interval that keeps the bound, and then uses Zorn’s lemma to reach the whole space.

**Consequences.**
- For every $x\ne0$ there is $\Phi\in X^*$ with $\|\Phi\|=1$ and $\Phi(x)=\|x\|$ (a **norming functional**), so $\|x\|=\max_{\|\Phi\|\le1}|\Phi(x)|$, and $X^*$ separates points.
- **Separation:** disjoint convex sets, one open, are separated by a closed hyperplane $\{\Phi=c\}$.

**Uniqueness can fail.** On $M=\operatorname{span}\{(1,1)\}\subset\mathbb R^2$ let $\varphi(t,t)=t$. Extensions have the form $\Phi(x)=ax_1+(1-a)x_2$.
- With $\|\cdot\|_1$: $\|\varphi\|=\frac12$, and $\|\Phi\|=\max(|a|,|1-a|)=\frac12$ forces $a=\frac12$: one extension.
- With $\|\cdot\|_\infty$: $\|\varphi\|=1$, and $\|\Phi\|=|a|+|1-a|=1$ for every $a\in[0,1]$: infinitely many.

In a Hilbert space the norm-preserving extension is always unique: it is $x\mapsto\langle Px,y\rangle$ for the Riesz vector $y\in\overline M$.`,
    terms: [
      ['Extension', 'A functional on X agreeing with a given one on M.'],
      ['Norming functional', 'Φ with ‖Φ‖ = 1 and Φ(x) = ‖x‖.'],
      ['Separating hyperplane', 'A level set {Φ = c} with two sets on opposite sides.'],
      ['Zorn’s lemma', 'A form of the axiom of choice used to reach the whole space.'],
    ],
    math: [
      [r`\Phi|_M=\varphi,\qquad\|\Phi\|_{X^*}=\|\varphi\|_{M^*}`, 'Norm-preserving extension.'],
      [r`\|x\|=\max_{\|\Phi\|\le1}|\Phi(x)|`, 'Norms from functionals.'],
    ],
    example: {
      title: 'A norming functional in ℓ¹',
      q: r`Find $\Phi$ with $\|\Phi\|=1$ and $\Phi(x)=\|x\|_1$ for $x=(3,-4)\in(\mathbb R^2,\|\cdot\|_1)$.`,
      a: r`Take $\Phi(y)=y_1-y_2$, the signs of $x$. Its dual ($\ell^\infty$) norm is $\max(1,1)=1$, and $\Phi(x)=3+4=7=\|x\|_1$.`,
    },
    pitfall: ['“The Hahn–Banach extension is unique.”', 'Not in general: on (ℝ², ‖·‖∞) every Φ = a x₁ + (1 − a)x₂ with 0 ≤ a ≤ 1 extends φ(t, t) = t with the same norm.'],
    extension: ['Separating hyperplanes', 'A linear classifier separates two convex clouds of data by a hyperplane, and supporting prices in economics separate what a market can produce from what consumers prefer. Both are geometric forms of Hahn–Banach in finite dimensions.'],
    checks: [
      { p: r`With $\|\cdot\|_1$ on $\mathbb R^2$, what is $\|\varphi\|$ for $\varphi(t,t)=t$ on $\operatorname{span}\{(1,1)\}$?`, hint: r`$\|(t,t)\|_1=2|t|$.`, num: 0.5, tol: 1e-9, why: r`$\frac{|t|}{2|t|}=\frac12$.` },
      { p: r`With $\|\cdot\|_\infty$, what is $\|\varphi\|$?`, hint: r`$\|(t,t)\|_\infty=|t|$.`, num: 1, tol: 0, why: r`$\frac{|t|}{|t|}=1$.` },
    ],
    qs: [
      nq('application', r`In $\ell^2$, the norming functional of $x=(3,4)$ is $y\mapsto\langle y,x/5\rangle$. What is its value at $x$?`, 5, 0, r`$\frac{9+16}5=5=\|x\|_2$.`, 'Norming functionals'),
      nq('application', r`In $(\mathbb R^2,\|\cdot\|_1)$, what value does the norming functional $y_1-y_2$ give at $x=(3,-4)$?`, 7, 0, r`$3+4=7$.`, 'Norming functionals'),
      nq('application', r`With $\|\cdot\|_1$, how many norm-preserving extensions does $\varphi(t,t)=t$ have?`, 1, 0, r`$\max(|a|,|1-a|)=\frac12$ forces $a=\frac12$.`, 'Uniqueness'),
      mc('concept', 'What does Hahn–Banach guarantee about the dual space X*?', [
        ['It has enough functionals to separate points and to compute every norm', 'Correct: for each x there is Φ with ‖Φ‖ = 1 and Φ(x) = ‖x‖.'],
        ['It equals X', 'Only for Hilbert spaces, by Riesz.'],
        ['It is finite-dimensional', 'Not in general.'],
        ['Every functional is continuous', 'Hahn–Banach is about extending bounded ones.'],
      ], 'Duals are rich.', 'Hahn–Banach'),
      mc('transfer', 'A linear classifier separates two convex clouds of data points. Which theorem is this a finite-dimensional case of?', [
        ['The geometric (separation) form of Hahn–Banach', 'Correct.'],
        ['The open mapping theorem', 'Unrelated.'],
        ['The spectral theorem', 'Unrelated.'],
        ['The Riesz–Fischer theorem', 'Unrelated.'],
      ], 'Separation of convex sets.', 'Separation'),
      mc('interpretation', 'Why can norm-preserving extensions be non-unique in (ℝ², ‖·‖∞) but not in ℓ²?', [
        ['The ℓ∞ unit ball has flat sides and corners, so many functionals touch it at the same point; the round ℓ² ball has one tangent at each point', 'Correct.'],
        ['Because ℓ∞ is not complete', 'ℝ² is complete in every norm.'],
        ['Because ℓ² is infinite-dimensional', 'Here both are ℝ².'],
        ['They are unique in both', 'The ℓ∞ example has infinitely many.'],
      ], 'Shape of the ball decides uniqueness.', 'Uniqueness'),
    ],
  },
  {
    id: 'fa-u4-4-2',
    title: 'Baire Category and Uniform Boundedness',
    core: r`**Baire category theorem.** A complete metric space is not a countable union of **nowhere dense** sets (sets whose closure has empty interior). Equivalently, a countable intersection of dense open sets is dense. So $\mathbb R$ is not a countable union of points, though $\mathbb Q$ is.

**Uniform boundedness principle (Banach–Steinhaus).** Let $X$ be a Banach space and $(T_\alpha)$ bounded operators from $X$ to a normed space. If $\sup_\alpha\|T_\alpha x\|<\infty$ for every $x$, then $\sup_\alpha\|T_\alpha\|<\infty$. Pointwise bounds become a uniform bound.

**Completeness is essential.** On the sequences with finitely many nonzero terms (not complete), $\varphi_n(x)=nx_n$ is bounded at each $x$ (eventually 0), yet $\|\varphi_n\|=n$. On $\ell^2$ the same functionals are not pointwise bounded: at $x=(1,\frac12,\frac13,\dots)$, $\varphi_n(x)=1$ for all $n$ is fine, but at $x=(\frac1{k^{0.6}})$, $\varphi_n(x)=n^{0.4}\to\infty$.

**Fourier series.** The partial sum $S_nf(0)$ is a functional on $C[-\pi,\pi]$ with norm the **Lebesgue constant**
$$L_n=\frac1{2\pi}\int_{-\pi}^\pi\Big|1+2\sum_{k=1}^n\cos kt\Big|\,dt,$$
which grows like $\frac4{\pi^2}\ln n$. Since $L_n\to\infty$, uniform boundedness says some continuous function has Fourier series diverging at 0.`,
    terms: [
      ['Nowhere dense set', 'A set whose closure contains no open ball.'],
      ['Baire category theorem', 'A complete metric space is not a countable union of nowhere dense sets.'],
      ['Uniform boundedness principle', 'Pointwise bounded families of operators on a Banach space are norm bounded.'],
      ['Lebesgue constant', 'The norm of the n-th Fourier partial-sum functional at a point.'],
    ],
    math: [
      [r`\sup_\alpha\|T_\alpha x\|<\infty\ \forall x\ \Rightarrow\ \sup_\alpha\|T_\alpha\|<\infty`, 'Uniform boundedness.'],
      [r`L_n=\frac1{2\pi}\int_{-\pi}^\pi|D_n(t)|\,dt\sim\frac4{\pi^2}\ln n`, 'Lebesgue constants.'],
    ],
    example: {
      title: 'The first Lebesgue constant',
      q: r`Compute $L_1=\frac1{2\pi}\int_{-\pi}^\pi|1+2\cos t|\,dt$.`,
      a: r`$1+2\cos t$ changes sign at $t=\pm\frac{2\pi}3$. Splitting there, $\int_0^\pi|1+2\cos t|=\big(\frac{2\pi}3+\sqrt3\big)+\big(\sqrt3-\frac\pi3\big)=\frac\pi3+2\sqrt3$, so $L_1=\frac1\pi\big(\frac\pi3+2\sqrt3\big)\approx1.436$.`,
    },
    pitfall: ['“Pointwise bounded families of functionals are always uniformly bounded.”', 'Only on a complete space. On finitely supported sequences, φₙ(x) = n xₙ is bounded at each x with ‖φₙ‖ = n.'],
    extension: ['Quadrature rules', 'A sequence of quadrature rules converges for every continuous function exactly when it converges for polynomials and the sums of the absolute weights stay bounded. The “only if” half is uniform boundedness; it explains why high-order equally spaced Newton–Cotes rules are unreliable.'],
    checks: [
      { p: r`What is $\|\varphi_5\|$ for $\varphi_n(x)=nx_n$ on $\ell^2$?`, hint: r`Test on $e_5$.`, num: 5, tol: 0, why: r`$|\varphi_5(x)|=5|x_5|\le5\|x\|_2$, with equality at $e_5$.` },
      { p: r`What is $\varphi_7(x)$ for $x=(1,\frac12,\frac13,\dots)$?`, hint: r`$7\cdot\frac17$.`, num: 1, tol: 0, why: r`$\varphi_n(x)=n\cdot\frac1n=1$ for every $n$.` },
    ],
    qs: [
      nq('application', r`What is the Lebesgue constant $L_1$?`, 1 / 3 + (2 * Math.sqrt(3)) / Math.PI, 0.001, r`$\frac13+\frac{2\sqrt3}\pi\approx1.436$.`, 'Lebesgue constants'),
      nq('application', r`On $\ell^1$, what is the norm of $\varphi_n(x)=x_1+\dots+x_n$?`, 1, 0, r`The dual norm is $\max|y_k|=1$.`, 'Dual norms'),
      nq('application', r`What is the constant $c$ in $L_n\sim c\ln n$?`, 4 / Math.PI ** 2, 0.001, r`$c=\frac4{\pi^2}\approx0.4053$.`, 'Lebesgue constants'),
      mc('concept', 'Why does the uniform boundedness principle need a complete domain?', [
        ['The proof uses Baire: the sets {x : sup‖Tₐx‖ ≤ n} cover X, so one has interior only if X is complete', 'Correct; the finitely supported sequences give a counterexample.'],
        ['Because operators on incomplete spaces are unbounded', 'Each φₙ is bounded.'],
        ['To make the target complete', 'The target can be any normed space.'],
        ['It does not need it', 'φₙ(x) = n xₙ on finitely supported sequences is a counterexample.'],
      ], 'Baire needs completeness.', 'Uniform boundedness'),
      mc('transfer', 'Why are equally spaced Newton–Cotes rules of high order unreliable for all continuous integrands?', [
        ['Their absolute weights sum to an unbounded quantity, so by uniform boundedness some continuous function makes them diverge', 'Correct.'],
        ['Because polynomials are integrated wrongly', 'They integrate polynomials of their degree exactly.'],
        ['Because rounding errors vanish', 'Rounding is a separate issue.'],
        ['They always converge', 'Not for every continuous function.'],
      ], 'Bounded weights are necessary.', 'Uniform boundedness'),
      mc('interpretation', 'Lₙ → ∞. What does uniform boundedness conclude?', [
        ['Some continuous function has Fourier partial sums at 0 that are unbounded, so its Fourier series diverges there', 'Correct.'],
        ['Every continuous function has a divergent Fourier series', 'Most do converge.'],
        ['Fourier series converge in L²', 'True but unrelated.'],
        ['The Lebesgue constants are bounded', 'They grow like log n.'],
      ], 'Unbounded norms force a bad point.', 'Fourier series'),
    ],
  },
  {
    id: 'fa-u4-4-3',
    title: 'Open Mapping and Closed Graph Theorems',
    core: r`**Open mapping theorem.** A bounded linear map from a Banach space **onto** a Banach space maps open sets to open sets. Concretely, $T(B_1)\supseteq B_r$ for some $r>0$.

**Bounded inverse theorem.** A bounded linear **bijection** between Banach spaces has a bounded inverse. For a matrix, $\|T^{-1}\|=1/\sigma_{\min}$, and the largest ball inside $T(B_1)$ has radius $\sigma_{\min}$; for $\operatorname{diag}(3,5)$ it is $3$.

**Closed graph theorem.** A linear map between Banach spaces whose graph $\{(x,Tx)\}$ is closed is bounded. In practice: to prove $T$ bounded, it is enough to show that $x_n\to x$ and $Tx_n\to y$ imply $y=Tx$.

**Where the hypotheses fail.**
- $T=\operatorname{diag}(1,\frac12,\frac13,\dots)$ on $\ell^2$ is bounded and injective, but $\|T^{-1}e_n\|=n$: the inverse is unbounded. The theorem is not contradicted because $T$ is not onto (its range is dense but not closed).
- The identity from $(C[0,1],\|\cdot\|_\infty)$ to $(C[0,1],\|\cdot\|_1)$ is a bounded bijection with unbounded inverse, because the target is not complete.
- Two complete norms with $\|x\|\le C\|x\|'$ are automatically equivalent.`,
    terms: [
      ['Open map', 'Sends open sets to open sets.'],
      ['Bounded inverse theorem', 'A bounded bijection between Banach spaces has a bounded inverse.'],
      ['Graph', 'The set {(x, Tx)} in X × Y.'],
      ['Closed graph theorem', 'Closed graph implies bounded, between Banach spaces.'],
    ],
    math: [
      [r`T\text{ onto}\ \Rightarrow\ T(B_1)\supseteq B_r\ \text{for some }r>0`, 'Open mapping.'],
      [r`\|T^{-1}\|=\frac1{\sigma_{\min}(T)}`, 'Inverse norm of a matrix.'],
    ],
    example: {
      title: 'A bounded inverse for a matrix',
      q: r`Find $\|T^{-1}\|_2$ for $T=\begin{pmatrix}2&1\\0&1\end{pmatrix}$.`,
      a: r`$T^\top T=\begin{pmatrix}4&2\\2&2\end{pmatrix}$ has eigenvalues $3\pm\sqrt5$, so $\sigma_{\min}=\sqrt{3-\sqrt5}\approx0.874$ and $\|T^{-1}\|\approx1.144$.`,
    },
    pitfall: ['“A bounded injective operator with dense range has a bounded inverse.”', 'diag(1/n) on ℓ² is a counterexample: the theorem needs the map to be onto, and the spaces complete.'],
    extension: ['Well-posed problems', 'Hadamard called a problem well posed if solutions exist, are unique and depend continuously on the data. For a bounded linear problem between Banach spaces, the bounded inverse theorem says the third condition follows from the first two.'],
    checks: [
      { p: r`What is $\|T^{-1}\|$ for $T=\operatorname{diag}(2,4,8)$?`, hint: 'Invert the diagonal.', num: 0.5, tol: 1e-9, why: r`$T^{-1}=\operatorname{diag}(\frac12,\frac14,\frac18)$.` },
      { p: r`For $T=\operatorname{diag}(1,\frac12,\frac13,\dots)$, what is $\|T^{-1}e_{10}\|$?`, hint: r`$T^{-1}e_n=ne_n$.`, num: 10, tol: 0, why: r`So $T^{-1}$ is unbounded.` },
    ],
    qs: [
      nq('application', r`What is $\|T^{-1}\|_2$ for $T=\begin{pmatrix}2&1\\0&1\end{pmatrix}$?`, 1 / Math.sqrt(3 - Math.sqrt(5)), 0.001, r`$\frac1{\sqrt{3-\sqrt5}}\approx1.1441$.`, 'Bounded inverse'),
      nq('application', r`$T=2I$ on a Banach space. What is the largest $r$ with $T(B_1)\supseteq B_r$?`, 2, 0, r`$T(B_1)=B_2$.`, 'Open mapping'),
      nq('application', r`$T=\operatorname{diag}(3,5)$ on $\mathbb R^2$ with $\|\cdot\|_2$. What is the largest $r$ with $T(B_1)\supseteq B_r$?`, 3, 0, r`The image is an ellipse with semi-axes 3 and 5.`, 'Open mapping'),
      mc('concept', 'What does the bounded inverse theorem say?', [
        ['A bounded linear bijection between Banach spaces automatically has a bounded inverse', 'Correct.'],
        ['Every injective operator has a bounded inverse', 'diag(1/n) is a counterexample.'],
        ['Inverses of bounded operators are always bounded', 'Only with completeness and surjectivity.'],
        ['Bounded operators are invertible', 'Most are not.'],
      ], 'Completeness gives continuity of inverses for free.', 'Bounded inverse'),
      mc('transfer', 'A boundary-value problem defines a bounded linear map between Banach spaces with existence and uniqueness of solutions. What does the bounded inverse theorem add?', [
        ['Solutions depend continuously on the data, so the problem is well posed', 'Correct.'],
        ['Solutions are smooth', 'Regularity is a separate question.'],
        ['Solutions can be written in closed form', 'No.'],
        ['Nothing', 'It gives continuous dependence.'],
      ], 'Well-posedness for free.', 'Open mapping'),
      mc('interpretation', 'diag(1, 1/2, 1/3, …) on ℓ² is bounded and injective, but its inverse is unbounded. Why is there no contradiction?', [
        ['It is not onto ℓ²: its range is dense but not closed', 'Correct.'],
        ['ℓ² is not complete', 'It is.'],
        ['The operator is unbounded', 'Its norm is 1.'],
        ['There is a contradiction', 'The theorem’s surjectivity hypothesis fails.'],
      ], 'Check surjectivity.', 'Bounded inverse'),
    ],
  },
];
