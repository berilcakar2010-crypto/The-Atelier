import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, pick, sort } from './helpers';

const r = String.raw;
const rad = (d: number) => (d * Math.PI) / 180;

/** Real part of (cos θ + i sin θ)³, θ in degrees. */
export const cubeRe = (deg: number) => Math.cos(3 * rad(deg));
/** Real part of e^{iy}. */
export const expRe = (y: number) => Math.cos(y);
/** Radius of the image of |z| = r under z ↦ 1/z. */
export const invRadius = (rr: number) => 1 / rr;
/** Real part of the quotient conj(h)/h for h at angle φ degrees. */
export const conjQuot = (deg: number) => Math.cos(-2 * rad(deg));
/** Laplacian of x² − a y². */
export const lapQuad = (a: number) => 2 - 2 * a;
/** Steady temperature 100 ln r / ln 4 in the annulus 1 < r < 4. */
export const annulusTemp = (rr: number) => (100 * Math.log(rr)) / Math.log(4);

/** Complex Analysis benches, units 1–2. */
export const CA_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'ca-u1-1-1',
    title: 'Turning by Angles',
    intro: 'Multiplying complex numbers adds their arguments.',
    rounds: [
      dial({
        prompt: r`Slide the angle $\theta$ until $(\cos\theta+i\sin\theta)^3=-1$, a cube root of $-1$.`,
        label: 'θ', range: [0, 100], step: 1, start: 20, unit: '°',
        value: cubeRe, target: -1, tol: 0.05,
        readout: (d) => `Re (cos θ + i sin θ)³ = cos 3θ = ${cubeRe(d).toFixed(4)}`,
        reveal: (d) => `You chose ${d}°. Cubing triples the angle, and 3 × 60° = 180° lands on −1. The other cube roots are at 180° and 300°.`,
        why: r`De Moivre: $(\cos\theta+i\sin\theta)^3=\cos3\theta+i\sin3\theta$.`,
      }),
      match('Match each number with its polar form.', [
        [r`$1+i$`, r`$\sqrt2e^{i\pi/4}$`],
        [r`$-2$`, r`$2e^{i\pi}$`],
        [r`$3i$`, r`$3e^{i\pi/2}$`],
        [r`$1-i\sqrt3$`, r`$2e^{-i\pi/3}$`],
      ], r`Modulus $\sqrt{x^2+y^2}$; argument from the quadrant.`),
    ],
  },
  {
    id: 'ca-u1-1-2',
    title: 'Euler’s Turn',
    intro: 'The exponential wraps the imaginary axis round the unit circle.',
    rounds: [
      dial({
        prompt: r`Slide $y$ until $e^{iy}=-1$.`,
        label: 'y', range: [0, 6], step: 0.01, start: 1,
        value: expRe, target: -1, tol: 0.02,
        readout: (y) => `e^{iy} = ${Math.cos(y).toFixed(4)} + ${Math.sin(y).toFixed(4)}i`,
        reveal: (y) => `You chose ${y.toFixed(2)}. e^{iπ} = −1 at y = π ≈ 3.14.`,
        why: r`$e^{iy}=\cos y+i\sin y$, which is $-1$ when $y=\pi$.`,
      }),
      match('Match each expression with its principal value.', [
        [r`$i^i$`, r`$e^{-\pi/2}\approx0.208$`],
        [r`$\operatorname{Log}(-1)$`, r`$\pi i$`],
        [r`$\cos i$`, r`$\cosh1\approx1.543$`],
        [r`$e^{i\pi/2}$`, r`$i$`],
      ], r`Use $z^w=e^{w\operatorname{Log}z}$, $\operatorname{Log}z=\ln|z|+i\operatorname{Arg}z$ and $\cos z=\frac{e^{iz}+e^{-iz}}2$.`),
    ],
  },
  {
    id: 'ca-u1-1-3',
    title: 'Turning the Plane Inside Out',
    intro: 'Inversion swaps the inside and outside of the unit circle.',
    rounds: [
      dial({
        prompt: r`Slide the radius $r$ of a circle $|z|=r$ until its image under $z\mapsto\frac1z$ has radius **0.25**.`,
        label: 'r', range: [0.5, 8], step: 0.05, start: 1,
        value: invRadius, target: 0.25, tol: 0.01,
        readout: (rr) => `image radius 1/r = ${invRadius(rr).toFixed(4)}`,
        reveal: (rr) => `You chose ${rr.toFixed(2)}. The circle |z| = 4 maps to |w| = 1/4.`,
        why: r`$|1/z|=1/|z|$.`,
      }),
      sort('Does the map preserve angles (and their orientation) at z = 0?', ['Conformal at 0', 'Not conformal at 0'], [
        [r`$e^z$`, 0], [r`$z+1$`, 0], [r`$2iz$`, 0], [r`$\sin z$`, 0],
        [r`$z^2$`, 1], [r`$z^3$`, 1], [r`$\bar z$`, 1],
      ], r`Holomorphic with $f'(0)\ne0$ means conformal. $z^2$ and $z^3$ have $f'(0)=0$; $\bar z$ reverses orientation.`),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'ca-u2-2-1',
    title: 'Approaching from Every Side',
    intro: 'A complex derivative must not depend on the direction of approach.',
    rounds: [
      dial({
        prompt: r`For $f(z)=\bar z$, the difference quotient along direction $\varphi$ is $\bar h/h=e^{-2i\varphi}$. Slide $\varphi$ until the quotient is **−1**, the opposite of its value along the real axis.`,
        label: 'φ', range: [0, 90], step: 1, start: 10, unit: '°',
        value: conjQuot, target: -1, tol: 0.05,
        readout: (d) => `Re(h̄/h) = cos(2φ) = ${conjQuot(d).toFixed(4)}`,
        reveal: (d) => `You chose ${d}°. Along the imaginary axis (φ = 90°) the quotient is −1, along the real axis it is 1: no complex derivative.`,
        why: r`$h=te^{i\varphi}$ gives $\bar h/h=e^{-2i\varphi}$.`,
      }),
      sort('Complex differentiable everywhere, or not?', ['Entire', 'Not entire'], [
        [r`$z^2$`, 0], [r`$e^z$`, 0], [r`$\sin z$`, 0], [r`$z^3-4z+1$`, 0],
        [r`$\bar z$`, 1], [r`$|z|^2$`, 1], [r`$\operatorname{Re}z$`, 1], [r`$\frac1z$`, 1],
      ], r`Test the Cauchy–Riemann equations; $\frac1z$ fails only at 0, which is enough to stop it being entire.`),
    ],
  },
  {
    id: 'ca-u2-2-2',
    title: 'Balancing the Equations',
    intro: 'The real part of a holomorphic function must satisfy Laplace’s equation.',
    rounds: [
      dial({
        prompt: r`Slide $a$ until $u=x^2-ay^2$ can be the real part of a holomorphic function (its Laplacian is **0**).`,
        label: 'a', range: [0, 3], step: 0.01, start: 2.5,
        value: lapQuad, target: 0, tol: 0.05,
        readout: (a) => `Δu = 2 − 2a = ${lapQuad(a).toFixed(3)}`,
        reveal: (a) => `You chose ${a.toFixed(2)}. a = 1 gives u = x² − y² = Re z².`,
        why: r`$u_{xx}+u_{yy}=2-2a$.`,
      }),
      match('Match each u with a harmonic conjugate v (so that u + iv is holomorphic).', [
        [r`$x$`, r`$y$`],
        [r`$x^2-y^2$`, r`$2xy$`],
        [r`$e^x\cos y$`, r`$e^x\sin y$`],
        [r`$x^3-3xy^2$`, r`$3x^2y-y^3$`],
      ], r`Solve $v_y=u_x$, $v_x=-u_y$; the functions are $z$, $z^2$, $e^z$ and $z^3$.`),
    ],
  },
  {
    id: 'ca-u2-2-3',
    title: 'Steady Heat in a Ring',
    intro: 'Radial harmonic functions are a + b ln r.',
    rounds: [
      dial({
        prompt: r`A ring $1<r<4$ has its inner edge at 0 °C and outer edge at 100 °C. Slide $r$ to the circle where the steady temperature is **50 °C**.`,
        label: 'r', range: [1, 4], step: 0.01, start: 3.5,
        value: annulusTemp, target: 50, tol: 1,
        readout: (rr) => `T = 100 ln r / ln 4 = ${annulusTemp(rr).toFixed(2)} °C`,
        reveal: (rr) => `You chose ${rr.toFixed(2)}. ln r = ½ ln 4 at r = 2, not at the midpoint 2.5.`,
        why: r`$\Delta(\ln r)=0$ away from 0, and $a+b\ln r$ fits the two boundary values.`,
      }),
      pick('Pick every harmonic function (on the plane, or away from 0 where needed).', [
        [r`$x^2-y^2$`, true],
        [r`$e^x\sin y$`, true],
        [r`$xy$`, true],
        [r`$\ln(x^2+y^2)$`, true],
        [r`$x^2+y^2$`, false],
        [r`$x^3$`, false],
        [r`$e^x$`, false],
      ], r`Compute $u_{xx}+u_{yy}$: the last three give $4$, $6x$ and $e^x$.`),
    ],
  },
];
