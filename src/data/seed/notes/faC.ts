import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Functional Analysis Unit 5: spectral theory. */
export const faC: NoteSpec[] = [
  {
    id: 'fa-u5-5-1',
    title: 'Spectrum of an Operator',
    core: r`For a bounded operator $T$ on a complex Banach space, the **spectrum** is
$$\sigma(T)=\{\lambda\in\mathbb C:\ T-\lambda I\text{ has no bounded inverse}\}.$$
It is a nonempty compact set containing the eigenvalues, but in infinite dimensions it can contain much more.

**Neumann series.** If $\|T\|<1$ then $I-T$ is invertible with $(I-T)^{-1}=\sum_{n\ge0}T^n$ and $\|(I-T)^{-1}\|\le\frac1{1-\|T\|}$. Hence $\sigma(T)$ lies in the disc $|\lambda|\le\|T\|$.

**Spectral radius.** $r(T)=\max\{|\lambda|:\lambda\in\sigma(T)\}=\lim_n\|T^n\|^{1/n}$ (Gelfand’s formula), and $r(T)\le\|T\|$. For $N=\begin{pmatrix}0&1\\0&0\end{pmatrix}$, $r(N)=0$ but $\|N\|=1$. For $T=\begin{pmatrix}1&1\\0&1\end{pmatrix}$, $\|T^{10}\|^{1/10}\approx1.26$, creeping down to $r(T)=1$.

**Infinite-dimensional examples.**
- Multiplication by $x$ on $L^2[0,1]$: $\sigma=[0,1]$, but there are **no eigenvalues** ($xf=\lambda f$ forces $f=0$ a.e.).
- The right shift on $\ell^2$: no eigenvalues, and $\sigma$ is the closed unit disc.`,
    terms: [
      ['Spectrum', 'The λ for which T − λI has no bounded inverse.'],
      ['Eigenvalue', 'λ with Tx = λx for some x ≠ 0.'],
      ['Spectral radius', 'The largest |λ| in the spectrum.'],
      ['Neumann series', '(I − T)⁻¹ = Σ Tⁿ when ‖T‖ < 1.'],
      ['Gelfand’s formula', 'r(T) = lim ‖Tⁿ‖^(1/n).'],
    ],
    math: [
      [r`(I-T)^{-1}=\sum_{n\ge0}T^n\quad(\|T\|<1)`, 'Neumann series.'],
      [r`r(T)=\lim_{n\to\infty}\|T^n\|^{1/n}\le\|T\|`, 'Gelfand’s formula.'],
    ],
    example: {
      title: 'A spectrum with no eigenvalues',
      q: r`Find the spectrum of $(Mf)(x)=xf(x)$ on $L^2[0,1]$.`,
      a: r`For $\lambda\notin[0,1]$, $(M-\lambda)^{-1}$ is multiplication by $\frac1{x-\lambda}$, which is bounded. For $\lambda\in[0,1]$, $\frac1{x-\lambda}$ is unbounded, so $M-\lambda$ has no bounded inverse. So $\sigma(M)=[0,1]$, yet $M$ has no eigenvalues.`,
    },
    pitfall: ['“The spectrum is the set of eigenvalues.”', 'Only in finite dimensions. Multiplication by x on L²[0, 1] has spectrum [0, 1] and no eigenvalues.'],
    extension: ['Iterative solvers', 'An iteration xₖ₊₁ = Txₖ + b converges for every start exactly when the spectral radius of T is below 1. Jacobi and Gauss–Seidel methods for linear systems are judged by this number.'],
    checks: [
      { p: r`What is the largest eigenvalue of $\begin{pmatrix}2&1\\1&2\end{pmatrix}$?`, hint: 'Try (1, 1).', num: 3, tol: 0, why: r`Eigenvalues 1 and 3.` },
      { p: r`What is the spectral radius of $\begin{pmatrix}0&1\\0&0\end{pmatrix}$?`, hint: 'Its square is 0.', num: 0, tol: 0, why: r`Nilpotent: $\sigma=\{0\}$.` },
    ],
    qs: [
      nq('application', r`What is $\Big\|\begin{pmatrix}0&1\\0&0\end{pmatrix}\Big\|_2$?`, 1, 0, r`It maps $e_2$ to $e_1$; the norm is 1 although $r=0$.`, 'Spectral radius'),
      nq('application', r`For $T=\begin{pmatrix}1&1\\0&1\end{pmatrix}$, what is $\|T^{10}\|_2^{1/10}$?`, ((Math.sqrt(104) + 10) / 2) ** 0.1, 0.001, r`$T^{10}=\begin{pmatrix}1&10\\0&1\end{pmatrix}$ has norm $\frac{10+\sqrt{104}}2\approx10.10$, and $10.10^{0.1}\approx1.260$.`, 'Gelfand’s formula'),
      nq('application', r`For $T=\operatorname{diag}(0.5,0.2)$, what is $\|(I-T)^{-1}\|_2$?`, 2, 1e-9, r`$(I-T)^{-1}=\operatorname{diag}(2,1.25)$.`, 'Neumann series'),
      mc('concept', 'How can an operator have points in its spectrum that are not eigenvalues?', [
        ['In infinite dimensions T − λI can be injective without having a bounded inverse, as for multiplication by x', 'Correct.'],
        ['It cannot', 'Multiplication by x is a counterexample.'],
        ['Because eigenvectors can be zero', 'Eigenvectors are nonzero.'],
        ['Only for unbounded operators', 'Multiplication by x is bounded.'],
      ], 'Injective is not invertible in infinite dimensions.', 'Spectrum'),
      mc('transfer', 'An iterative method xₖ₊₁ = Txₖ + b has ‖T‖ = 1.2 but spectral radius 0.7. Does it converge for every start?', [
        ['Yes: convergence depends on the spectral radius, and ‖Tᵏ‖ → 0 since r(T) < 1', 'Correct.'],
        ['No, because ‖T‖ > 1', 'The norm can exceed 1 while powers still shrink.'],
        ['Only if b = 0', 'b does not matter.'],
        ['It cannot be decided', 'r(T) < 1 decides it.'],
      ], 'Spectral radius, not norm.', 'Spectral radius'),
      mc('interpretation', 'What is the spectrum of the right shift on ℓ²?', [
        ['The closed unit disc, although the shift has no eigenvalues', 'Correct.'],
        ['{1}', 'The shift has no eigenvalue 1.'],
        ['The unit circle only', 'The interior is in the spectrum too.'],
        ['The empty set', 'Spectra are never empty.'],
      ], 'Spectrum without eigenvalues.', 'Spectrum'),
    ],
  },
  {
    id: 'fa-u5-5-2',
    title: 'Compact Operators',
    core: r`An operator $K$ is **compact** if it maps bounded sets to sets with compact closure; equivalently (on Hilbert spaces), it is a norm limit of **finite-rank** operators.

**Examples.**
- $D=\operatorname{diag}(1,\frac12,\frac13,\dots)$ on $\ell^2$ is compact: cutting it off after $N$ entries gives a finite-rank $D_N$ with $\|D-D_N\|=\frac1{N+1}\to0$.
- Integral operators $Kf(x)=\int k(x,y)f(y)\,dy$ with $\iint|k|^2<\infty$ (**Hilbert–Schmidt** operators) are compact, with $\|K\|\le\|K\|_{HS}=\big(\iint|k|^2\big)^{1/2}$. The Volterra operator has kernel $\mathbf 1_{y<x}$, so $\|V\|_{HS}=\frac1{\sqrt2}$, while $\|V\|=\frac2\pi$.
- The kernel $k(x,y)=xy$ on $[0,1]^2$ gives the rank-one operator $f\mapsto\langle f,x\rangle x$, of norm $\|x\|_2^2=\frac13$.

**Non-examples.** The identity on an infinite-dimensional space (the unit vectors have no convergent subsequence), the shift, and multiplication by $x$ on $L^2[0,1]$.

**Spectrum.** For compact $K$, every nonzero $\lambda\in\sigma(K)$ is an eigenvalue with finite-dimensional eigenspace, and the eigenvalues can accumulate only at 0. **Fredholm alternative:** for $\lambda\ne0$, $Kx-\lambda x=y$ is solvable for every $y$ exactly when $\lambda$ is not an eigenvalue.`,
    terms: [
      ['Compact operator', 'Maps bounded sets to relatively compact sets.'],
      ['Finite-rank operator', 'An operator with finite-dimensional range.'],
      ['Hilbert–Schmidt operator', 'An integral operator with square-integrable kernel.'],
      ['Fredholm alternative', 'For compact K and λ ≠ 0, K − λI is onto exactly when it is one-to-one.'],
    ],
    math: [
      [r`\|K\|\le\|K\|_{HS}=\Big(\iint|k(x,y)|^2\,dx\,dy\Big)^{1/2}`, 'Hilbert–Schmidt bound.'],
      [r`\|D-D_N\|=\frac1{N+1}`, 'Finite-rank approximation of diag(1/n).'],
    ],
    example: {
      title: 'Two norms of the Volterra operator',
      q: r`Compare $\|V\|_{HS}$ and $\|V\|$ for $Vf(x)=\int_0^xf$ on $L^2[0,1]$.`,
      a: r`The kernel is 1 on the triangle $y<x$, of area $\frac12$, so $\|V\|_{HS}=\frac1{\sqrt2}\approx0.707$. The operator norm is $\frac2\pi\approx0.637$, the square root of the largest eigenvalue $\frac4{\pi^2}$ of $V^*V$. The Hilbert–Schmidt norm is a bound, not the norm.`,
    },
    pitfall: ['“Every bounded operator is compact.”', 'The identity on ℓ² is bounded but not compact: the unit vectors stay √2 apart.'],
    extension: ['Integral equations', 'Many problems in potential theory, acoustics and electrostatics become integral equations Kx − λx = y with compact K. The Fredholm alternative says they behave like finite linear systems: unique solvability follows from uniqueness alone.'],
    checks: [
      { p: r`What is $\|\operatorname{diag}(1,\frac12,\frac13,\dots)\|_{HS}$?`, hint: r`$\sqrt{\sum1/n^2}$.`, num: Math.PI / Math.sqrt(6), tol: 0.001, why: r`$\frac\pi{\sqrt6}\approx1.2825$.` },
      { p: r`What is $\|D-D_9\|$ for $D=\operatorname{diag}(1/n)$?`, hint: r`The largest entry left: $\frac1{10}$.`, num: 0.1, tol: 1e-9, why: r`$\frac1{N+1}$ with $N=9$.` },
    ],
    qs: [
      nq('application', 'What is the Hilbert–Schmidt norm of the Volterra operator on L²[0, 1]?', Math.SQRT1_2, 0.001, r`$\sqrt{\frac12}\approx0.7071$.`, 'Hilbert–Schmidt'),
      nq('application', 'What is the operator norm of the Volterra operator on L²[0, 1]?', 2 / Math.PI, 0.001, r`$\frac2\pi\approx0.6366$.`, 'Operator norms'),
      nq('application', r`What is the norm of the integral operator with kernel $k(x,y)=xy$ on $L^2[0,1]$?`, 1 / 3, 0.001, r`Rank one, $f\mapsto\langle f,x\rangle x$, with norm $\|x\|^2=\frac13$.`, 'Finite rank'),
      mc('concept', 'Why is the identity operator on ℓ² not compact?', [
        ['The bounded sequence (eₙ) has no convergent subsequence, so the image of the unit ball is not relatively compact', 'Correct.'],
        ['Because it is unbounded', 'Its norm is 1.'],
        ['Because it is invertible', 'Invertibility alone is not the reason; in finite dimensions the identity is compact.'],
        ['It is compact', 'Only in finite dimensions.'],
      ], 'Compactness fails with the unit ball.', 'Compact operators'),
      mc('transfer', 'An integral equation Kx − λx = y with compact K and λ ≠ 0 has at most one solution for each y. What follows?', [
        ['It has exactly one solution for every y (Fredholm alternative)', 'Correct.'],
        ['It may have no solution', 'Uniqueness forces existence here.'],
        ['K must be zero', 'No.'],
        ['λ must be an eigenvalue', 'Uniqueness means λ is not one.'],
      ], 'Uniqueness implies existence.', 'Fredholm alternative'),
      mc('interpretation', 'The nonzero eigenvalues of a compact operator form a sequence. Where can it accumulate?', [
        ['Only at 0', 'Correct.'],
        ['Anywhere in the spectrum', 'Only at 0.'],
        ['At ‖K‖', 'Eigenvalues near ‖K‖ are finitely many.'],
        ['Nowhere; there are finitely many', 'There can be infinitely many, tending to 0.'],
      ], 'Compact operators look like finite matrices away from 0.', 'Spectrum of compact operators'),
    ],
  },
  {
    id: 'fa-u5-5-3',
    title: 'Spectral Theorem for Compact Self-Adjoint Operators',
    core: r`**Spectral theorem.** If $K$ is compact and self-adjoint on a Hilbert space $H$, there is an orthonormal family $(e_k)$ of eigenvectors with real eigenvalues $\lambda_k\to0$ such that
$$Kx=\sum_k\lambda_k\langle x,e_k\rangle e_k\quad\text{for all }x.$$
Together with an orthonormal basis of $\ker K$, the $e_k$ form an orthonormal basis of $H$: $K$ is diagonal in that basis, like a symmetric matrix.

**Rayleigh quotient.** $\max_{\|x\|=1}\langle Kx,x\rangle$ is the largest eigenvalue (when positive), reached at its eigenvector. For $\begin{pmatrix}2&1\\1&2\end{pmatrix}$ and $x=(\cos\theta,\sin\theta)$ the quotient is $2+\sin2\theta$, maximal (3) at $45^\circ$.

**A worked operator.** The kernel $k(x,y)=\min(x,y)$ on $[0,1]^2$ is the Green’s function of $-u''=f$ with $u(0)=0$, $u'(1)=0$. Its eigenfunctions are $\sqrt2\sin\big((k-\tfrac12)\pi x\big)$ with eigenvalues
$$\lambda_k=\frac1{(k-\frac12)^2\pi^2}=\frac4{(2k-1)^2\pi^2},$$
so $\lambda_1=\frac4{\pi^2}\approx0.405$ and $\lambda_2=\frac4{9\pi^2}\approx0.045$. Their sum is the trace $\int_0^1\min(x,x)\,dx=\frac12$, which recovers $\sum\frac1{(2k-1)^2}=\frac{\pi^2}8$.`,
    terms: [
      ['Spectral theorem', 'A compact self-adjoint operator is diagonal in an orthonormal basis of eigenvectors.'],
      ['Rayleigh quotient', '⟨Kx, x⟩/‖x‖².'],
      ['Green’s function', 'The kernel of the integral operator that inverts a differential operator.'],
      ['Trace', 'The sum of the eigenvalues; for a nice kernel, ∫k(x, x) dx.'],
    ],
    math: [
      [r`Kx=\sum_k\lambda_k\langle x,e_k\rangle e_k`, 'Spectral decomposition.'],
      [r`\lambda_{\max}=\max_{\|x\|=1}\langle Kx,x\rangle`, 'Rayleigh quotient.'],
    ],
    example: {
      title: 'Solving with eigenfunctions',
      q: r`How does the spectral theorem solve $Ku=f$ for the $\min(x,y)$ kernel?`,
      a: r`Expand $f=\sum\langle f,e_k\rangle e_k$. Then $u=\sum\frac{\langle f,e_k\rangle}{\lambda_k}e_k$, provided this converges, that is, if $\sum\frac{|\langle f,e_k\rangle|^2}{\lambda_k^2}<\infty$. Dividing by $\lambda_k\to0$ shows why inverting a compact operator is unstable.`,
    },
    pitfall: ['“Every compact operator can be diagonalised by an orthonormal basis.”', 'This needs self-adjointness (or normality). The Volterra operator is compact with no nonzero eigenvalues at all.'],
    extension: ['Principal components and Brownian motion', 'Principal component analysis is the spectral theorem for a covariance matrix. Brownian motion on [0, 1] has covariance min(s, t), and its eigenfunction expansion (Karhunen–Loève) writes the path as a random sine series with variances λₖ.'],
    checks: [
      { p: r`What is the smaller eigenvalue of $\begin{pmatrix}2&1\\1&2\end{pmatrix}$?`, hint: 'Try (1, −1).', num: 1, tol: 0, why: r`$2-1=1$.` },
      { p: r`What is the largest eigenvalue of the $\min(x,y)$ operator on $L^2[0,1]$?`, hint: r`$\frac4{\pi^2}$.`, num: 4 / Math.PI ** 2, tol: 0.001, why: r`$\approx0.4053$.` },
    ],
    qs: [
      nq('application', r`What is the second eigenvalue of the $\min(x,y)$ operator?`, 4 / (9 * Math.PI ** 2), 0.0005, r`$\frac4{9\pi^2}\approx0.0450$.`, 'Eigenvalues'),
      nq('application', r`What is the sum of all eigenvalues of the $\min(x,y)$ operator?`, 0.5, 1e-9, r`The trace $\int_0^1x\,dx=\frac12$.`, 'Trace'),
      nq('application', r`What is the Rayleigh quotient of $\begin{pmatrix}2&1\\1&2\end{pmatrix}$ at $x=(1,0)$?`, 2, 0, r`$\langle Kx,x\rangle=2$.`, 'Rayleigh quotient'),
      mc('concept', 'What does the spectral theorem give for a compact self-adjoint operator?', [
        ['An orthonormal basis of eigenvectors in which the operator is diagonal, with real eigenvalues tending to 0', 'Correct.'],
        ['A finite list of eigenvalues', 'There can be infinitely many.'],
        ['Complex eigenvalues on the unit circle', 'They are real.'],
        ['A bounded inverse', 'Compact operators on infinite-dimensional spaces are never invertible.'],
      ], 'Diagonalisation in infinite dimensions.', 'Spectral theorem'),
      mc('transfer', 'Brownian motion on [0, 1] has covariance min(s, t). What is the variance of its first Karhunen–Loève coefficient?', [
        ['4/π² ≈ 0.405, the largest eigenvalue of the min kernel', 'Correct.'],
        ['1', 'That is the variance at t = 1, not of a coefficient.'],
        ['1/2', 'That is the sum of all the variances.'],
        ['π²/4', 'That is its reciprocal.'],
      ], 'Covariance eigenvalues are variances.', 'Spectral theorem'),
      mc('interpretation', 'Why is solving Ku = f with compact K numerically unstable?', [
        ['The solution divides coefficients by eigenvalues λₖ → 0, so tiny errors in f are hugely amplified', 'Correct.'],
        ['Because K is not linear', 'It is linear.'],
        ['Because eigenvectors are not orthogonal', 'For self-adjoint K they are.'],
        ['It is stable', 'Inverting compact operators is ill posed.'],
      ], 'Small eigenvalues mean large amplification.', 'Inverse problems'),
    ],
  },
];
