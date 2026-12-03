import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, pick, sort } from './helpers';

const r = String.raw;

/** Spectral norm of a 2 × 2 matrix [[a, b], [c, d]]. */
export function norm2x2(a: number, b: number, c: number, d: number): number {
  const f = a * a + b * b + c * c + d * d;
  const det = a * d - b * c;
  return Math.sqrt((f + Math.sqrt(Math.max(0, f * f - 4 * det * det))) / 2);
}
/** ‖[[1, t], [0, 1]]‖₂. */
export const shearNorm = (t: number) => norm2x2(1, t, 0, 1);
/** Norm of f ↦ ∫₀¹ f xᵃ on L²[0, 1]. */
export const weightNorm = (a: number) => 1 / Math.sqrt(2 * a + 1);
/** ⟨V1, xᵃ⟩ on L²[0, 1], V the Volterra operator. */
export const volterraPair = (a: number) => 1 / (a + 2);
/** Norm of a x₁ + (1 − a) x₂ on (ℝ², ‖·‖∞). */
export const extensionNorm = (a: number) => Math.abs(a) + Math.abs(1 - a);
/** Lebesgue constant Lₙ by the midpoint rule with 20,000 points. */
export function lebesgueConstant(n: number): number {
  const M = 20000;
  let s = 0;
  for (let i = 0; i < M; i++) {
    const t = -Math.PI + ((i + 0.5) * 2 * Math.PI) / M;
    let d = 1;
    for (let k = 1; k <= Math.round(n); k++) d += 2 * Math.cos(k * t);
    s += Math.abs(d);
  }
  return s / M;
}
/** ‖T⁻¹‖₂ for T = [[2, 1], [0, s]]. */
export const inverseNorm = (s: number) => norm2x2(0.5, -0.5 / s, 0, 1 / s);
/** ‖Tⁿ‖₂^(1/n) for T = [[0.5, 1], [0, 0.5]]. */
export const gelfand = (n: number) => {
  const a = 0.5 ** n;
  const b = n * 0.5 ** (n - 1);
  return norm2x2(a, b, 0, a) ** (1 / n);
};
/** ‖diag(1/k) − its truncation after N entries‖. */
export const truncationError = (N: number) => 1 / (N + 1);
/** Rayleigh quotient of [[2, 1], [1, 2]] at (cos θ, sin θ), θ in degrees. */
export const rayleigh = (deg: number) => 2 + Math.sin((2 * deg * Math.PI) / 180);

/** Functional Analysis benches, units 3–5. */
export const FA_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'fa-u3-3-1',
    title: 'How Much a Shear Stretches',
    intro: 'The operator norm is the largest stretch, not the largest eigenvalue.',
    rounds: [
      dial({
        prompt: r`Slide $t$ until the shear $\begin{pmatrix}1&t\\0&1\end{pmatrix}$ has operator norm **2**.`,
        label: 't', range: [0, 4], step: 0.01, start: 0,
        value: shearNorm, target: 2, tol: 0.01,
        readout: (t) => `‖T‖₂ = (t + √(t² + 4))/2 = ${shearNorm(t).toFixed(4)}`,
        reveal: (t) => `You chose ${t.toFixed(2)}. t = 1.5 gives (1.5 + 2.5)/2 = 2, though both eigenvalues stay 1.`,
        why: 'The norm is the largest singular value, the square root of the top eigenvalue of TᵀT.',
      }),
      match('Match each operator with its norm.', [
        [r`Multiplication by $2x$ on $L^2[0,1]$`, '2'],
        [r`$\operatorname{diag}(1,-3)$ on $\mathbb R^2$`, '3'],
        [r`$f\mapsto\int_0^1f$ on $C[0,1]$ with the sup norm`, '1'],
        [r`$5I$`, '5'],
      ], 'Sup of |g|; largest |entry| of a diagonal; the constant function 1 attains the bound; scaling.'),
    ],
  },
  {
    id: 'fa-u3-3-2',
    title: 'Weighing a Functional',
    intro: 'On a Hilbert space, a functional’s norm is the norm of the vector that represents it.',
    rounds: [
      dial({
        prompt: r`Slide $a$ until $\varphi(f)=\int_0^1f(x)x^a\,dx$ has norm **0.25** on $L^2[0,1]$.`,
        label: 'a', range: [0, 10], step: 0.05, start: 1,
        value: weightNorm, target: 0.25, tol: 0.005,
        readout: (a) => `‖φ‖ = ‖xᵃ‖₂ = 1/√(2a + 1) = ${weightNorm(a).toFixed(4)}`,
        reveal: (a) => `You chose ${a.toFixed(2)}. a = 7.5 gives 1/√16 = 1/4.`,
        why: r`By Riesz, $\|\varphi\|=\|x^a\|_2$.`,
      }),
      match('Match each space with its dual.', [
        [r`$\ell^1$`, r`$\ell^\infty$`],
        [r`$\ell^2$`, r`$\ell^2$`],
        [r`$\ell^3$`, r`$\ell^{3/2}$`],
        [r`$L^4$`, r`$L^{4/3}$`],
      ], r`Conjugate exponents: $\frac1p+\frac1q=1$.`),
    ],
  },
  {
    id: 'fa-u3-3-3',
    title: 'Moving an Operator Across',
    intro: 'The adjoint moves an operator to the other side of the inner product.',
    rounds: [
      dial({
        prompt: r`With $V$ the Volterra operator, slide $a$ until $\langle V1,x^a\rangle=\langle1,V^*x^a\rangle$ is **0.2**.`,
        label: 'a', range: [0, 6], step: 0.05, start: 0.5,
        value: volterraPair, target: 0.2, tol: 0.004,
        readout: (a) => `⟨V1, xᵃ⟩ = ∫ x · xᵃ = 1/(a + 2) = ${volterraPair(a).toFixed(4)}`,
        reveal: (a) => `You chose ${a.toFixed(2)}. a = 3 gives 1/5; computing ⟨1, V*x³⟩ = ∫ (1 − x⁴)/4 dx gives the same.`,
        why: r`$V^*g(x)=\int_x^1g$.`,
      }),
      sort('Self-adjoint or not?', ['Self-adjoint', 'Not self-adjoint'], [
        [r`$\begin{pmatrix}2&1\\1&3\end{pmatrix}$`, 0], [r`Multiplication by $x$ on $L^2[0,1]$`, 0], ['An orthogonal projection', 0],
        [r`The right shift on $\ell^2$`, 1], [r`$\begin{pmatrix}0&1\\0&0\end{pmatrix}$`, 1], ['The Volterra operator', 1], [r`$\begin{pmatrix}1&i\\i&1\end{pmatrix}$`, 1],
      ], 'Compare T with its adjoint: the shift’s adjoint is the left shift, V* integrates from x to 1, and the complex matrix is symmetric but not Hermitian.'),
    ],
  },
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'fa-u4-4-1',
    title: 'Many Ways to Extend',
    intro: 'Hahn–Banach extensions keep the norm but need not be unique.',
    rounds: [
      dial({
        prompt: r`On $(\mathbb R^2,\|\cdot\|_\infty)$, $\Phi(x)=ax_1+(1-a)x_2$ extends $\varphi(t,t)=t$, which has norm 1. Slide $a$ until $\|\Phi\|$ is **1**.`,
        label: 'a', range: [-1, 2], step: 0.01, start: -0.5,
        value: extensionNorm, target: 1, tol: 0.01,
        readout: (a) => `‖Φ‖ = |a| + |1 − a| = ${extensionNorm(a).toFixed(3)}`,
        reveal: (a) => `You chose ${a.toFixed(2)}. Every a in [0, 1] gives norm 1: infinitely many norm-preserving extensions.`,
        why: 'The dual norm of ℓ∞ is ℓ¹.',
      }),
      order('Put the proof of the Hahn–Banach theorem in order.', [
        'Extend by one dimension, choosing Φ(x₀) between the bounds the norm allows',
        'Check that the one-step extension keeps the norm bound',
        'Order the partial extensions by inclusion',
        'Apply Zorn’s lemma to get a maximal extension',
        'Show a maximal extension is defined everywhere, or it could be extended again',
      ], 'One step at a time, then Zorn’s lemma for the whole space.'),
    ],
  },
  {
    id: 'fa-u4-4-2',
    title: 'Growing Lebesgue Constants',
    intro: 'Unbounded Lebesgue constants force a divergent Fourier series.',
    rounds: [
      dial({
        prompt: r`Slide $n$ until the Lebesgue constant $L_n=\frac1{2\pi}\int|D_n|$ reaches **2.2234**.`,
        label: 'n', range: [1, 30], step: 1, start: 2,
        value: lebesgueConstant, target: lebesgueConstant(10), tol: 0.01,
        readout: (n) => `Lₙ = ${lebesgueConstant(n).toFixed(4)}`,
        reveal: (n) => `You chose ${n}. L₁₀ ≈ 2.2234. The constants grow like (4/π²) ln n without bound.`,
        why: 'Lₙ is the norm of f ↦ Sₙf(0) on C[−π, π].',
      }),
      pick('Pick every true statement.', [
        ['The uniform boundedness principle needs the domain to be complete', true],
        ['ℝ is not a countable union of nowhere dense sets', true],
        ['ℚ is a countable union of nowhere dense sets', true],
        ['Pointwise bounded families of functionals are bounded on any normed space', false],
        ['Every infinite-dimensional Banach space has a countable Hamel basis', false],
      ], 'Baire needs completeness, and it also rules out countable algebraic bases in infinite-dimensional Banach spaces.'),
    ],
  },
  {
    id: 'fa-u4-4-3',
    title: 'Bounding the Inverse',
    intro: 'A bounded bijection between Banach spaces has a bounded inverse, whose norm is 1/σ_min.',
    rounds: [
      dial({
        prompt: r`Slide $s$ until $T=\begin{pmatrix}2&1\\0&s\end{pmatrix}$ has $\|T^{-1}\|_2=$ **2**.`,
        label: 's', range: [0.1, 2], step: 0.001, start: 1.5,
        value: inverseNorm, target: 2, tol: 0.02,
        readout: (s) => `‖T⁻¹‖ = ${inverseNorm(s).toFixed(4)}`,
        reveal: (s) => `You chose ${s.toFixed(3)}. s = √(19/60) ≈ 0.563 makes the smallest singular value of T exactly 1/2. As s → 0 the inverse blows up and T stops being onto.`,
        why: r`$T^{-1}=\begin{pmatrix}\frac12&-\frac1{2s}\\0&\frac1s\end{pmatrix}$.`,
      }),
      sort('Is a bounded inverse guaranteed?', ['Bounded inverse', 'No bounded inverse'], [
        [r`An invertible matrix on $\mathbb R^n$`, 0], [r`$2I$ on $\ell^2$`, 0], [r`$\operatorname{diag}(1+\frac1n)$ on $\ell^2$`, 0],
        [r`$\operatorname{diag}(\frac1n)$ on $\ell^2$`, 1], [r`The right shift on $\ell^2$`, 1], [r`The identity from $(C[0,1],\|\cdot\|_\infty)$ to $(C[0,1],\|\cdot\|_1)$`, 1],
      ], 'diag(1/n) and the shift are not onto; the last target space is not complete.'),
    ],
  },
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'fa-u5-5-1',
    title: 'Powers Reveal the Spectral Radius',
    intro: 'Gelfand: ‖Tⁿ‖^(1/n) tends to the spectral radius.',
    rounds: [
      dial({
        prompt: r`For $T=\begin{pmatrix}0.5&1\\0&0.5\end{pmatrix}$, slide $n$ until $\|T^n\|^{1/n}$ is **0.6013**.`,
        label: 'n', range: [1, 60], step: 1, start: 2,
        value: gelfand, target: gelfand(20), tol: 0.002,
        readout: (n) => `‖Tⁿ‖^(1/n) = ${gelfand(n).toFixed(4)}`,
        reveal: (n) => `You chose ${n}. n = 20 gives about 0.601; the values creep down to r(T) = 0.5, far below ‖T‖ ≈ 1.21.`,
        why: r`$T^n=\begin{pmatrix}0.5^n&n\,0.5^{n-1}\\0&0.5^n\end{pmatrix}$.`,
      }),
      match('Match each operator with its spectrum.', [
        [r`$\begin{pmatrix}2&0\\0&5\end{pmatrix}$`, r`$\{2,5\}$`],
        [r`$\begin{pmatrix}0&1\\0&0\end{pmatrix}$`, r`$\{0\}$`],
        [r`Multiplication by $x$ on $L^2[0,1]$`, r`$[0,1]$`],
        [r`The right shift on $\ell^2$`, 'The closed unit disc'],
      ], 'Matrices: eigenvalues. Multiplication: the essential range. Shift: no eigenvalues, but every |λ| ≤ 1.'),
    ],
  },
  {
    id: 'fa-u5-5-2',
    title: 'Approximating by Finite Rank',
    intro: 'Compact operators are limits of finite-rank operators.',
    rounds: [
      dial({
        prompt: r`Truncate $\operatorname{diag}(1,\frac12,\frac13,\dots)$ after $N$ entries. Slide $N$ until the error is **0.02**.`,
        label: 'N', range: [1, 100], step: 1, start: 5,
        value: truncationError, target: 0.02, tol: 0.0005,
        readout: (N) => `‖D − D_N‖ = 1/(N + 1) = ${truncationError(N).toFixed(5)}`,
        reveal: (N) => `You chose ${N}. N = 49 gives 1/50. The errors tend to 0, so D is compact.`,
        why: 'The largest entry left after truncation is 1/(N + 1).',
      }),
      sort('Compact or not?', ['Compact', 'Not compact'], [
        [r`$\operatorname{diag}(\frac1n)$ on $\ell^2$`, 0], ['A finite-rank operator', 0], ['The Volterra operator', 0], [r`An integral operator with continuous kernel on $L^2[0,1]$`, 0],
        [r`The identity on $\ell^2$`, 1], [r`The right shift on $\ell^2$`, 1], [r`Multiplication by $x$ on $L^2[0,1]$`, 1],
      ], 'Compact operators send the unit vectors to sequences tending to 0; the last three do not shrink anything to 0.'),
    ],
  },
  {
    id: 'fa-u5-5-3',
    title: 'Climbing the Rayleigh Quotient',
    intro: 'The largest eigenvalue is the maximum of ⟨Kx, x⟩ over unit vectors.',
    rounds: [
      dial({
        prompt: r`For $K=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ and $x=(\cos\theta,\sin\theta)$, slide $\theta$ until $\langle Kx,x\rangle$ is **3**.`,
        label: 'θ', range: [0, 90], step: 1, start: 10, unit: '°',
        value: rayleigh, target: 3, tol: 0.02,
        readout: (d) => `⟨Kx, x⟩ = 2 + sin 2θ = ${rayleigh(d).toFixed(4)}`,
        reveal: (d) => `You chose ${d}°. θ = 45° points along the eigenvector (1, 1)/√2 with eigenvalue 3.`,
        why: 'The Rayleigh quotient is maximised at the top eigenvector.',
      }),
      order('Put the proof of the spectral theorem for compact self-adjoint K in order.', [
        'Show ‖K‖ or −‖K‖ is an eigenvalue by maximising |⟨Kx, x⟩| over unit vectors',
        'Take a unit eigenvector e₁',
        'Restrict K to the orthogonal complement of e₁, which K maps into itself',
        'Repeat to get eigenvalues decreasing in absolute value',
        'Show the eigenvectors span the closure of the range, so K = Σ λₖ⟨·, eₖ⟩eₖ',
      ], 'Maximise, split off, repeat.'),
    ],
  },
];
