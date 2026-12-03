import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, pick, sort } from './helpers';

const r = String.raw;

/** sin h / h, the difference quotient of sin at 0. */
export const sinc = (h: number) => Math.sin(h) / h;
/** n-th Maclaurin polynomial of eˣ at 1, minus e, in absolute value. */
export const eError = (n: number) => {
  let s = 0;
  let t = 1;
  for (let k = 0; k <= n; k++) {
    if (k > 0) t /= k;
    s += t;
  }
  return Math.abs(Math.E - s);
};
/** ∫₀¹ f for f = 1 on [0, a] and 3 on (a, 1]. */
export const stepIntegral = (a: number) => 3 - 2 * a;
/** Sum of n·xⁿ for n ≥ 1. */
export const nxSum = (x: number) => x / (1 - x) ** 2;

/** Real Analysis benches, units 4–6. */
export const RA_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'ra-u4-4-1',
    title: 'Shrinking the Secant',
    intro: 'The derivative is the limit of difference quotients as h shrinks.',
    rounds: [
      dial({
        prompt: r`The difference quotient of $\sin$ at $0$ is $\frac{\sin h}h$. Slide $h$ until the quotient is **0.99**.`,
        label: 'h', range: [0.01, 1.5], step: 0.001, start: 1,
        value: sinc, target: 0.99, tol: 0.002,
        readout: (h) => `sin h / h = ${sinc(h).toFixed(5)}`,
        reveal: (h) => `You chose ${h.toFixed(3)}. The quotient is 0.99 near h ≈ 0.245, and it tends to sin′(0) = 1.`,
        why: r`$\frac{\sin h}h\approx1-\frac{h^2}6$, so $h^2\approx0.06$.`,
      }),
      sort('Differentiable at 0 or not?', ['Differentiable at 0', 'Not differentiable at 0'], [
        [r`$x^2\sin\frac1x$, with value 0`, 0], [r`$x|x|$`, 0], [r`$\sin x$`, 0],
        [r`$|x|$`, 1], [r`$x\sin\frac1x$, with value 0`, 1], [r`$\sqrt[3]x$`, 1], [r`$\lfloor x\rfloor$`, 1],
      ], r`Look at the difference quotient: $h\sin\frac1h\to0$ but $\sin\frac1h$ has no limit; $\sqrt[3]h/h\to\infty$; a jump rules out a derivative.`),
    ],
  },
  {
    id: 'ra-u4-4-2',
    title: 'The Parallel Tangent',
    intro: 'Somewhere the tangent is parallel to the secant.',
    rounds: [
      dial({
        prompt: r`For $f(x)=x^3$ on $[0,3]$ the secant slope is 9. Slide $c$ until the tangent slope $3c^2$ is **9**.`,
        label: 'c', range: [0, 3], step: 0.01, start: 0.5,
        value: (c) => 3 * c * c, target: 9, tol: 0.1,
        readout: (c) => `f′(c) = 3c² = ${(3 * c * c).toFixed(3)}`,
        reveal: (c) => `You chose ${c.toFixed(2)}. The mean value point is c = √3 ≈ 1.732.`,
        why: r`$\frac{27-0}{3-0}=9=3c^2$.`,
      }),
      pick('Pick every hypothesis the mean value theorem needs on [a, b].', [
        ['f is continuous on [a, b]', true],
        ['f is differentiable on (a, b)', true],
        ['a < b', true],
        ['f(a) = f(b)', false],
        ['f′ is continuous', false],
        ['f is differentiable at a and b', false],
      ], 'f(a) = f(b) is Rolle’s special case; continuity of f′ and endpoint derivatives are not needed.'),
    ],
  },
  {
    id: 'ra-u4-4-3',
    title: 'Counting Terms for e',
    intro: 'Taylor’s remainder tells you how many terms buy how many digits.',
    rounds: [
      dial({
        prompt: r`Slide $n$, the degree of the Maclaurin polynomial of $e^x$, until $|e-P_n(1)|$ is within **0.001** of 0.`,
        label: 'n', range: [0, 12], step: 1, start: 1,
        value: eError, target: 0, tol: 0.001,
        readout: (n) => `|e − Pₙ(1)| = ${eError(n).toExponential(3)}`,
        reveal: (n) => `You chose ${n}. n = 6 gives 2.71806, error 0.00023, the first within 0.001; Lagrange bounds it by e/7! ≈ 0.00054.`,
        why: r`The remainder is $\frac{e^c}{(n+1)!}$ with $0<c<1$, so it is below $\frac{3}{(n+1)!}$.`,
      }),
      match('Match each function with its Maclaurin series.', [
        [r`$e^x$`, r`$\sum\frac{x^n}{n!}$`],
        [r`$\sin x$`, r`$x-\frac{x^3}{3!}+\frac{x^5}{5!}-\cdots$`],
        [r`$\cos x$`, r`$1-\frac{x^2}{2!}+\frac{x^4}{4!}-\cdots$`],
        [r`$\frac1{1-x}$`, r`$\sum x^n$`],
        [r`$\ln(1+x)$`, r`$x-\frac{x^2}2+\frac{x^3}3-\cdots$`],
      ], r`Each coefficient is $f^{(n)}(0)/n!$.`),
    ],
  },
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'ra-u5-5-1',
    title: 'Squeezing the Sums',
    intro: 'Upper and lower sums close in on the integral.',
    rounds: [
      dial({
        prompt: r`For $f(x)=x$ on $[0,1]$ with $n$ equal pieces, $U-L=\frac1n$. Slide $n$ until the gap is **0.05**.`,
        label: 'n', range: [1, 60], step: 1, start: 4,
        value: (n) => 1 / n, target: 0.05, tol: 0.005,
        readout: (n) => `U − L = 1/${n} = ${(1 / n).toFixed(4)}`,
        reveal: (n) => `You chose ${n}. n = 20 gives exactly 0.05.`,
        why: r`Each piece contributes $\frac1n\cdot\frac1n$, and there are $n$ pieces.`,
      }),
      order('Put the proof that a continuous f on [a, b] is integrable in order.', [
        'Fix ε > 0',
        'Use uniform continuity to get δ with |f(x) − f(y)| < ε/(b − a) when |x − y| < δ',
        'Take a partition with every piece shorter than δ',
        'On each piece M − m < ε/(b − a)',
        'Sum: U − L < ε, so Riemann’s criterion holds',
      ], 'Uniform continuity gives one δ for all pieces at once.'),
    ],
  },
  {
    id: 'ra-u5-5-2',
    title: 'Moving the Step',
    intro: 'Step functions are integrable, and the integral responds to where the step is.',
    rounds: [
      dial({
        prompt: r`$f=1$ on $[0,a]$ and $f=3$ on $(a,1]$. Slide $a$ until $\int_0^1f$ is **2**.`,
        label: 'a', range: [0, 1], step: 0.01, start: 0.9,
        value: stepIntegral, target: 2, tol: 0.02,
        readout: (a) => `∫ f = a + 3(1 − a) = ${stepIntegral(a).toFixed(3)}`,
        reveal: (a) => `You chose ${a.toFixed(2)}. a = 0.5 gives 2; the value of f at the jump itself does not matter.`,
        why: r`A jump at one point changes $U-L$ by at most $2\cdot$(width of one piece).`,
      }),
      sort('Riemann integrable on [0, 1] or not?', ['Integrable', 'Not integrable'], [
        ['a continuous function', 0], ['a monotone function', 0], ['Thomae’s function', 0], ['a step function with 5 jumps', 0],
        ['Dirichlet’s function', 1], [r`$\frac1x$ with $f(0)=0$`, 1], [r`$\frac1{\sqrt x}$ with $f(0)=0$`, 1],
      ], r`Riemann integrability needs boundedness and a measure-zero discontinuity set. $\frac1{\sqrt x}$ has a finite improper integral but is unbounded, so it is not Riemann integrable.`),
    ],
  },
  {
    id: 'ra-u5-5-3',
    title: 'The Fresnel Peak',
    intro: 'The second form of the FTC: the derivative of an accumulation is the integrand.',
    rounds: [
      dial({
        prompt: r`$G(x)=\int_0^x\sin(t^2)\,dt$ has its first maximum where $G'(x)=\sin(x^2)=0$. Slide $x$ there.`,
        label: 'x', range: [1, 2.2], step: 0.001, start: 1.2,
        value: (x) => Math.sin(x * x), target: 0, tol: 0.02,
        readout: (x) => `G′(x) = sin(x²) = ${Math.sin(x * x).toFixed(4)}`,
        reveal: (x) => `You chose ${x.toFixed(3)}. G′ changes sign from + to − at x = √π ≈ 1.7725.`,
        why: r`The FTC gives $G'(x)=\sin(x^2)$, which first vanishes for $x>0$ at $x^2=\pi$.`,
      }),
      match('Match each expression with its value.', [
        [r`$\frac{d}{dx}\int_0^x\cos t\,dt$`, r`$\cos x$`],
        [r`$\frac{d}{dx}\int_0^{x^2}\cos t\,dt$`, r`$2x\cos(x^2)$`],
        [r`$\int_0^1\cos t\,dt$`, r`$\sin1$`],
        [r`$\int_1^e\frac{dt}t$`, '1'],
      ], 'First form evaluates; second form differentiates, with the chain rule for a variable limit.'),
    ],
  },
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'ra-u6-6-1',
    title: 'Where xⁿ Lags',
    intro: 'Pointwise convergence: each point converges at its own pace.',
    rounds: [
      dial({
        prompt: r`For $n=10$, slide $x$ until $x^{10}$ is **0.5**. Points to the right are still far from the limit 0.`,
        label: 'x', range: [0, 1], step: 0.001, start: 0.5,
        value: (x) => x ** 10, target: 0.5, tol: 0.01,
        readout: (x) => `x¹⁰ = ${(x ** 10).toFixed(4)}`,
        reveal: (x) => `You chose ${x.toFixed(3)}. x = 0.5^{1/10} ≈ 0.933. For larger n this point moves right towards 1 but never reaches it.`,
        why: r`$x^n=\frac12$ at $x=2^{-1/n}\to1$: no single $n$ makes $x^n$ small for all $x<1$.`,
      }),
      match('Match each sequence on [0, 1] with its pointwise limit.', [
        [r`$x^n$`, r`0 for $x<1$, 1 at $x=1$`],
        [r`$\frac xn$`, '0 everywhere'],
        [r`$x^{1/n}$`, r`1 for $x>0$, 0 at $x=0$`],
        [r`$(1+\frac xn)^n$`, r`$e^x$`],
      ], 'Fix x first, then let n → ∞.'),
    ],
  },
  {
    id: 'ra-u6-6-2',
    title: 'The Uniform Deadline',
    intro: 'Uniform convergence: one N for every x at once.',
    rounds: [
      dial({
        prompt: r`On $[0,0.9]$, $\sup x^n=0.9^n$. Slide $n$ until the sup is **0.01**.`,
        label: 'n', range: [1, 80], step: 1, start: 10,
        value: (n) => 0.9 ** n, target: 0.01, tol: 0.002,
        readout: (n) => `0.9^${n} = ${(0.9 ** n).toFixed(5)}`,
        reveal: (n) => `You chose ${n}. n = 44 gives 0.0097, the first below 0.01: from then on xⁿ < 0.01 on all of [0, 0.9].`,
        why: r`$\frac{\ln0.01}{\ln0.9}\approx43.7$.`,
      }),
      sort('Uniformly convergent on the given set or not?', ['Uniform', 'Not uniform'], [
        [r`$x^n$ on $[0,0.9]$`, 0], [r`$\frac{\sin(nx)}n$ on $\mathbb R$`, 0], [r`$\sum\frac{\sin(kx)}{k^2}$ on $\mathbb R$`, 0],
        [r`$x^n$ on $[0,1)$`, 1], [r`$nxe^{-nx}$ on $[0,\infty)$`, 1], [r`$\frac x{x+n}$ on $[0,\infty)$`, 1],
      ], r`Compute $\sup|f_n-f|$: $0.9^n$, $\frac1n$ and an M-test tail go to 0; the last three have suprema 1, $\frac1e$ and 1.`),
    ],
  },
  {
    id: 'ra-u6-6-3',
    title: 'Differentiating the Geometric Series',
    intro: 'Inside the radius, power series may be differentiated term by term.',
    rounds: [
      dial({
        prompt: r`$\sum_{n\ge1}nx^n=\frac x{(1-x)^2}$ for $|x|<1$. Slide $x$ until the sum is **2**.`,
        label: 'x', range: [0, 0.9], step: 0.01, start: 0.8,
        value: nxSum, target: 2, tol: 0.05,
        readout: (x) => `x/(1 − x)² = ${nxSum(x).toFixed(4)}`,
        reveal: (x) => `You chose ${x.toFixed(2)}. x = 1/2 gives 0.5/0.25 = 2.`,
        why: r`Differentiate $\sum x^n=\frac1{1-x}$ and multiply by $x$.`,
      }),
      match('Match each power series with its radius of convergence.', [
        [r`$\sum x^n$`, '1'],
        [r`$\sum\frac{x^n}{2^n}$`, '2'],
        [r`$\sum\frac{x^n}{n!}$`, '∞'],
        [r`$\sum n!\,x^n$`, '0'],
        [r`$\sum\frac{x^{2n}}{9^n}$`, '3'],
      ], r`Use $\frac1R=\limsup|a_n|^{1/n}$ or the ratio test.`),
    ],
  },
  {
    id: 'ra-u6-6-4',
    title: 'Bernstein’s Polynomials',
    intro: 'Every continuous function on [0, 1] is a uniform limit of polynomials.',
    rounds: [
      dial({
        prompt: r`For $f(x)=x^2$, $\sup|B_n(f)-f|=\frac1{4n}$. Slide $n$ until the error is **0.01**.`,
        label: 'n', range: [1, 100], step: 1, start: 5,
        value: (n) => 0.25 / n, target: 0.01, tol: 0.0005,
        readout: (n) => `1/(4n) = ${(0.25 / n).toFixed(5)}`,
        reveal: (n) => `You chose ${n}. n = 25 gives 0.01; the error x(1 − x)/n is largest at x = 1/2.`,
        why: r`$B_n(x^2)=x^2+\frac{x(1-x)}n$, and $x(1-x)\le\frac14$.`,
      }),
      pick('Pick every function that polynomials can approximate uniformly on the given set.', [
        [r`$|x-\frac12|$ on $[0,1]$`, true],
        [r`$e^x$ on $[-5,5]$`, true],
        [r`$\sqrt x$ on $[0,1]$`, true],
        ['the Weierstrass nowhere-differentiable function on [0, 1]', true],
        [r`$e^x$ on $\mathbb R$`, false],
        [r`$\frac1x$ on $(0,1]$`, false],
        [r`a step function on $[0,1]$`, false],
      ], 'The theorem covers continuous functions on closed bounded intervals; uniform limits of polynomials are continuous and, on unbounded sets, polynomials cannot follow eˣ or 1/x.'),
    ],
  },
];
