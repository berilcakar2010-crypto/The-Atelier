import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, pick, sort } from './helpers';

const r = String.raw;

/** Length of the catenary y = cosh x from 0 to x. */
export const catenaryLength = (x: number) => Math.sinh(x);
/** Curvature of y = x² at x. */
export const parabolaKappa = (x: number) => 2 / (1 + 4 * x * x) ** 1.5;
/** Torsion of the helix (cos t, sin t, bt). */
export const helixTorsion = (b: number) => b / (1 + b * b);
/** Area of a rectangle of perimeter 4 and width w. */
export const rectArea = (w: number) => w * (2 - w);
/** Area of the torus with R = 2 and tube radius r. */
export const torusArea = (rr: number) => 4 * Math.PI ** 2 * 2 * rr;
/** Mercator length scale at latitude given in degrees. */
export const mercatorScale = (deg: number) => 1 / Math.cos((deg * Math.PI) / 180);

/** Differential Geometry benches, units 1–2. */
export const DG_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'dg-u1-1-1',
    title: 'Measuring a Hanging Chain',
    intro: 'Arclength adds up the speed along a curve.',
    rounds: [
      dial({
        prompt: r`A chain hangs in the shape $y=\cosh x$. Slide the end point $x$ until the chain from $0$ to $x$ is exactly **1** unit long.`,
        label: 'x', range: [0.05, 2], step: 0.01, start: 0.2,
        value: catenaryLength, target: 1, tol: 0.02,
        readout: (x) => `length = sinh(${x.toFixed(2)}) = ${catenaryLength(x).toFixed(4)}`,
        reveal: (x) => `You chose ${x.toFixed(2)}. The length is sinh x, which equals 1 at x = arsinh 1 ≈ 0.881.`,
        why: r`$\sqrt{1+\sinh^2x}=\cosh x$, so the length is $\int_0^x\cosh t\,dt=\sinh x$.`,
      }),
      sort('Regular (velocity never zero) or not?', ['Regular', 'Not regular'], [
        [r`$(t,t^2)$`, 0], [r`$(\cos t,\sin t)$`, 0], [r`$(\cos t,\sin t,t)$`, 0], [r`$(t^3,t)$`, 0],
        [r`$(t^2,t^3)$`, 1], [r`$(t^3,t^3)$`, 1], [r`$(t-\sin t,1-\cos t)$`, 1],
      ], r`Differentiate and look for a $t$ with velocity $0$: here $t=0$ for each of the last three.`),
    ],
  },
  {
    id: 'dg-u1-1-2',
    title: 'The Osculating Circle',
    intro: 'Curvature is one over the radius of the best-fitting circle.',
    rounds: [
      dial({
        prompt: r`Slide $x$ along the parabola $y=x^2$ (with $x\ge0$) until its curvature is exactly **1**, so the osculating circle has radius 1.`,
        label: 'x', range: [0, 2], step: 0.01, start: 1.5,
        value: parabolaKappa, target: 1, tol: 0.05,
        readout: (x) => `κ = 2/(1 + 4x²)^{3/2} = ${parabolaKappa(x).toFixed(4)}`,
        reveal: (x) => `You chose ${x.toFixed(2)}. Solving 2/(1 + 4x²)^{3/2} = 1 gives x ≈ 0.383.`,
        why: r`For a graph $\kappa=|f''|/(1+f'^2)^{3/2}$; here $f'=2x$ and $f''=2$.`,
      }),
      match('Match each curve with its curvature.', [
        ['a straight line', '0'],
        ['a circle of radius 2', '1/2'],
        [r`$y=x^2$ at its vertex`, '2'],
        ['a circle of radius 1/3', '3'],
      ], r`A circle of radius $R$ has $\kappa=1/R$; at a vertex $\kappa=|f''|$.`),
    ],
  },
  {
    id: 'dg-u1-1-3',
    title: 'Twisting a Helix',
    intro: 'Torsion measures how fast a curve leaves its plane.',
    rounds: [
      dial({
        prompt: r`The helix $(\cos t,\sin t,bt)$ has torsion $\tau=b/(1+b^2)$. Slide the pitch $b$ to make the torsion as **large** as possible.`,
        label: 'b', range: [0, 3], step: 0.1, start: 2.5,
        value: helixTorsion, target: 0.5, tol: 0.01,
        readout: (b) => `κ = ${(1 / (1 + b * b)).toFixed(3)}, τ = ${helixTorsion(b).toFixed(3)}`,
        reveal: (b) => `You chose ${b.toFixed(1)}. The torsion is largest, 1/2, at b = 1, when the helix climbs at 45°.`,
        why: r`$\frac{d}{db}\frac{b}{1+b^2}=\frac{1-b^2}{(1+b^2)^2}$ vanishes at $b=1$. A flat circle ($b=0$) and a nearly straight line ($b\to\infty$) both have little torsion.`,
      }),
      match('Match each derivative in the Frenet frame with its formula.', [
        [r`$T'$`, r`$\kappa N$`],
        [r`$N'$`, r`$-\kappa T+\tau B$`],
        [r`$B'$`, r`$-\tau N$`],
        ['a planar curve', r`$\tau=0$`],
      ], 'The Frenet–Serret equations; the matrix of coefficients is antisymmetric.'),
    ],
  },
  {
    id: 'dg-u1-1-4',
    title: 'Fencing a Field',
    intro: 'For a fixed perimeter, the roundest shape holds the most.',
    rounds: [
      dial({
        prompt: 'A rectangular field has 4 units of fence. Slide its width until it encloses the **most** area.',
        label: 'width', range: [0.1, 1.9], step: 0.05, start: 0.3,
        value: rectArea, target: 1, tol: 0.02,
        readout: (w) => `area = ${rectArea(w).toFixed(4)}, roundness 4πA/L² = ${((4 * Math.PI * rectArea(w)) / 16).toFixed(3)}`,
        reveal: (w) => `You chose ${w.toFixed(2)}. The square (width 1) wins with area 1 and roundness π/4 ≈ 0.785; a circle with the same fence would hold 4/π ≈ 1.27.`,
        why: r`$A=w(2-w)$ is largest at $w=1$. The isoperimetric inequality $4\pi A\le L^2$ caps every shape at $L^2/(4\pi)$.`,
      }),
      match('Match each closed curve with its turning number.', [
        ['a circle traced anticlockwise', '1'],
        ['a circle traced clockwise', '−1'],
        ['a figure-eight', '0'],
        ['a circle traced twice anticlockwise', '2'],
      ], r`The turning number is $\frac1{2\pi}\oint k\,ds$, the number of turns of the tangent.`),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'dg-u2-2-1',
    title: 'The Shrinking Parallels',
    intro: 'The area element of a parametrization is the length of a cross product.',
    rounds: [
      dial({
        prompt: r`On the unit sphere, $|\mathbf x_\varphi\times\mathbf x_\theta|=\sin\varphi$. Slide the colatitude $\varphi$ (radians) until the area element is exactly **0.5**.`,
        label: 'φ', range: [0, 1.57], step: 0.01, start: 1.2,
        value: Math.sin, target: 0.5, tol: 0.02,
        readout: (p) => `sin φ = ${Math.sin(p).toFixed(4)}`,
        reveal: (p) => `You chose ${p.toFixed(2)}. sin φ = 1/2 at φ = π/6 ≈ 0.524, that is latitude 60°: a patch there has half the area of a patch of the same size in coordinates at the equator.`,
        why: r`$\mathbf x_\varphi\times\mathbf x_\theta=\sin\varphi\,\mathbf x$, so the area element shrinks to 0 at the poles.`,
      }),
      pick('Pick every parametrization that is regular at the point given.', [
        [r`$(u,v,u^2+v^2)$ at $(0,0)$`, true],
        [r`$(\cos u,\sin u,v)$ at $(0,0)$`, true],
        [r`$(u,u,v)$ at $(0,0)$`, true],
        [r`latitude–longitude on the sphere, at the equator`, true],
        [r`$(u+v,u+v,0)$ at $(0,0)$`, false],
        [r`latitude–longitude on the sphere, at the north pole`, false],
        [r`$(u^2,v,0)$ at $(0,0)$`, false],
      ], r`Regular means $\mathbf x_u\times\mathbf x_v\ne0$. For $(u^2,v,0)$, $\mathbf x_u=(2u,0,0)$ vanishes at $u=0$.`),
    ],
  },
  {
    id: 'dg-u2-2-2',
    title: 'Doughnut and Ball',
    intro: 'Area comes from integrating the area element √(EG − F²).',
    rounds: [
      dial({
        prompt: r`A torus has centre radius $R=2$. Slide its tube radius $r$ until its area equals that of a sphere of radius 2, namely $16\pi\approx50.27$.`,
        label: 'r', range: [0.1, 1.9], step: 0.01, start: 1.5,
        value: torusArea, target: 16 * Math.PI, tol: 1.5,
        readout: (rr) => `torus area 4π²·2·r = ${torusArea(rr).toFixed(2)}`,
        reveal: (rr) => `You chose ${rr.toFixed(2)}. 8π²r = 16π gives r = 2/π ≈ 0.637.`,
        why: r`For the torus $\sqrt{EG-F^2}=r(R+r\cos u)$; integrating over $[0,2\pi]^2$ gives $4\pi^2Rr$.`,
      }),
      match('Match each surface with its first fundamental form.', [
        ['the plane in polar coordinates', r`$dr^2+r^2d\theta^2$`],
        ['the unit sphere', r`$d\varphi^2+\sin^2\varphi\,d\theta^2$`],
        [r`the cylinder $(\cos u,\sin u,v)$`, r`$du^2+dv^2$`],
        [r`the helicoid $(v\cos u,v\sin u,u)$`, r`$(1+v^2)du^2+dv^2$`],
      ], 'Compute E, F and G from the partial derivatives. The cylinder and the plane share a form: they are locally isometric.'),
    ],
  },
  {
    id: 'dg-u2-2-3',
    title: 'The Mapmaker’s Bargain',
    intro: 'A flat map can keep angles or areas, never both.',
    rounds: [
      dial({
        prompt: 'On a Mercator map lengths are stretched by sec(latitude). Slide the latitude until lengths are stretched by exactly **2**.',
        label: 'latitude', unit: '°', range: [0, 80], step: 1, start: 10,
        value: mercatorScale, target: 2, tol: 0.05,
        readout: (d) => `length scale ${mercatorScale(d).toFixed(3)}, area scale ${(mercatorScale(d) ** 2).toFixed(2)}`,
        reveal: (d) => `You chose ${d}°. sec 60° = 2, so at 60° lengths double and areas quadruple.`,
        why: 'Mercator is conformal: it stretches north–south as much as east–west, by sec φ, so area grows by sec² φ.',
      }),
      sort('What does each projection preserve?', ['Angles (conformal)', 'Areas (equal-area)', 'Neither'], [
        ['Mercator', 0], ['Stereographic', 0],
        ['Lambert cylindrical equal-area', 1], ['Mollweide', 1], ['Sinusoidal', 1],
        ['Equirectangular (plate carrée)', 2], ['Gnomonic', 2],
      ], 'No projection is both, because the sphere is curved and the plane is flat. The gnomonic map keeps great circles straight instead.'),
    ],
  },
];
