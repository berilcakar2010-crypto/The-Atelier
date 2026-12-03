import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, pick, sort } from './helpers';

const r = String.raw;

/** ‖(1, 1)‖ₚ = 2^(1/p). */
export const onesNorm = (p: number) => 2 ** (1 / p);
/** L¹ distance from the ramp fₙ to the step 1_[1/2, 1]: 1/(2n). */
export const rampDistance = (n: number) => 1 / (2 * n);
/** ‖(1, …, 1)‖₁ / ‖(1, …, 1)‖₂ in ℝⁿ. */
export const normRatio = (n: number) => n / Math.sqrt(n);
/** Cosine of the angle between 1 and xᵃ in L²[0, 1]. */
export const powerCos = (a: number) => Math.sqrt(2 * a + 1) / (a + 1);
/** ‖x² − cx‖₂² on [0, 1]. */
export const lineFitError = (c: number) => 1 / 5 - c / 2 + (c * c) / 3;
/** Share of ‖x‖² on [−π, π] carried by the first N sine terms: (6/π²) Σ 1/k². */
export const energyShare = (N: number) => {
  let s = 0;
  for (let k = 1; k <= Math.round(N); k++) s += 1 / (k * k);
  return (6 / Math.PI ** 2) * s;
};

/** Functional Analysis benches, units 1–2. */
export const FA_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'fa-u1-1-1',
    title: 'One Vector, Many Lengths',
    intro: 'The ℓᵖ norms of a vector shrink as p grows.',
    rounds: [
      dial({
        prompt: r`Slide $p$ until $\|(1,1)\|_p=2^{1/p}$ is **1.2**.`,
        label: 'p', range: [1, 10], step: 0.01, start: 1,
        value: onesNorm, target: 1.2, tol: 0.005,
        readout: (p) => `‖(1, 1)‖ₚ = ${onesNorm(p).toFixed(4)}`,
        reveal: (p) => `You chose ${p.toFixed(2)}. p = ln 2 / ln 1.2 ≈ 3.80. As p → ∞ the norm falls to ‖(1, 1)‖∞ = 1.`,
        why: r`$\|(1,1)\|_p=(1+1)^{1/p}$.`,
      }),
      match('Match each norm of x = (3, −4) with its value.', [
        [r`$\|x\|_1$`, '7'],
        [r`$\|x\|_2$`, '5'],
        [r`$\|x\|_\infty$`, '4'],
        [r`$\|x\|_3$`, '≈ 4.498'],
      ], r`$\|x\|_3=(27+64)^{1/3}=91^{1/3}$.`),
    ],
  },
  {
    id: 'fa-u1-1-2',
    title: 'Ramps Approaching a Step',
    intro: 'In the L¹ norm, continuous functions can converge to a discontinuous one.',
    rounds: [
      dial({
        prompt: r`Slide $n$ until the ramp $f_n$ is within **0.01** of the step $\mathbf 1_{[1/2,1]}$ in the $L^1$ norm.`,
        label: 'n', range: [1, 100], step: 1, start: 2,
        value: rampDistance, target: 0.01, tol: 0.0005,
        readout: (n) => `‖fₙ − step‖₁ = 1/(2n) = ${rampDistance(n).toFixed(5)}`,
        reveal: (n) => `You chose ${n}. n = 50 gives 0.01. The ramps are Cauchy in L¹ but their limit is not continuous, so (C[0, 1], ‖·‖₁) is not complete.`,
        why: 'The difference is a triangle of base 1/n and height 1.',
      }),
      sort('Complete or not?', ['Banach space', 'Not complete'], [
        [r`$\mathbb R^n$ with any norm`, 0], [r`$\ell^2$`, 0], [r`$C[0,1]$ with the sup norm`, 0], [r`$L^1[0,1]$`, 0],
        [r`$C[0,1]$ with $\int|f|$`, 1], [r`Polynomials on $[0,1]$ with the sup norm`, 1], [r`$\mathbb Q$ with $|\cdot|$`, 1], [r`Finitely supported sequences with $\|\cdot\|_2$`, 1],
      ], 'The last four each contain Cauchy sequences whose limits lie outside: a step, eˣ, √2, and (1, 1/2, 1/3, …).'),
    ],
  },
  {
    id: 'fa-u1-1-3',
    title: 'Constants that Grow with Dimension',
    intro: 'All norms on ℝⁿ are equivalent, but the constants depend on n.',
    rounds: [
      dial({
        prompt: r`For $x=(1,\dots,1)\in\mathbb R^n$, slide $n$ until $\|x\|_1/\|x\|_2$ is **5**.`,
        label: 'n', range: [1, 50], step: 1, start: 4,
        value: normRatio, target: 5, tol: 0.05,
        readout: (n) => `‖x‖₁/‖x‖₂ = n/√n = ${normRatio(n).toFixed(3)}`,
        reveal: (n) => `You chose ${n}. n = 25 gives √25 = 5. No single constant works for every n.`,
        why: r`$\|x\|_1=n$ and $\|x\|_2=\sqrt n$.`,
      }),
      pick('Pick every statement that holds in every finite-dimensional normed space.', [
        ['All norms on it are equivalent', true],
        ['Closed bounded sets are compact', true],
        ['Every linear map from it is bounded', true],
        ['It is complete', true],
        ['The unit sphere is not compact', false],
        ['Some Cauchy sequence has no limit', false],
      ], 'Finite dimensions behave like ℝⁿ: compact unit spheres, complete, every linear map continuous.'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'fa-u2-2-1',
    title: 'The Angle between Functions',
    intro: 'Inner products give angles between functions.',
    rounds: [
      dial({
        prompt: r`Slide $a$ until the cosine of the angle between $1$ and $x^a$ in $L^2[0,1]$ is **0.8**.`,
        label: 'a', range: [0, 5], step: 0.01, start: 0,
        value: powerCos, target: 0.8, tol: 0.005,
        readout: (a) => `cos θ = √(2a + 1)/(a + 1) = ${powerCos(a).toFixed(4)}`,
        reveal: (a) => `You chose ${a.toFixed(2)}. a = 1.5 gives √4/2.5 = 0.8, an angle of about 37°.`,
        why: r`$\langle1,x^a\rangle=\frac1{a+1}$ and $\|x^a\|=\frac1{\sqrt{2a+1}}$.`,
      }),
      sort('Does the norm come from an inner product (parallelogram law)?', ['Inner-product norm', 'Not an inner-product norm'], [
        [r`$\|\cdot\|_2$ on $\mathbb R^n$`, 0], [r`$\ell^2$`, 0], [r`$L^2[0,1]$`, 0], ['Frobenius norm on matrices', 0],
        [r`$\ell^1$`, 1], [r`$\ell^\infty$`, 1], [r`Sup norm on $C[0,1]$`, 1],
      ], r`Test $x=e_1$, $y=e_2$ (or $f=1$, $g=x$): the law holds only in the first group.`),
    ],
  },
  {
    id: 'fa-u2-2-2',
    title: 'The Best Line through a Parabola',
    intro: 'Orthogonal projection gives the best approximation.',
    rounds: [
      dial({
        prompt: r`Approximate $x^2$ on $[0,1]$ by $cx$. Slide $c$ until the squared error $\|x^2-cx\|_2^2$ is as small as it can be, **0.0125**.`,
        label: 'c', range: [0, 1.5], step: 0.01, start: 0.2,
        value: lineFitError, target: 1 / 80, tol: 0.001,
        readout: (c) => `‖x² − cx‖₂² = ${lineFitError(c).toFixed(5)}`,
        reveal: (c) => `You chose ${c.toFixed(2)}. c = ⟨x², x⟩/⟨x, x⟩ = (1/4)/(1/3) = 3/4 gives the minimum 1/80.`,
        why: r`The error $x^2-cx$ is smallest when it is orthogonal to $x$.`,
      }),
      order('Put the projection of f onto span{1, x} in L²[0, 1] in order.', [
        'Normalise e₁ = 1',
        'Subtract the e₁ component from x: x − ⟨x, e₁⟩e₁ = x − 1/2',
        'Normalise it: e₂ = √12 (x − 1/2)',
        'Project: Pf = ⟨f, e₁⟩e₁ + ⟨f, e₂⟩e₂',
      ], 'Gram–Schmidt first, then the orthonormal projection formula.'),
    ],
  },
  {
    id: 'fa-u2-2-3',
    title: 'Energy in the First Terms',
    intro: 'Parseval: the Fourier coefficients carry all of the energy.',
    rounds: [
      dial({
        prompt: r`For $f(x)=x$ on $[-\pi,\pi]$, slide $N$ until the first $N$ sine terms carry **95.14%** of the energy.`,
        label: 'N', range: [1, 40], step: 1, start: 2,
        value: energyShare, target: energyShare(12), tol: 0.002,
        readout: (N) => `Σₖ₌₁ᴺ bₖ² / (2π²/3) = ${(100 * energyShare(N)).toFixed(2)}%`,
        reveal: (N) => `You chose ${N}. Twelve terms carry about 95.14%; all of them carry 100% by Parseval.`,
        why: r`$b_k^2=\frac4{k^2}$ and the total is $\frac{2\pi^2}3$.`,
      }),
      match(r`Match each function on $[-\pi,\pi]$ with $b_1=\frac1\pi\int f(x)\sin x\,dx$.`, [
        [r`$\sin x$`, '1'],
        [r`$x$`, '2'],
        [r`$\sin2x$`, '0'],
        [r`$\operatorname{sign}x$`, '4/π'],
      ], 'Orthogonality kills sin 2x; integrate x sin x and |sin x| for the others.'),
    ],
  },
];
