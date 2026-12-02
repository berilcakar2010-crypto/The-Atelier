import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Section-level sources for every Differential Equations topic. Section titles
 * come from the HTML contents of J. Lebl, Notes on Diffy Qs (version 6.11,
 * 2026) and the unit pages of MIT OpenCourseWare 18.03SC (Fall 2011), which
 * list sessions by title without numbers. The full verification report is
 * docs/verification/differential-equations.md.
 */

const LEBL: Record<string, string> = {
  '0.2': 'Introduction to differential equations', '0.3': 'Classification of differential equations',
  '1.1': 'Integrals as solutions', '1.2': 'Slope fields', '1.3': 'Separable equations', '1.4': 'Linear equations and the integrating factor', '1.6': 'Autonomous equations', '1.7': 'Numerical methods: Euler’s method', '1.8': 'Exact equations',
  '2.1': 'Second-order linear ODEs', '2.2': 'Constant-coefficient second-order linear ODEs', '2.4': 'Mechanical vibrations', '2.5': 'Nonhomogeneous equations', '2.6': 'Forced oscillations and resonance',
  '3.1': 'Introduction to systems of ODEs', '3.3': 'Linear systems of ODEs', '3.4': 'Eigenvalue method', '3.5': 'Two-dimensional systems and their vector fields', '3.7': 'Repeated eigenvalues', '3.8': 'Matrix exponentials',
  '4.2': 'The trigonometric series', '4.3': 'More on the Fourier series', '4.4': 'Sine and cosine series', '4.6': 'PDEs, separation of variables, and the heat equation', '4.7': 'One-dimensional wave equation', '4.8': 'D’Alembert solution of the wave equation', '4.9': 'Steady state temperature and the Laplacian',
  '5.1': 'Sturm–Liouville problems',
  '6.1': 'The Laplace transform', '6.2': 'Transforms of derivatives and ODEs', '6.3': 'Convolution', '6.4': 'Dirac delta and impulse response',
  '8.1': 'Linearization, critical points, and equilibria', '8.2': 'Stability and classification of isolated critical points', '8.3': 'Applications of nonlinear systems', '8.4': 'Limit cycles',
};

/** 18.03SC sessions as "Unit: title" (the course pages give titles, not numbers). */
type Session = [string, string];
const I = (t: string): Session => ['Unit I', t];
const II = (t: string): Session => ['Unit II', t];
const III = (t: string): Session => ['Unit III', t];
const IV = (t: string): Session => ['Unit IV', t];

const HH: Reference = { id: 'ref-hodgkin-huxley-1952', title: 'A quantitative description of membrane current and its application to conduction and excitation in nerve', author: 'A. L. Hodgkin & A. F. Huxley, J. Physiol. 117, 500–544 (1952)', url: 'https://doi.org/10.1113/jphysiol.1952.sp004764' };
const VDP: Reference = { id: 'ref-vanderpol-1926', title: 'On “relaxation-oscillations”', author: 'B. van der Pol, Phil. Mag. 2, 978–992 (1926)', url: 'https://doi.org/10.1080/14786442608564127' };
const FN: Reference = { id: 'ref-fitzhugh-1961', title: 'Impulses and physiological states in theoretical models of nerve membrane', author: 'R. FitzHugh, Biophys. J. 1, 445–466 (1961)', url: 'https://doi.org/10.1016/S0006-3495(61)86902-6' };
const KM: Reference = { id: 'ref-kermack-mckendrick-1927', title: 'A contribution to the mathematical theory of epidemics', author: 'W. O. Kermack & A. G. McKendrick, Proc. R. Soc. Lond. A 115, 700–721 (1927)', url: 'https://doi.org/10.1098/rspa.1927.0118' };

/** [Lebl sections, 18.03SC sessions, extra sources]. */
type Row = [string[], Session[], Reference[]?];

const MAP: Record<string, Row> = {
  'de-u1-1-1': [['0.2', '0.3', '1.1'], [I('Conventions'), I('Basic DE’s')]],
  'de-u1-1-2': [['1.2', '1.6', '1.7'], [I('Geometric Methods'), I('Numerical Methods'), I('Autonomous Equations')]],
  'de-u1-1-3': [['1.3'], [I('Basic DE’s')]],
  'de-u1-1-4': [['1.4'], [I('Linear ODE’s'), I('Integrating Factors')]],
  'de-u1-1-5': [['1.8'], []],
  'de-u1-1-6': [['1.2'], [I('Linear vs. Nonlinear')]],
  'de-u2-2-1': [['2.1'], [II('Linear Operators')]],
  'de-u2-2-2': [['2.2'], [II('Characteristic Equation')]],
  'de-u2-2-3': [['2.5'], [II('Undetermined Coefficients'), II('Exponential Response')]],
  'de-u2-2-4': [['2.5'], []],
  'de-u2-2-5': [['2.4', '2.6'], [II('Damped Oscillators'), II('Gain and Phase Lag'), II('Pure Resonance'), II('Frequency Response')]],
  'de-u3-3-1': [['3.1', '3.3'], [IV('Linear Systems')]],
  'de-u3-3-2': [['3.4'], [IV('Matrix Methods')]],
  'de-u3-3-3': [['3.4', '3.7'], [IV('Matrix Methods')]],
  'de-u3-3-4': [['3.8'], [IV('Matrix Exponentials')]],
  'de-u4-4-1': [['3.5'], [IV('Phase Portraits')]],
  'de-u4-4-2': [['3.5', '8.2'], [IV('Phase Portraits')]],
  'de-u4-4-3': [['8.1', '8.3'], [IV('Nonlinear Systems'), IV('Linearization')], [KM]],
  'de-u4-4-4': [['8.2'], [IV('Linearization')]],
  'de-u4-4-5': [['8.4'], [IV('Limit Cycles and Chaos')], [VDP, FN, HH]],
  'de-u5-5-1': [['6.1'], [III('Laplace Transform')]],
  'de-u5-5-2': [['6.1', '6.2'], [III('Partial Fractions')]],
  'de-u5-5-3': [['6.2'], [III('Solving IVP’s')]],
  'de-u5-5-4': [['6.1', '6.4'], [III('Step and Delta'), III('Impulse Response')]],
  'de-u5-5-5': [['6.3'], [III('Convolution'), III('Transfer Functions')]],
  'de-u6-6-1': [['4.2'], [III('Fourier Series: Basics')]],
  'de-u6-6-2': [['4.3'], [III('Operations')]],
  'de-u6-6-3': [['4.4'], [III('Operations')]],
  'de-u6-6-4': [['4.2', '5.1'], [III('Fourier Series: Basics')]],
  'de-u7-7-1': [['0.3'], []],
  'de-u7-7-2': [['4.6'], []],
  'de-u7-7-3': [['4.6'], []],
  'de-u7-7-4': [['4.7', '4.8'], []],
  'de-u7-7-5': [['4.9'], []],
};

export function deTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const [sec, sessions, extra = []] = row;
  const refs: Reference[] = [
    {
      id: `ref-lebl-${id}`,
      title: `Notes on Diffy Qs: ${sec.map((k) => `§${k} ${LEBL[k]}`).join('; ')}`,
      author: 'J. Lebl (free textbook, version 6.11)',
      url: 'https://www.jirka.org/diffyqs/',
    },
  ];
  if (sessions.length)
    refs.push({
      id: `ref-1803sc-${id}`,
      title: `MIT 18.03SC Differential Equations: ${sessions.map(([u, t]) => `${u}, ${t}`).join('; ')}`,
      author: 'MIT OpenCourseWare (Fall 2011)',
      url: 'https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/',
    });
  return [...refs, ...extra];
}

/** Attaches the section-level sources to each spec. */
export const withDeRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? deTopicRefs(s.id) }));
