import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;
const DEG = Math.PI / 180;
const C = 2.998e8;
const G = 6.674e-11;

/** x-coordinate of a point at r = 5 and polar angle θ (degrees). */
export const polarX = (theta: number) => 5 * Math.cos(theta * DEG);
/** Lorentz factor for speed v (units of c). */
export const gammaOf = (v: number) => 1 / Math.sqrt(1 - v * v);
/** Holonomy (degrees) round the circle of colatitude θ (degrees) on a sphere. */
export const holonomyDeg = (theta: number) => 360 * (1 - Math.cos(theta * DEG));
/** Proper time (years) of a twin travelling at v (units of c) for 10 years of Earth time. */
export const twinTau = (v: number) => 10 * Math.sqrt(1 - v * v);
/** Gravitational frequency shift gh/c² over height h (m), in units of 10⁻¹⁵. */
export const shiftOver = (h: number) => (9.8 * h) / C ** 2 / 1e-15;
/** Ricci scalar 2/R² of a sphere of radius R (m), in units of 10⁻² m⁻². */
export const sphereRicci = (R: number) => 2 / (R * R) / 1e-2;
/** Energy density of dust seen moving at v, relative to its rest value. */
export const dustBoost = (v: number) => 1 / (1 - v * v);
/** Curvature 8πGρ/c² (units of 10⁻²⁰ m⁻²) for ρ in units of 1000 kg/m³. */
export const curvOfRho = (rho: number) => (8 * Math.PI * G * rho * 1000) / C ** 2 / 1e-20;
/** Dimensionless potential GM☉/(rc²), in units of 10⁻⁶, at r solar radii. */
export const sunPotential = (rSun: number) => (G * 1.989e30) / (rSun * 6.957e8 * C ** 2) / 1e-6;

export const GR_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'gr-u1-1-1',
    title: 'Chart a Point',
    intro: 'Polar coordinates (r, θ) label the plane through x = r cos θ, y = r sin θ. Take r = 5.',
    rounds: [
      dial({
        prompt: r`Slide the polar angle until the point has **x = 3**.`,
        label: 'θ', unit: '°', range: [0, 90], step: 0.01, start: 20,
        value: polarX, target: 3, tol: 0.01,
        readout: (x) => `x = ${polarX(x).toFixed(4)}`,
        reveal: (x) => `You chose ${x.toFixed(2)}°. The answer is about 53.13°: the point (3, 4).`,
        why: 'x = r cos θ, so cos θ = 3/5.',
      }),
      order('Put these points in order of the spherical volume factor r² sin θ, smallest first.', [
        'r = 1, θ = 90°',
        'r = 2, θ = 30°',
        'r = 2, θ = 90°',
        'r = 3, θ = 30°',
        'r = 3, θ = 60°',
      ], 'The volume element is r² sin θ dr dθ dφ: 1, 2, 4, 4.5 and 7.79.'),
    ],
  },
  {
    id: 'gr-u1-1-2',
    title: 'Boost a Four-Vector',
    intro: 'A particle at rest has four-velocity (c, 0, 0, 0). Seen from a frame moving at v, its time component is γc.',
    rounds: [
      dial({
        prompt: r`Slide the speed until the time component doubles: **γ = 2**.`,
        label: 'v', unit: 'c', range: [0, 0.99], step: 0.0001, start: 0.5,
        value: gammaOf, target: 2, tol: 0.005,
        readout: (x) => `γ = ${gammaOf(x).toFixed(4)}`,
        reveal: (x) => `You chose ${x.toFixed(4)}c. The answer is √3/2 ≈ 0.8660c.`,
        why: 'γ = 1/√(1 − v²/c²) = 2 needs v²/c² = 3/4.',
      }),
      match('Match each kind of tensor in 4 dimensions with its number of independent components.', [
        ['A scalar', '1'],
        ['A vector', '4'],
        ['A symmetric rank-2 tensor', '10'],
        ['An antisymmetric rank-2 tensor', '6'],
        ['A general rank-3 tensor', '64'],
      ], 'nᵏ in general; n(n + 1)/2 and n(n − 1)/2 for symmetric and antisymmetric pairs.'),
    ],
  },
  {
    id: 'gr-u1-1-3',
    title: 'Carry a Vector round the Globe',
    intro: 'A vector parallel-transported round the circle of colatitude θ on a sphere comes back turned by 2π(1 − cos θ).',
    rounds: [
      dial({
        prompt: r`Slide the colatitude until the vector comes back turned by **90°**.`,
        label: 'θ', unit: '°', range: [0, 90], step: 0.01, start: 70,
        value: holonomyDeg, target: 90, tol: 0.5,
        readout: (x) => `turned by ${holonomyDeg(x).toFixed(2)}°`,
        reveal: (x) => `You chose ${x.toFixed(2)}°. The answer is arccos(3/4) ≈ 41.41°.`,
        why: 'The turn equals the solid angle enclosed by the loop.',
      }),
      sort(r`Which Christoffel symbols of the flat plane in polar coordinates ($ds^2=dr^2+r^2d\theta^2$) are non-zero?`, ['Zero', 'Non-zero'], [
        [r`$\Gamma^r_{rr}$`, 0],
        [r`$\Gamma^r_{r\theta}$`, 0],
        [r`$\Gamma^\theta_{rr}$`, 0],
        [r`$\Gamma^\theta_{\theta\theta}$`, 0],
        [r`$\Gamma^r_{\theta\theta}$`, 1],
        [r`$\Gamma^\theta_{r\theta}$`, 1],
      ], 'Only g_θθ = r² depends on a coordinate, giving Γ^r_θθ = −r and Γ^θ_rθ = 1/r.'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'gr-u2-2-1',
    title: 'Age the Travelling Twin',
    intro: 'A twin travels at speed v for 10 years of Earth time and ages 10√(1 − v²/c²) years.',
    rounds: [
      dial({
        prompt: r`Slide the speed until the twin ages **6 years**.`,
        label: 'v', unit: 'c', range: [0, 0.99], step: 0.0001, start: 0.3,
        value: twinTau, target: 6, tol: 0.01,
        readout: (x) => `τ = ${twinTau(x).toFixed(3)} years`,
        reveal: (x) => `You chose ${x.toFixed(4)}c. The answer is 0.8c.`,
        why: 'The faster path between the same events has less proper time.',
      }),
      order('Two events are 10 years apart at the same place. Put these paths between them in order of proper time, longest first.', [
        'Staying at rest (the geodesic)',
        'Out and back at 0.3c',
        'Out and back at 0.6c',
        'Out and back at 0.8c',
        'Out and back at 0.99c',
      ], 'τ = 10√(1 − v²/c²): the geodesic maximises proper time.'),
    ],
  },
  {
    id: 'gr-u2-2-2',
    title: 'Climb the Tower',
    intro: 'A clock higher by h runs faster by the fraction gh/c², with g = 9.8 m/s².',
    rounds: [
      dial({
        prompt: r`Slide the height until the shift is **10⁻¹⁵**.`,
        label: 'h', unit: 'm', range: [0, 50], step: 0.01, start: 30,
        value: shiftOver, target: 1, tol: 0.005,
        readout: (x) => `Δf/f = ${shiftOver(x).toFixed(4)} × 10⁻¹⁵`,
        reveal: (x) => `You chose ${x.toFixed(2)} m. The answer is about 9.17 m.`,
        why: 'The shift grows in proportion to height.',
      }),
      order('Put these clocks in order of rate relative to a distant clock, fastest first (ignore the Earth’s rotation).', [
        'Far from all masses, at rest',
        'A GPS satellite (r = 26 571 km, v = 3.87 km/s)',
        'On a mountain 3 km high',
        'At sea level',
        'On the ISS (r = 6771 km, v = 7.66 km/s)',
      ], 'The rate falls by GM/(rc²) + v²/(2c²); the ISS’s speed outweighs its height.'),
    ],
  },
  {
    id: 'gr-u2-2-3',
    title: 'Measure a Curved Surface',
    intro: 'A sphere of radius R has Ricci scalar 2/R².',
    rounds: [
      dial({
        prompt: r`Slide the radius until the curvature is **0.02 m⁻²**.`,
        label: 'R', unit: 'm', range: [1, 50], step: 0.01, start: 3,
        value: sphereRicci, target: 2, tol: 0.02,
        readout: (x) => `R = ${sphereRicci(x).toFixed(4)} × 10⁻² m⁻²`,
        reveal: (x) => `You chose ${x.toFixed(2)} m. The answer is 10 m.`,
        why: 'Curvature falls as the inverse square of the radius.',
      }),
      match('Match each dimension with the number of independent components of the Riemann tensor.', [
        ['2 dimensions', '1'],
        ['3 dimensions', '6'],
        ['4 dimensions', '20'],
        ['5 dimensions', '50'],
      ], 'N = n²(n² − 1)/12.'),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'gr-u3-3-1',
    title: 'Boost a Cloud of Dust',
    intro: 'Dust of rest energy density ρc², seen moving at v, has T⁰⁰ = γ²ρc²: one γ for the energy, one for the contracted volume.',
    rounds: [
      dial({
        prompt: r`Slide the speed until $T^{00}$ is **three times** its rest value.`,
        label: 'v', unit: 'c', range: [0, 0.99], step: 0.0001, start: 0.5,
        value: dustBoost, target: 3, tol: 0.01,
        readout: (x) => `T⁰⁰/ρc² = ${dustBoost(x).toFixed(4)}`,
        reveal: (x) => `You chose ${x.toFixed(4)}c. The answer is √(2/3) ≈ 0.8165c.`,
        why: 'γ² = 1/(1 − v²/c²) = 3 needs v²/c² = 2/3.',
      }),
      order('Put these in order of w = p/(ρc²), largest first.', [
        'A stiff fluid (p = ρc²)',
        'Radiation',
        'Hydrogen gas at 300 K',
        'Cold dust',
        'A cosmological constant',
      ], 'w = 1, 1/3, about 3 × 10⁻¹¹, 0 and −1.'),
    ],
  },
  {
    id: 'gr-u3-3-2',
    title: 'Bend Spacetime with Matter',
    intro: 'Matter of density ρ produces curvature of order 8πGρ/c².',
    rounds: [
      dial({
        prompt: r`Slide the density until the curvature is **10⁻²⁰ m⁻²**.`,
        label: 'ρ', unit: '× 1000 kg/m³', range: [0, 2000], step: 0.1, start: 1000,
        value: curvOfRho, target: 1, tol: 0.002,
        readout: (x) => `curvature = ${curvOfRho(x).toFixed(4)} × 10⁻²⁰ m⁻²`,
        reveal: (x) => `You chose ${x.toFixed(1)} × 1000 kg/m³. The answer is about 5.36 × 10⁵ kg/m³, like white-dwarf matter.`,
        why: 'Spacetime is stiff: it takes dense matter to curve it noticeably.',
      }),
      sort('Do the vacuum equations R_μν = 0 hold here?', ['Vacuum (R_μν = 0)', 'Not vacuum'], [
        ['Empty space far from any star', 0],
        ['Just outside an isolated black hole, with no gas around', 0],
        ['Outside an isolated planet, with no light or gas around', 0],
        ['Inside the Sun', 1],
        ['Inside a neutron star', 1],
        ['A region filled with light', 1],
        ['Inside a glass of water', 1],
      ], 'R_μν vanishes where T_μν does (with Λ = 0); light has energy, so it counts as a source.'),
    ],
  },
  {
    id: 'gr-u3-3-3',
    title: 'Find the Weak-Field Edge',
    intro: 'The dimensionless potential GM☉/(rc²) measures how relativistic the Sun’s field is at radius r.',
    rounds: [
      dial({
        prompt: r`Slide the radius until $GM_\odot/(rc^2)$ is **10⁻⁶**.`,
        label: 'r', unit: 'R☉', range: [1, 10], step: 0.001, start: 5,
        value: sunPotential, target: 1, tol: 0.005,
        readout: (x) => `GM/(rc²) = ${sunPotential(x).toFixed(4)} × 10⁻⁶`,
        reveal: (x) => `You chose ${x.toFixed(3)} R☉. The answer is about 2.12 R☉.`,
        why: 'The potential falls as 1/r.',
      }),
      order('Put these bodies in order of GM/(Rc²) at their surface, largest first.', [
        'A neutron star (1.4 M☉, 12 km)',
        'A white dwarf (0.6 M☉, 6371 km)',
        'The Sun (1 M☉, 695 700 km)',
        'Jupiter (1.898 × 10²⁷ kg, 69 911 km)',
        'The Earth (5.972 × 10²⁴ kg, 6371 km)',
      ], 'Compactness is mass over radius: 0.17, 1.4 × 10⁻⁴, 2.1 × 10⁻⁶, 2.0 × 10⁻⁸ and 7.0 × 10⁻¹⁰.'),
    ],
  },
];
