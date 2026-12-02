import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Section-level sources for every Multivariable Calculus topic. Section titles
 * come from the contents of OpenStax Calculus Volume 3 and the session list of
 * MIT OpenCourseWare 18.02SC (Fall 2010). The full verification report is
 * docs/verification/multivariable-calculus.md.
 */

const OS: Record<string, string> = {
  '2.1': 'Vectors in the Plane', '2.2': 'Vectors in Three Dimensions', '2.3': 'The Dot Product', '2.4': 'The Cross Product', '2.5': 'Equations of Lines and Planes in Space', '2.6': 'Quadric Surfaces', '2.7': 'Cylindrical and Spherical Coordinates',
  '3.1': 'Vector-Valued Functions and Space Curves', '3.2': 'Calculus of Vector-Valued Functions', '3.3': 'Arc Length and Curvature', '3.4': 'Motion in Space',
  '4.1': 'Functions of Several Variables', '4.2': 'Limits and Continuity', '4.3': 'Partial Derivatives', '4.4': 'Tangent Planes and Linear Approximations', '4.5': 'The Chain Rule', '4.6': 'Directional Derivatives and the Gradient', '4.7': 'Maxima/Minima Problems', '4.8': 'Lagrange Multipliers',
  '5.1': 'Double Integrals over Rectangular Regions', '5.2': 'Double Integrals over General Regions', '5.3': 'Double Integrals in Polar Coordinates', '5.4': 'Triple Integrals', '5.5': 'Triple Integrals in Cylindrical and Spherical Coordinates', '5.6': 'Calculating Centers of Mass and Moments of Inertia', '5.7': 'Change of Variables in Multiple Integrals',
  '6.1': 'Vector Fields', '6.2': 'Line Integrals', '6.3': 'Conservative Vector Fields', '6.4': 'Green’s Theorem', '6.5': 'Divergence and Curl', '6.6': 'Surface Integrals', '6.7': 'Stokes’ Theorem', '6.8': 'The Divergence Theorem',
};

const S: Record<number, string> = {
  1: 'Vectors', 2: 'Dot Products', 3: 'Uses of the Dot Product: Lengths and Angles', 4: 'Vector Components', 5: 'Area and Determinants in 2D', 6: 'Volumes and Determinants in Space', 7: 'Cross Products', 8: 'Equations of Planes',
  12: 'Equations of Planes II', 15: 'Equations of Lines', 16: 'Intersection of a Line and a Plane', 17: 'General Parametric Equations; the Cycloid', 19: 'Velocity and Acceleration', 20: 'Velocity and Arc Length', 21: 'Kepler’s Second Law',
  24: 'Functions of Two Variables: Graphs', 25: 'Level Curves and Contour Plots', 26: 'Partial Derivatives', 27: 'Approximation Formula', 28: 'Optimization Problems', 29: 'Least Squares', 30: 'Second Derivative Test', 31: 'Example',
  32: 'Total Differentials and the Chain Rule', 33: 'Examples', 34: 'The Chain Rule with More Variables', 35: 'Gradient: Definition, Perpendicular to Level Curves', 36: 'Proof', 37: 'Example', 38: 'Directional Derivatives',
  39: 'Statement of Lagrange Multipliers and Example', 40: 'Proof of Lagrange Multipliers', 41: 'Advanced Example',
  47: 'Definition of Double Integration', 48: 'Examples of Double Integration', 49: 'Exchanging the Order of Integration', 50: 'Double Integrals in Polar Coordinates', 51: 'Applications: Mass and Average Value', 52: 'Applications: Moment of Inertia',
  53: 'Change of Variables', 54: 'Example: Polar Coordinates', 55: 'Example', 56: 'Vector Fields', 57: 'Work and Line Integrals', 58: 'Geometric Approach', 59: 'Example: Line Integrals for Work', 60: 'Fundamental Theorem for Line Integrals',
  61: 'Conservative Fields, Path Independence, Exact Differentials', 62: 'Gradient Fields', 63: 'Potential Functions', 64: 'Curl', 65: 'Green’s Theorem', 67: 'Proof of Green’s Theorem', 68: 'Planimeter: Green’s Theorem and Area',
  71: 'Extended Green’s Theorem: Boundaries with Multiple Pieces', 72: 'Simply Connected Regions and Conservative', 74: 'Triple Integrals: Rectangular and Cylindrical Coordinates', 75: 'Applications and Examples', 76: 'Spherical Coordinates', 77: 'Triple Integrals in Spherical Coordinates', 78: 'Applications: Gravitational Attraction',
  79: 'Vector Fields in Space', 80: 'Flux Through a Surface', 81: 'Calculating Flux; Finding ndS', 82: 'ndS for a Surface z = f(x, y)', 83: 'Other Ways to Find ndS', 84: 'Divergence Theorem', 85: 'Physical Meaning of Flux; Del Notation', 86: 'Proof of the Divergence Theorem', 87: 'Diffusion Equation',
  88: 'Line Integrals in Space', 89: 'Gradient Fields and Potential Functions', 90: 'Curl in 3D', 91: 'Stokes’ Theorem', 92: 'Proof of Stokes’ Theorem', 93: 'Example', 95: 'Stokes’ Theorem and Surface Independence', 97: 'Curl and Physics', 98: 'Maxwell’s Equations',
};

const RHW: Reference = { id: 'ref-rhw-1986', title: 'Learning representations by back-propagating errors', author: 'D. E. Rumelhart, G. E. Hinton & R. J. Williams, Nature 323, 533–536 (1986)', url: 'https://doi.org/10.1038/323533a0' };
const METROPOLIS: Reference = { id: 'ref-metropolis-1953', title: 'Equation of state calculations by fast computing machines', author: 'N. Metropolis et al., J. Chem. Phys. 21, 1087–1092 (1953)', url: 'https://doi.org/10.1063/1.1699114' };
const BOXMULLER: Reference = { id: 'ref-box-muller-1958', title: 'A note on the generation of random normal deviates', author: 'G. E. P. Box & M. E. Muller, Ann. Math. Statist. 29, 610–611 (1958)', url: 'https://doi.org/10.1214/aoms/1177706645' };
const BLACKSCHOLES: Reference = { id: 'ref-black-scholes-1973', title: 'The pricing of options and corporate liabilities', author: 'F. Black & M. Scholes, J. Political Economy 81, 637–654 (1973)', url: 'https://doi.org/10.1086/260062' };

/** [OpenStax Vol. 3 sections, 18.02SC sessions, extra sources]. */
type Row = [string[], number[], Reference[]?];

const MAP: Record<string, Row> = {
  'mvc-u1-1-1': [['2.1', '2.2', '2.3'], [1, 2, 3, 4]],
  'mvc-u1-1-2': [['2.4'], [5, 6, 7]],
  'mvc-u1-1-3': [['2.5'], [8, 12, 15, 16]],
  'mvc-u1-1-4': [['2.6'], []],
  'mvc-u1-1-5': [['3.1', '3.2', '3.3', '3.4'], [17, 19, 20, 21]],
  'mvc-u2-2-1': [['4.1'], [24]],
  'mvc-u2-2-2': [['4.1'], [25]],
  'mvc-u2-2-3': [['4.2'], []],
  'mvc-u3-3-1': [['4.3'], [26], [BLACKSCHOLES]],
  'mvc-u3-3-2': [['4.4'], [27]],
  'mvc-u3-3-3': [['4.5'], [32, 33, 34], [RHW]],
  'mvc-u3-3-4': [['4.6'], [35, 36, 37]],
  'mvc-u3-3-5': [['4.6'], [38]],
  'mvc-u4-4-1': [['5.7'], [53]],
  'mvc-u4-4-2': [['4.4', '4.5'], [32, 34], [RHW]],
  'mvc-u4-4-3': [['4.7'], [30]],
  'mvc-u4-4-4': [['4.7'], [30, 31]],
  'mvc-u5-5-1': [['4.7'], [28, 29]],
  'mvc-u5-5-2': [['4.7'], [28]],
  'mvc-u5-5-3': [['4.8'], [39, 40, 41]],
  'mvc-u6-6-1': [['5.1'], [47, 48]],
  'mvc-u6-6-2': [['5.2', '5.6'], [49, 51]],
  'mvc-u6-6-3': [['5.3'], [50]],
  'mvc-u6-6-4': [['5.4', '5.6'], [52, 74, 75], [METROPOLIS]],
  'mvc-u6-6-5': [['2.7', '5.5'], [74, 76, 77, 78]],
  'mvc-u6-6-6': [['5.7'], [53, 54, 55], [BOXMULLER]],
  'mvc-u7-7-1': [['6.1'], [56, 79]],
  'mvc-u7-7-2': [['6.2'], []],
  'mvc-u7-7-3': [['6.2'], [57, 58, 59, 88]],
  'mvc-u7-7-4': [['6.3'], [61, 62, 63, 72, 89]],
  'mvc-u7-7-5': [['6.3'], [60, 61]],
  'mvc-u8-8-1': [['6.4'], [65, 67, 68, 71]],
  'mvc-u8-8-2': [['6.5'], [64, 85, 90]],
  'mvc-u8-8-3': [['6.6'], [81, 82, 83]],
  'mvc-u8-8-4': [['6.6'], [80, 81, 82]],
  'mvc-u8-8-5': [['6.7'], [91, 92, 93, 95, 97]],
  'mvc-u8-8-6': [['6.8'], [84, 85, 86, 87, 98]],
};

export function mvTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const [os, sessions, extra = []] = row;
  const refs: Reference[] = [
    {
      id: `ref-os-calc3-${id}`,
      title: `Calculus Volume 3: ${os.map((k) => `§${k} ${OS[k]}`).join('; ')}`,
      author: 'G. Strang, E. Herman et al., OpenStax (CC BY-NC-SA 4.0)',
      url: 'https://openstax.org/details/books/calculus-volume-3',
    },
  ];
  if (sessions.length)
    refs.push({
      id: `ref-1802sc-${id}`,
      title: `MIT 18.02SC Multivariable Calculus: ${sessions.map((n) => `Session ${n}: ${S[n]}`).join('; ')}`,
      author: 'D. Auroux et al., MIT OpenCourseWare (Fall 2010)',
      url: 'https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/',
    });
  return [...refs, ...extra];
}

/** Attaches the section-level sources to each spec. */
export const withMvRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? mvTopicRefs(s.id) }));
