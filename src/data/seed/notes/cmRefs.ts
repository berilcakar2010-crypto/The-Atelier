import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Section-level sources for every Classical Mechanics topic.
 * - OpenStax University Physics Vol. 1: chapter number and section title
 *   (titles copied from the book's contents; numbers are cited at chapter
 *   level because mirrors number sections differently).
 * - D. Tong, Lectures on Classical Dynamics: numbered sections from the HTML
 *   contents.
 * - D. Tong, Lectures on Dynamics and Relativity: chapter and topic titles
 *   (the notes list topics without numbers).
 * Full report: docs/verification/classical-mechanics.md.
 */

const OS_CH: Record<number, string> = {
  4: 'Motion in Two and Three Dimensions', 5: 'Newton’s Laws of Motion', 6: 'Applications of Newton’s Laws', 7: 'Work and Kinetic Energy',
  8: 'Potential Energy and Conservation of Energy', 9: 'Linear Momentum and Collisions', 10: 'Fixed-Axis Rotation', 11: 'Angular Momentum',
  13: 'Gravitation', 15: 'Oscillations',
};

const TONG_CD: Record<string, string> = {
  '1.2': 'Newtonian Mechanics: A Single Particle', '1.2.1': 'Angular Momentum', '1.2.3': 'Energy', '1.3.1': 'Momentum Revisited',
  '2.1': 'The Principle of Least Action', '2.2.1': 'Example: Rotating Coordinate Systems', '2.3': 'Constraints and Generalised Coordinates',
  '2.3.1': 'Holonomic Constraints', '2.3.2': 'Non-Holonomic Constraints', '2.4': 'Noether’s Theorem and Symmetries', '2.5': 'Applications',
  '2.5.4': 'Two Body Problem', '2.6': 'Small Oscillations and Stability', '2.6.1': 'Example: The Double Pendulum', '2.6.2': 'Example: The Linear Triatomic Molecule',
  '3.1': 'Kinematics', '3.1.1': 'Angular Velocity', '3.2': 'The Inertia Tensor', '3.2.1': 'Parallel Axis Theorem', '3.2.2': 'Angular Momentum',
  '3.3': 'Euler’s Equations', '3.4': 'Free Tops', '3.4.2': 'Example: The Earth’s Wobble', '3.4.3': 'The Asymmetric Top: Stability', '3.6': 'The Heavy Symmetric Top',
  '4.1': 'Hamilton’s Equations', '4.1.1': 'The Legendre Transform', '4.1.3': 'Examples', '4.2': 'Liouville’s Theorem', '4.2.3': 'Poincaré Recurrence Theorem',
  '4.3': 'Poisson Brackets', '4.3.1': 'An Example: Angular Momentum and Runge-Lenz', '4.4': 'Canonical Transformations', '4.4.3': 'Generating Functions',
  '4.5.1': 'The Simple Harmonic Oscillator',
};

const RUTHERFORD: Reference = { id: 'ref-rutherford-1911', title: 'The scattering of α and β particles by matter and the structure of the atom', author: 'E. Rutherford, Phil. Mag. 21, 669–688 (1911)', url: 'https://doi.org/10.1080/14786440508637080' };
const NOETHER: Reference = { id: 'ref-noether-1918', title: 'Invariant variation problems (English translation of “Invariante Variationsprobleme”, 1918)', author: 'E. Noether, Transport Theory Stat. Phys. 1, 186–207 (1971)', url: 'https://doi.org/10.1080/00411457108231446' };

/** [OpenStax [chapter, section titles][], Tong CD sections, Tong D&R "chapter: topic" strings, extras]. */
type Row = [[number, string[]][], string[], string[], Reference[]?];

const MAP: Record<string, Row> = {
  'cm-u1-1-1': [[[4, ['Displacement and Velocity Vectors', 'Acceleration Vector', 'Uniform Circular Motion']]], [], ['4 Central Forces: Polar Coordinates in the Plane']],
  'cm-u1-1-2': [[[5, ['Newton’s First Law', 'Newton’s Second Law', 'Newton’s Third Law']]], ['1.2'], ['1 Newtonian Mechanics: Newton’s Laws of Motion; Inertial Frames']],
  'cm-u1-1-3': [[[5, ['Common Forces', 'Drawing Free-Body Diagrams']], [6, ['Friction', 'Centripetal Force']]], [], ['2 Forces: Friction']],
  'cm-u1-1-4': [[[6, ['Drag Force and Terminal Speed']]], [], []],
  'cm-u1-1-5': [[], ['2.2.1'], ['6 Non-Inertial Frames: Newton’s Laws in a Rotating Frame; Centrifugal Force; Coriolis Force; Foucault’s Pendulum']],
  'cm-u2-2-1': [[[9, ['Linear Momentum', 'Impulse and Collisions', 'Center of Mass', 'Rocket Propulsion']]], ['1.3.1'], ['5 Systems of Particles: Centre of Mass Motion; Variable Mass Problems']],
  'cm-u2-2-2': [[[7, ['Work', 'Kinetic Energy', 'Work-Energy Theorem', 'Power']]], ['1.2.3'], []],
  'cm-u2-2-3': [[[8, ['Potential Energy of a System', 'Conservative and Non-Conservative Forces', 'Conservation of Energy', 'Potential Energy Diagrams and Stability']]], [], ['2 Forces: Potentials in One Dimension']],
  'cm-u2-2-4': [[[10, ['Torque']], [11, ['Angular Momentum', 'Conservation of Angular Momentum']]], ['1.2.1'], ['2 Forces: Angular Momentum']],
  'cm-u2-2-5': [[[9, ['Types of Collisions', 'Collisions in Multiple Dimensions']]], [], ['5 Systems of Particles: Collisions']],
  'cm-u3-3-1': [[[13, ['Newton’s Law of Universal Gravitation']]], ['2.5.4'], ['2 Forces: Central Forces', '5 Systems of Particles: Two Body Problem']],
  'cm-u3-3-2': [[], [], ['4 Central Forces: The Effective Potential; The Orbit Equation']],
  'cm-u3-3-3': [[[13, ['Satellite Orbits and Energy', 'Kepler’s Laws of Planetary Motion']]], [], ['4 Central Forces: The Kepler Problem and Kepler’s Laws']],
  'cm-u3-3-4': [[[13, ['Gravitational Potential Energy and Total Energy']]], [], ['4 Central Forces: Rutherford Scattering'], [RUTHERFORD]],
  'cm-u4-4-1': [[[10, ['Rotational Variables', 'Relating Angular and Translational Quantities']]], ['3.1', '3.1.1'], []],
  'cm-u4-4-2': [[[10, ['Moment of Inertia and Rotational Kinetic Energy', 'Calculating Moments of Inertia']]], ['3.2', '3.2.1', '3.2.2'], ['5 Systems of Particles: Moments of Inertia; Parallel Axis Theorem']],
  'cm-u4-4-3': [[[10, ['Newton’s Second Law for Rotation']]], ['3.3', '3.4.3'], []],
  'cm-u4-4-4': [[[11, ['Precession of a Gyroscope']]], ['3.4', '3.4.2', '3.6'], []],
  'cm-u5-5-1': [[[15, ['Simple Harmonic Motion', 'Energy in Simple Harmonic Motion', 'Comparing Simple Harmonic Motion and Circular Motion', 'Pendulums']]], [], ['2 Forces: Equilibrium and Harmonic Oscillators']],
  'cm-u5-5-2': [[[15, ['Damped Oscillations']]], [], []],
  'cm-u5-5-3': [[[15, ['Forced Oscillations']]], [], []],
  'cm-u5-5-4': [[], ['2.6', '2.6.1', '2.6.2'], []],
  'cm-u6-6-1': [[], ['2.3'], []],
  'cm-u6-6-2': [[], ['2.1'], []],
  'cm-u6-6-3': [[], ['2.1', '2.5'], []],
  'cm-u6-6-4': [[], ['2.3.1', '2.3.2'], []],
  'cm-u6-6-5': [[], ['2.4'], [], [NOETHER]],
  'cm-u7-7-1': [[], ['4.1', '4.1.1'], []],
  'cm-u7-7-2': [[], ['4.1.3', '4.5.1'], []],
  'cm-u7-7-3': [[], ['4.3', '4.3.1'], []],
  'cm-u7-7-4': [[], ['4.2', '4.2.3'], []],
  'cm-u7-7-5': [[], ['4.4', '4.4.3'], []],
};

export function cmTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const [os, cd, dr, extra = []] = row;
  const refs: Reference[] = [];
  if (os.length)
    refs.push({
      id: `ref-os-up1-${id}`,
      title: `University Physics Vol. 1: ${os.map(([ch, secs]) => `ch. ${ch} ${OS_CH[ch]} (${secs.join('; ')})`).join('; ')}`,
      author: 'OpenStax (CC BY-NC-SA 4.0)',
      url: 'https://openstax.org/details/books/university-physics-volume-1',
    });
  if (cd.length)
    refs.push({
      id: `ref-tong-cd-${id}`,
      title: `Lectures on Classical Dynamics: ${cd.map((k) => `§${k} ${TONG_CD[k]}`).join('; ')}`,
      author: 'D. Tong (Cambridge lecture notes)',
      url: 'https://davidtong.org/teaching/classical-dynamics/',
    });
  if (dr.length)
    refs.push({
      id: `ref-tong-dr-${id}`,
      title: `Lectures on Dynamics and Relativity: ch. ${dr.join('; ch. ')}`,
      author: 'D. Tong (Cambridge lecture notes)',
      url: 'https://davidtong.org/teaching/dynamics-and-relativity/',
    });
  return [...refs, ...extra];
}

/** Attaches the section-level sources to each spec. */
export const withCmRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? cmTopicRefs(s.id) }));
