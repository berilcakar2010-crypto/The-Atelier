import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, pick, sort } from './helpers';

const r = String.raw;
const rad = (d: number) => (d * Math.PI) / 180;

/** Normal curvature of z = x² + 3y² at the origin, direction θ in degrees. */
export const eulerKappa = (deg: number) => 2 * Math.cos(rad(deg)) ** 2 + 6 * Math.sin(rad(deg)) ** 2;
/** Gaussian curvature of the torus with R = 3, r = 1 at tube angle u (degrees). */
export const torusK = (deg: number) => Math.cos(rad(deg)) / (3 + Math.cos(rad(deg)));
/** Circumference of a geodesic circle of radius 1 on a surface of constant curvature K. */
export function geodesicCircle(K: number): number {
  if (Math.abs(K) < 1e-9) return 2 * Math.PI;
  const s = Math.sqrt(Math.abs(K));
  return K > 0 ? (2 * Math.PI * Math.sin(s)) / s : (2 * Math.PI * Math.sinh(s)) / s;
}
/** Length of the geodesic on the unit cylinder that climbs h in one turn. */
export const cylinderGeodesic = (h: number) => Math.hypot(2 * Math.PI, h);
/** Angle sum in degrees of a geodesic triangle of the given area on the unit sphere. */
export const sphereAngleSum = (area: number) => 180 + (area * 180) / Math.PI;
/** Stereographic image of the point at angle θ (degrees) on the unit circle, projected from (0, 1). */
export const stereo = (deg: number) => Math.cos(rad(deg)) / (1 - Math.sin(rad(deg)));
/** Derivative of x² + y² at (1, 2) in the unit direction at angle θ (degrees). */
export const dirDeriv = (deg: number) => 2 * Math.cos(rad(deg)) + 4 * Math.sin(rad(deg));
/** Hyperbolic distance from (0, 1) to (0, y). */
export const hypVertical = (y: number) => Math.log(y);
/** Foucault rotation in degrees per sidereal day at latitude φ (degrees). */
export const foucault = (deg: number) => 360 * Math.sin(rad(deg));
/** Independent components of the Riemann tensor in n dimensions. */
export const riemannCount = (n: number) => (n * n * (n * n - 1)) / 12;

/** Differential Geometry benches, units 3–5. */
export const DG_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'dg-u3-3-1',
    title: 'Turning the Cutting Plane',
    intro: 'Normal curvature changes with direction, by Euler’s formula.',
    rounds: [
      dial({
        prompt: r`Cut the dish $z=x^2+3y^2$ at the origin with a vertical plane at angle $\theta$ to the $x$-axis. Turn the plane until the normal curvature is exactly **4**.`,
        label: 'θ', unit: '°', range: [0, 90], step: 1, start: 10,
        value: eulerKappa, target: 4, tol: 0.05,
        readout: (d) => `κₙ = 2cos²θ + 6sin²θ = ${eulerKappa(d).toFixed(3)}`,
        reveal: (d) => `You chose ${d}°. At 45° the two principal curvatures 2 and 6 are weighted equally: (2 + 6)/2 = 4, the mean curvature.`,
        why: r`Euler’s formula $\kappa_n=\kappa_1\cos^2\theta+\kappa_2\sin^2\theta$ with $\kappa_1=2$, $\kappa_2=6$.`,
      }),
      match('Match each surface with the image of its Gauss map.', [
        ['a plane', 'a single point'],
        ['a cylinder', 'a great circle'],
        ['a sphere', 'the whole sphere'],
        ['a cone', 'a circle that is not a great circle'],
      ], 'The Gauss map records the directions the normal takes.'),
    ],
  },
  {
    id: 'dg-u3-3-2',
    title: 'Walking Round a Doughnut',
    intro: 'The torus is curved both ways.',
    rounds: [
      dial({
        prompt: r`On the torus with $R=3$, $r=1$, the Gaussian curvature at tube angle $u$ is $K=\cos u/(3+\cos u)$. Slide $u$ from the outer equator ($u=0$) to the circle where $K=0$.`,
        label: 'u', unit: '°', range: [0, 180], step: 5, start: 20,
        value: torusK, target: 0, tol: 0.01,
        readout: (d) => `K = ${torusK(d).toFixed(4)} (${torusK(d) > 1e-9 ? 'elliptic' : torusK(d) < -1e-9 ? 'hyperbolic' : 'parabolic'})`,
        reveal: (d) => `You chose ${d}°. K = 0 on the top circle u = 90°, where the elliptic outside meets the hyperbolic inside.`,
        why: r`$K=\dfrac{\cos u}{r(R+r\cos u)}$ changes sign with $\cos u$.`,
      }),
      sort('Sort the points by the sign of their Gaussian curvature.', ['K > 0', 'K < 0', 'K = 0'], [
        ['any point of a sphere', 0], ['any point of an ellipsoid', 0], ['the outer equator of a torus', 0],
        [r`the origin on $z=xy$`, 1], ['any point of a catenoid', 1], ['the inner equator of a torus', 1],
        ['any point of a cylinder', 2], ['a point of a cone away from its tip', 2], ['any point of a plane', 2],
      ], r`$K=\kappa_1\kappa_2$: same signs give $K>0$, opposite signs $K<0$, a zero principal curvature $K=0$.`),
    ],
  },
  {
    id: 'dg-u3-3-3',
    title: 'The Ant’s Tape Measure',
    intro: 'Curvature can be measured from inside the surface.',
    rounds: [
      dial({
        prompt: r`An ant walks out 1 unit from a point in every direction and measures the circle it traces: circumference $2\pi\sin1\approx5.287$. Slide the constant curvature $K$ of its world until the prediction matches.`,
        label: 'K', range: [-1, 2], step: 0.1, start: -0.5,
        value: geodesicCircle, target: 2 * Math.PI * Math.sin(1), tol: 0.03,
        readout: (k) => `predicted circumference = ${geodesicCircle(k).toFixed(4)}`,
        reveal: (k) => `You chose ${k.toFixed(1)}. Only K = 1, a unit sphere, gives 2π sin 1. Positive curvature makes circles shorter than 2πρ, negative curvature longer.`,
        why: r`With constant $K>0$ a geodesic circle of radius $\rho$ has length $2\pi\sin(\sqrt K\rho)/\sqrt K$; with $K<0$, $\sinh$ replaces $\sin$.`,
      }),
      pick('Pick every quantity an ant living on the surface could measure (an intrinsic quantity).', [
        ['the Gaussian curvature', true],
        ['the lengths of curves', true],
        ['the angle sums of geodesic triangles', true],
        ['which curves are geodesics', true],
        ['the mean curvature', false],
        ['the unit normal vector', false],
        ['the two principal curvatures separately', false],
      ], 'Intrinsic quantities depend only on the first fundamental form; the Theorema Egregium puts K among them.'),
    ],
  },
  {
    id: 'dg-u3-3-4',
    title: 'Unrolling the Cylinder',
    intro: 'Geodesics on a cylinder are straight lines on the unrolled sheet.',
    rounds: [
      dial({
        prompt: r`On the unit cylinder, a geodesic makes one full turn while climbing a height $h$. Slide $h$ until the geodesic is exactly $4\pi\approx12.57$ long.`,
        label: 'h', range: [0, 15], step: 0.1, start: 2,
        value: cylinderGeodesic, target: 4 * Math.PI, tol: 0.1,
        readout: (h) => `length √((2π)² + h²) = ${cylinderGeodesic(h).toFixed(3)}`,
        reveal: (h) => `You chose ${h.toFixed(1)}. Unrolled, the geodesic is the hypotenuse of a right triangle with sides 2π and h: h = 2π√3 ≈ 10.88.`,
        why: 'The cylinder is locally isometric to the plane, so its geodesics unroll to straight lines.',
      }),
      sort('Geodesic on its surface, or not?', ['Geodesic', 'Not a geodesic'], [
        ['the equator of a sphere', 0], ['a meridian of a sphere', 0], ['a helix on a cylinder', 0], ['a horizontal circle on a cylinder', 0], ['a straight line in a plane', 0],
        ['the parallel at latitude 45° on a sphere', 1], ['a small circle on a sphere', 1], ['a circle in a plane', 1],
      ], 'Geodesics have no sideways curvature within the surface. A horizontal circle on a cylinder unrolls to a straight line.'),
    ],
  },
  {
    id: 'dg-u3-3-5',
    title: 'Triangles on a Globe',
    intro: 'On a sphere, angle excess is area.',
    rounds: [
      dial({
        prompt: 'Slide the area of a geodesic triangle on the unit sphere until its angle sum is exactly **270°**.',
        label: 'area', range: [0, 3], step: 0.01, start: 0.5,
        value: sphereAngleSum, target: 270, tol: 0.5,
        readout: (a) => `angle sum = 180° + ${((a * 180) / Math.PI).toFixed(2)}° = ${sphereAngleSum(a).toFixed(2)}°`,
        reveal: (a) => `You chose ${a.toFixed(2)}. An excess of 90° = π/2 needs area π/2 ≈ 1.571: one-eighth of the sphere, the triangle with three right angles.`,
        why: r`Gauss–Bonnet: $\alpha+\beta+\gamma=\pi+\iint_TK\,dA$, and $K=1$.`,
      }),
      match('Match each closed surface with its total Gaussian curvature.', [
        ['a sphere', r`$4\pi$`],
        ['a torus', r`$0$`],
        ['a surface of genus 2', r`$-4\pi$`],
        ['a surface of genus 3', r`$-8\pi$`],
      ], r`$\iint K\,dA=2\pi\chi=4\pi(1-g)$.`),
    ],
  },
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'dg-u4-4-1',
    title: 'Projecting the Circle',
    intro: 'Stereographic projection gives a chart of the circle missing one point.',
    rounds: [
      dial({
        prompt: r`Project the unit circle from its top point $(0,1)$ onto the $x$-axis. Slide the angle $\theta$ of the point $(\cos\theta,\sin\theta)$ until its image is $u=3$.`,
        label: 'θ', unit: '°', range: [-80, 80], step: 1, start: -40,
        value: stereo, target: 3, tol: 0.05,
        readout: (d) => `u = cos θ/(1 − sin θ) = ${stereo(d).toFixed(3)}`,
        reveal: (d) => `You chose ${d}°. u = 3 at the point (0.6, 0.8), θ ≈ 53.1°. Points near the top are sent far away; the top point itself is missed.`,
        why: r`The line through $(0,1)$ and $(\cos\theta,\sin\theta)$ meets the axis at $u=\cos\theta/(1-\sin\theta)$.`,
      }),
      sort('Manifold or not?', ['Manifold', 'Not a manifold'], [
        ['a circle', 0], ['a sphere', 0], ['a torus', 0], ['an open disc', 0], ['an open Möbius band', 0],
        ['two lines crossing at a point', 1], [r`the double cone $x^2+y^2=z^2$`, 1], ['a figure-eight', 1],
      ], 'A manifold looks like ℝⁿ near every point; crossings and cone points do not.'),
    ],
  },
  {
    id: 'dg-u4-4-2',
    title: 'The Level Direction',
    intro: 'A tangent vector differentiates functions.',
    rounds: [
      dial({
        prompt: r`At $(1,2)$, turn the unit vector $(\cos\theta,\sin\theta)$ until its derivative of $f=x^2+y^2$ is **zero**, so it points along the level circle.`,
        label: 'θ', unit: '°', range: [0, 180], step: 0.5, start: 30,
        value: dirDeriv, target: 0, tol: 0.1,
        readout: (d) => `v(f) = 2cos θ + 4sin θ = ${dirDeriv(d).toFixed(3)}`,
        reveal: (d) => `You chose ${d}°. v(f) = 0 when v is perpendicular to the gradient (2, 4): θ ≈ 153.4°.`,
        why: r`As a derivation, $v=\cos\theta\,\partial_x+\sin\theta\,\partial_y$ gives $v(f)=\nabla f\cdot v$.`,
      }),
      match('Match each kind of zero of a vector field with its index.', [
        ['a source', '+1'],
        ['a saddle', '−1'],
        [r`a dipole, like $z\mapsto z^2$`, '+2'],
        [r`a monkey saddle, like $z\mapsto\bar z^2$`, '−2'],
      ], 'The index counts the turns of the field round a small loop about the zero. By Poincaré–Hopf the indices add up to χ.'),
    ],
  },
  {
    id: 'dg-u4-4-3',
    title: 'Measuring with a 2-Form',
    intro: 'dx ∧ dy measures signed area.',
    rounds: [
      dial({
        prompt: r`Two unit vectors meet at angle $\theta$. Slide $\theta$ until $dx\wedge dy(u,v)=\tfrac12$.`,
        label: 'θ', unit: '°', range: [0, 90], step: 1, start: 70,
        value: (d) => Math.sin(rad(d)), target: 0.5, tol: 0.01,
        readout: (d) => `dx∧dy(u, v) = sin θ = ${Math.sin(rad(d)).toFixed(4)}`,
        reveal: (d) => `You chose ${d}°. The parallelogram on two unit vectors has area sin θ, which is 1/2 at 30°.`,
        why: r`$dx\wedge dy(u,v)=u^1v^2-u^2v^1$ is the signed area of the parallelogram.`,
      }),
      match('Match each object with its tensor type (k, l), that is, k upper and l lower indices.', [
        ['a tangent vector', '(1, 0)'],
        [r`the differential $df$`, '(0, 1)'],
        ['a Riemannian metric', '(0, 2)'],
        ['a linear map of the tangent space', '(1, 1)'],
      ], 'Type (k, l) has k upper and l lower indices.'),
    ],
  },
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'dg-u5-5-1',
    title: 'Climbing the Half-Plane',
    intro: 'Hyperbolic distance grows logarithmically upward.',
    rounds: [
      dial({
        prompt: r`In the upper half-plane with $ds^2=(dx^2+dy^2)/y^2$, slide the height $y$ until $(0,y)$ is hyperbolic distance **2** from $(0,1)$.`,
        label: 'y', range: [1, 12], step: 0.05, start: 2,
        value: hypVertical, target: 2, tol: 0.01,
        readout: (y) => `distance ln y = ${hypVertical(y).toFixed(4)}`,
        reveal: (y) => `You chose ${y.toFixed(2)}. ln y = 2 at y = e² ≈ 7.39: two hyperbolic units cover over six Euclidean ones.`,
        why: r`Along a vertical line $ds=dy/y$, so the distance is $\int_1^y dt/t=\ln y$.`,
      }),
      pick('Pick every statement true in the hyperbolic plane.', [
        ['The angles of a triangle add up to less than π.', true],
        ['Through a point off a line pass infinitely many lines that never meet it.', true],
        ['Every triangle has area less than π.', true],
        ['Similar triangles are congruent.', true],
        ['The angles of a triangle add up to π.', false],
        ['A circle of radius r has circumference 2πr.', false],
        ['Rectangles exist.', false],
      ], 'With K = −1, Gauss–Bonnet gives area = π − angle sum; so angles fix the area and indeed the triangle, and four right angles are impossible.'),
    ],
  },
  {
    id: 'dg-u5-5-2',
    title: 'Foucault’s Pendulum',
    intro: 'Parallel transport round a latitude circle turns the swing plane.',
    rounds: [
      dial({
        prompt: 'Slide the latitude until a Foucault pendulum turns through exactly **180°** per sidereal day.',
        label: 'latitude', unit: '°', range: [0, 90], step: 0.5, start: 10,
        value: foucault, target: 180, tol: 1,
        readout: (d) => `turn per day = 360° × sin φ = ${foucault(d).toFixed(1)}°`,
        reveal: (d) => `You chose ${d}°. sin φ = 1/2 at 30°. The cap above the latitude circle has area 2π(1 − cos 60°) = π, matching a half turn.`,
        why: 'The swing plane is parallel-transported round the latitude circle; the holonomy equals the enclosed curvature.',
      }),
      match('Match each Christoffel symbol with its value.', [
        [r`$\Gamma^r_{\theta\theta}$ in polar coordinates`, r`$-r$`],
        [r`$\Gamma^\theta_{r\theta}$ in polar coordinates`, r`$1/r$`],
        [r`$\Gamma^\theta_{\phi\phi}$ on the unit sphere`, r`$-\sin\theta\cos\theta$`],
        [r`$\Gamma^\phi_{\theta\phi}$ on the unit sphere`, r`$\cot\theta$`],
      ], r`$\Gamma^k_{ij}=\tfrac12g^{kl}(\partial_ig_{jl}+\partial_jg_{il}-\partial_lg_{ij})$.`),
    ],
  },
  {
    id: 'dg-u5-5-3',
    title: 'Counting Curvature',
    intro: 'Curvature needs more numbers as dimension grows.',
    rounds: [
      dial({
        prompt: 'Slide the dimension n until the Riemann tensor has exactly **20** independent components, as in spacetime.',
        label: 'n', range: [2, 6], step: 1, start: 2,
        value: riemannCount, target: 20, tol: 0.5,
        readout: (n) => `n²(n² − 1)/12 = ${riemannCount(n)}`,
        reveal: (n) => `You chose ${n}. Four dimensions give 20: 10 in the Ricci tensor, set by matter, and 10 in the Weyl tensor.`,
        why: 'The symmetries of the Riemann tensor cut n⁴ components down to n²(n² − 1)/12: 1 for surfaces, 6 in 3D, 20 in 4D.',
      }),
      match('Match each curvature tensor with what it measures.', [
        ['the Riemann tensor', 'the rotation of vectors parallel-transported round small loops'],
        ['the Ricci tensor', 'how the volume of a small ball of geodesics differs from flat space'],
        ['the scalar curvature', 'on a surface, twice the Gaussian curvature'],
        ['the Einstein tensor', 'the side of Einstein’s equation set equal to 8πG/c⁴ times the energy–momentum tensor'],
      ], 'Each is a contraction or combination of the one before.'),
    ],
  },
];
