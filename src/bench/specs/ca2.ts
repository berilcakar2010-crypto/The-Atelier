import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, pick, sort } from './helpers';

const r = String.raw;

/** Im ∮_{|z|=r} z̄ dz = 2π r². */
export const conjLoop = (rr: number) => 2 * Math.PI * rr * rr;
/** Winding number of |z − a| = 1 (a real) round 2. */
export const windAround2 = (a: number) => (Math.abs(a - 2) < 1 ? 1 : 0);
/** Radius of the Taylor series of 1/(z² + 1) at the real point c. */
export const lorentzRadius = (c: number) => Math.hypot(c, 1);
/** Residue of 1/((z − a)(z − 1)) at a. */
export const resAt = (a: number) => 1 / (a - 1);
/** ∫ dx/(x² + a²) over ℝ. */
export const lorentzArea = (a: number) => Math.PI / a;
/** Zeros of (z − 0.5)(z − 1.5)(z − 2.5) inside |z| < R. */
export const zerosInside = (R: number) => [0.5, 1.5, 2.5].filter((z) => z < R).length;

/** Complex Analysis benches, units 3–5. */
export const CA_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'ca-u3-3-1',
    title: 'A Loop Integral that Grows',
    intro: 'Non-holomorphic integrands give loop integrals that depend on the loop.',
    rounds: [
      dial({
        prompt: r`$\oint_{|z|=r}\bar z\,dz=2\pi ir^2$. Slide $r$ until the imaginary part is $8\pi\approx$ **25.13**.`,
        label: 'r', range: [0.5, 3], step: 0.01, start: 1,
        value: conjLoop, target: 8 * Math.PI, tol: 0.3,
        readout: (rr) => `Im ∮ z̄ dz = 2πr² = ${conjLoop(rr).toFixed(3)}`,
        reveal: (rr) => `You chose ${rr.toFixed(2)}. r = 2 gives 8π. For a holomorphic integrand the answer would not change with r.`,
        why: r`On $|z|=r$, $\bar z=r^2/z$, so the integral is $r^2\oint\frac{dz}z=2\pi ir^2$.`,
      }),
      match('Match each integral with its value.', [
        [r`$\oint_{|z|=1}\frac{dz}z$`, r`$2\pi i$`],
        [r`$\oint_{|z|=1}z\,dz$`, '0'],
        [r`$\int_0^{1+i}z\,dz$`, r`$i$`],
        [r`$\oint_{|z|=2}\bar z\,dz$`, r`$8\pi i$`],
      ], r`Parametrise $z=re^{it}$, or use an antiderivative where one exists.`),
    ],
  },
  {
    id: 'ca-u3-3-2',
    title: 'Moving the Loop',
    intro: 'A loop integral of 1/(z − 2) only cares whether the loop goes round 2.',
    rounds: [
      dial({
        prompt: r`Slide the centre $a$ of the circle $|z-a|=1$ until $\frac1{2\pi i}\oint\frac{dz}{z-2}$ equals **1**.`,
        label: 'a', range: [-2, 4], step: 0.1, start: -1,
        value: windAround2, target: 1, tol: 0.5,
        readout: (a) => `winding number round 2 = ${windAround2(a)}`,
        reveal: (a) => `You chose ${a.toFixed(1)}. Any centre with |a − 2| < 1 encloses 2 and gives 1; otherwise Cauchy’s theorem gives 0.`,
        why: 'Deforming the circle without crossing 2 does not change the integral.',
      }),
      sort('Is the integral round |z| = 1 equal to 0 by Cauchy’s theorem?', ['0 by Cauchy', 'Not 0'], [
        [r`$\oint z^2\,dz$`, 0], [r`$\oint e^z\,dz$`, 0], [r`$\oint\frac{dz}{z-3}$`, 0], [r`$\oint\frac{\sin z}{z-2}\,dz$`, 0],
        [r`$\oint\frac{dz}z$`, 1], [r`$\oint\bar z\,dz$`, 1], [r`$\oint\frac{dz}{2z-1}$`, 1],
      ], r`Cauchy needs a holomorphic integrand inside the circle. $\frac1z$ and $\frac1{2z-1}$ have poles inside; $\bar z$ is not holomorphic.`),
    ],
  },
  {
    id: 'ca-u3-3-3',
    title: 'Values from the Boundary',
    intro: 'Cauchy’s integral formula recovers values inside from the boundary.',
    rounds: [
      dial({
        prompt: r`For $f=e^z$ and a point $a$ inside the unit circle, $\frac1{2\pi i}\oint_{|z|=1}\frac{e^z}{z-a}dz=e^a$. Slide the real point $a$ until this integral is **2**.`,
        label: 'a', range: [-0.9, 0.9], step: 0.001, start: -0.5,
        value: Math.exp, target: 2, tol: 0.02,
        readout: (a) => `(1/2πi) ∮ eᶻ/(z − a) dz = eᵃ = ${Math.exp(a).toFixed(4)}`,
        reveal: (a) => `You chose ${a.toFixed(3)}. eᵃ = 2 at a = ln 2 ≈ 0.693.`,
        why: 'The integral formula returns f(a).',
      }),
      order('Put the proof of Liouville’s theorem in order.', [
        'Suppose f is entire and |f| ≤ M everywhere',
        'Apply Cauchy’s estimate on the circle |z − a| = R: |f′(a)| ≤ M/R',
        'Let R → ∞, so f′(a) = 0',
        'This holds at every a, so f′ ≡ 0',
        'Conclude that f is constant',
      ], 'Cauchy’s estimate with an ever larger circle forces the derivative to vanish.'),
    ],
  },
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'ca-u4-4-1',
    title: 'The Hidden Singularities',
    intro: 'The radius of a Taylor series is the distance to the nearest complex singularity.',
    rounds: [
      dial({
        prompt: r`Expand $\frac1{z^2+1}$ in a Taylor series about a real point $c$. Slide $c$ until the radius of convergence is **2**.`,
        label: 'c', range: [0, 3], step: 0.01, start: 0.5,
        value: lorentzRadius, target: 2, tol: 0.02,
        readout: (c) => `distance to ±i = √(c² + 1) = ${lorentzRadius(c).toFixed(4)}`,
        reveal: (c) => `You chose ${c.toFixed(2)}. √(c² + 1) = 2 at c = √3 ≈ 1.732.`,
        why: r`The singularities $\pm i$ are at distance $\sqrt{c^2+1}$ from $c$, though the function is smooth on $\mathbb R$.`,
      }),
      match('Match each function with the radius of its Taylor series at 0.', [
        [r`$\frac1{z-2}$`, '2'],
        [r`$\tan z$`, r`$\pi/2$`],
        [r`$\operatorname{Log}(1+z)$`, '1'],
        [r`$e^z$`, '∞'],
      ], r`Nearest singularity: $2$; $\pm\frac\pi2$; the branch point $-1$; none.`),
    ],
  },
  {
    id: 'ca-u4-4-2',
    title: 'Ordering the Poles',
    intro: 'Orders of zeros and poles subtract.',
    rounds: [
      dial({
        prompt: r`Slide $k$ until $\frac{1-\cos z}{z^k}$ has a pole of order **3** at 0.`,
        label: 'k', range: [1, 8], step: 1, start: 2,
        value: (k) => k - 2, target: 3, tol: 0.5,
        readout: (k) => `order = k − 2 = ${k - 2}${k - 2 <= 0 ? ' (removable)' : ''}`,
        reveal: (k) => `You chose ${k}. 1 − cos z has a zero of order 2, so k = 5 gives a pole of order 3.`,
        why: r`$1-\cos z=\frac{z^2}2-\frac{z^4}{24}+\cdots$.`,
      }),
      sort('Classify the singularity at 0.', ['Removable', 'Pole', 'Essential'], [
        [r`$\frac{\sin z}z$`, 0], [r`$\frac{e^z-1}z$`, 0],
        [r`$\frac1{z^2}$`, 1], [r`$\cot z$`, 1], [r`$\frac{1-\cos z}{z^5}$`, 1],
        [r`$e^{1/z}$`, 2], [r`$\sin\frac1z$`, 2],
      ], 'Count the negative powers in the Laurent series: none, finitely many, or infinitely many.'),
    ],
  },
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'ca-u5-5-1',
    title: 'Tuning a Residue',
    intro: 'At a simple pole the residue is the limit of (z − a)f(z).',
    rounds: [
      dial({
        prompt: r`Slide $a$ until $\operatorname{Res}\Big(\frac1{(z-a)(z-1)},a\Big)$ is **−2**.`,
        label: 'a', range: [-1, 0.9], step: 0.01, start: -0.5,
        value: resAt, target: -2, tol: 0.05,
        readout: (a) => `Res = 1/(a − 1) = ${resAt(a).toFixed(4)}`,
        reveal: (a) => `You chose ${a.toFixed(2)}. 1/(a − 1) = −2 at a = 0.5.`,
        why: r`$(z-a)f(z)=\frac1{z-1}\to\frac1{a-1}$.`,
      }),
      match('Match each function with its residue at 0.', [
        [r`$\frac{\cos z}z$`, '1'],
        [r`$\frac{e^z}{z^3}$`, '1/2'],
        [r`$\frac1{z(z-2)}$`, '−1/2'],
        [r`$\frac{\sin z}{z^4}$`, '−1/6'],
        [r`$z^2$`, '0'],
      ], r`Read the coefficient of $z^{-1}$ from the Laurent series.`),
    ],
  },
  {
    id: 'ca-u5-5-2',
    title: 'The Width of a Resonance',
    intro: 'Residues give the area under a Lorentzian.',
    rounds: [
      dial({
        prompt: r`$\int_{-\infty}^\infty\frac{dx}{x^2+a^2}=\frac\pi a$. Slide $a$ until the integral is **1**.`,
        label: 'a', range: [0.5, 5], step: 0.01, start: 1,
        value: lorentzArea, target: 1, tol: 0.02,
        readout: (a) => `π/a = ${lorentzArea(a).toFixed(4)}`,
        reveal: (a) => `You chose ${a.toFixed(2)}. π/a = 1 at a = π ≈ 3.14.`,
        why: r`The pole $ia$ has residue $\frac1{2ia}$; multiply by $2\pi i$.`,
      }),
      order('Put the residue method for ∫ R(x) dx over ℝ in order.', [
        'Integrate over [−ρ, ρ] closed by a semicircle in the upper half-plane',
        'Find the poles of R in the upper half-plane',
        'Sum their residues and multiply by 2πi',
        'Show the arc integral tends to 0 with the ML bound',
        'Let ρ → ∞ to obtain the real integral',
      ], 'Close the contour, apply the residue theorem, and kill the arc.'),
    ],
  },
  {
    id: 'ca-u5-5-3',
    title: 'Counting Zeros by Turning',
    intro: 'The argument principle counts zeros inside a circle.',
    rounds: [
      dial({
        prompt: r`$p(z)=(z-0.5)(z-1.5)(z-2.5)$. Slide the radius $R$ until exactly **2** zeros lie inside $|z|<R$.`,
        label: 'R', range: [0.1, 3], step: 0.1, start: 0.3,
        value: zerosInside, target: 2, tol: 0.5,
        readout: (R) => `zeros inside = (1/2πi) ∮ p′/p dz = ${zerosInside(R)}`,
        reveal: (R) => `You chose ${R.toFixed(1)}. Any R between 1.5 and 2.5 encloses two zeros.`,
        why: 'The image of the circle under p winds round 0 once for each zero inside.',
      }),
      pick('Pick every statement that follows from the argument principle or Rouché’s theorem.', [
        [r`$z^5+15z+1$ has exactly one zero in $|z|<1$`, true],
        [r`$z^5+15z+1$ has all five zeros in $|z|<2$`, true],
        [r`The image of $|z|=1$ under $z^2$ winds twice round 0`, true],
        ['Every polynomial has a real zero', false],
        [r`$\frac1{2\pi i}\oint\frac{f'}f$ counts poles plus zeros`, false],
      ], 'It counts zeros minus poles, and says nothing about real zeros.'),
    ],
  },
];
