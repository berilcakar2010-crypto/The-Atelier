import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Section-level sources for every Quantum Mechanics topic.
 * - OpenStax University Physics Vol. 3, chapter 6 (Photons and Matter Waves):
 *   section titles only; no text from the book was used.
 * - D. Tong, Quantum Mechanics (Cambridge lecture notes): numbered sections.
 * - D. Tong, Topics in Quantum Mechanics (Cambridge lecture notes, 2017):
 *   numbered sections.
 * - MIT OpenCourseWare 8.04 (Spring 2016), 8.05 (Fall 2013), 8.06 (Spring
 *   2018), all by B. Zwiebach: lecture or chapter titles.
 * Full report: docs/verification/quantum-mechanics.md.
 */

const TONG_QM: Record<string, string> = {
  '1.1': 'The Wavefunction', '1.1.1': 'Normalisation', '1.1.2': 'Superposition', '1.2': 'The Schrödinger Equation', '1.2.1': 'The Hamiltonian',
  '1.2.2': 'Conservation of Probability', '1.2.3': 'The Collapse of the Wavefunction', '1.3': 'The Double Slit Experiment',
  '2.1': 'The Free Particle', '2.1.2': 'The Infinite Potential Well', '2.1.3': 'The Gaussian Wavepacket', '2.1.4': 'A First Look at Expectation Values',
  '2.2': 'The Harmonic Oscillator', '2.2.1': 'The Energy Spectrum', '2.2.2': 'The Wavefunctions', '2.3.3': 'Some General Results',
  '2.4': 'Scattering', '2.4.1': 'A Step Potential', '2.4.2': 'Tunnelling',
  '3.1': 'States', '3.1.1': 'The Inner Product', '3.2': 'Operators and Observables', '3.2.1': 'Eigenfunctions and Eigenvalues', '3.2.2': 'Hermitian Operators',
  '3.2.3': 'Momentum Eigenstates and the Fourier Transform', '3.3': 'Measurement', '3.3.1': 'Expectation Values', '3.4': 'Commutation Relations',
  '3.4.1': 'The Heisenberg Uncertainty Principle', '3.5': 'Interpretations of Quantum Mechanics', '3.5.1': 'Hidden Variables', '3.5.2': 'Copenhagen and Many Worlds',
  '3.5.3': 'Shut Up and Calculate', '4.1': 'Angular Momentum', '4.1.1': 'Angular Momentum Commutation Relations', '4.1.2': 'The Eigenfunctions are Spherical Harmonics',
  '4.3': 'The Hydrogen Atom', '4.3.1': 'The Energy Spectrum', '4.3.2': 'The Wavefunctions', '4.4': 'A Pre-Quantum Quantum History', '4.4.1': 'The Bohr Model',
  '4.4.2': 'What About the Photon?',
};

const TONG_TOP: Record<string, string> = {
  '2.1': 'The Variational Method', '2.1.1': 'An Upper Bound on the Ground State', '2.1.2': 'An Example: The Helium Atom',
  '3.1.3': 'Spin-Orbit Coupling', '3.1.5': 'Fine-Structure', '3.2.1': 'A Closer Look at the Periodic Table', '3.2.2': 'Helium and the Exchange Energy',
  '3.3.2': 'The Slater Determinant', '4.1': 'The Stark Effect', '4.1.1': 'The Linear Stark Effect', '4.1.2': 'The Quadratic Stark Effect',
  '4.2': 'The Zeeman Effect', '4.2.3': 'The Discovery of Spin', '4.3': 'Shine a Light', '4.3.1': 'Rabi Oscillations', '4.3.2': 'Spontaneous Emission',
  '4.3.3': 'Selection Rules', '5.1': 'Entanglement', '5.1.1': 'The EPR “Paradox”', '5.1.2': 'Bell’s Inequality', '5.1.3': 'CHSH Inequality',
  '5.3': 'Density Matrices', '5.3.1': 'The Bloch Sphere', '5.3.2': 'Entanglement Revisited', '5.3.3': 'Entropy', '5.4': 'Measurement',
  '5.4.1': 'Projective Measurements', '5.4.2': 'Generalised Measurements', '5.4.3': 'The Fate of the State', '5.5.2': 'Decoherence',
};

const MIT: Record<string, [string, string]> = {
  '8.04': ['8.04 Quantum Physics I (Spring 2016)', 'https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/'],
  '8.05': ['8.05 Quantum Physics II (Fall 2013)', 'https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/'],
  '8.06': ['8.06 Quantum Physics III (Spring 2018)', 'https://ocw.mit.edu/courses/8-06-quantum-physics-iii-spring-2018/'],
};

const PLANCK: Reference = { id: 'ref-planck-1901', title: 'Ueber das Gesetz der Energieverteilung im Normalspectrum', author: 'M. Planck, Annalen der Physik 309, 553–563 (1901)', url: 'https://doi.org/10.1002/andp.19013090310' };
const EINSTEIN05: Reference = { id: 'ref-einstein-1905', title: 'Über einen die Erzeugung und Verwandlung des Lichtes betreffenden heuristischen Gesichtspunkt', author: 'A. Einstein, Annalen der Physik 322, 132–148 (1905)', url: 'https://doi.org/10.1002/andp.19053220607' };
const DAVISSON: Reference = { id: 'ref-davisson-germer-1927', title: 'Diffraction of electrons by a crystal of nickel', author: 'C. Davisson and L. H. Germer, Phys. Rev. 30, 705–740 (1927)', url: 'https://doi.org/10.1103/PhysRev.30.705' };
const TONOMURA: Reference = { id: 'ref-tonomura-1989', title: 'Demonstration of single-electron buildup of an interference pattern', author: 'A. Tonomura, J. Endo, T. Matsuda, T. Kawasaki and H. Ezawa, Am. J. Phys. 57, 117–120 (1989)', url: 'https://doi.org/10.1119/1.16104' };
const STERN: Reference = { id: 'ref-gerlach-stern-1922', title: 'Der experimentelle Nachweis der Richtungsquantelung im Magnetfeld', author: 'W. Gerlach and O. Stern, Zeitschrift für Physik 9, 349–352 (1922)', url: 'https://doi.org/10.1007/BF01326983' };
const BELL: Reference = { id: 'ref-bell-1964', title: 'On the Einstein Podolsky Rosen paradox', author: 'J. S. Bell, Physics Physique Fizika 1, 195–200 (1964)', url: 'https://doi.org/10.1103/PhysicsPhysiqueFizika.1.195' };
const CHSH: Reference = { id: 'ref-chsh-1969', title: 'Proposed experiment to test local hidden-variable theories', author: 'J. F. Clauser, M. A. Horne, A. Shimony and R. A. Holt, Phys. Rev. Lett. 23, 880–884 (1969)', url: 'https://doi.org/10.1103/PhysRevLett.23.880' };
const HENSEN: Reference = { id: 'ref-hensen-2015', title: 'Loophole-free Bell inequality violation using electron spins separated by 1.3 kilometres', author: 'B. Hensen et al., Nature 526, 682–686 (2015)', url: 'https://doi.org/10.1038/nature15759' };
const ASPECT: Reference = { id: 'ref-aspect-1982', title: 'Experimental test of Bell’s inequalities using time-varying analyzers', author: 'A. Aspect, J. Dalibard and G. Roger, Phys. Rev. Lett. 49, 1804–1807 (1982)', url: 'https://doi.org/10.1103/PhysRevLett.49.1804' };
const ITANO: Reference = { id: 'ref-itano-1990', title: 'Quantum Zeno effect', author: 'W. M. Itano, D. J. Heinzen, J. J. Bollinger and D. J. Wineland, Phys. Rev. A 41, 2295–2300 (1990)', url: 'https://doi.org/10.1103/PhysRevA.41.2295' };
const COMPTON: Reference = { id: 'ref-compton-1923', title: 'A quantum theory of the scattering of X-rays by light elements', author: 'A. H. Compton, Phys. Rev. 21, 483–502 (1923)', url: 'https://doi.org/10.1103/PhysRev.21.483' };
const EPR: Reference = { id: 'ref-epr-1935', title: 'Can quantum-mechanical description of physical reality be considered complete?', author: 'A. Einstein, B. Podolsky and N. Rosen, Phys. Rev. 47, 777–780 (1935)', url: 'https://doi.org/10.1103/PhysRev.47.777' };

/** [OpenStax UP3 ch. 6 section titles, Tong QM sections, Tong Topics sections, MIT [course, lecture titles][], extras]. */
type Row = [string[], string[], string[], [string, string[]][], Reference[]?];

const MAP: Record<string, Row> = {
  'qm-u1-1-1': [['Blackbody Radiation'], ['4.4.2'], [], [['8.04', ['L2 Experiments with Photons', 'L3 Particle Nature of Light and Wave Nature of Matter']]], [PLANCK]],
  'qm-u1-1-2': [['Photoelectric Effect', 'The Compton Effect'], ['4.4.2'], [], [['8.04', ['L3 Particle Nature of Light and Wave Nature of Matter']]], [EINSTEIN05, COMPTON]],
  'qm-u1-1-3': [['De Broglie’s Matter Waves', 'Bohr’s Model of the Hydrogen Atom'], ['4.4.1'], [], [['8.04', ['L4 de Broglie Wavelength and Galilean Transformations']]], [DAVISSON]],
  'qm-u1-1-4': [['Wave-Particle Duality'], ['1.3'], [], [['8.04', ['L1 Key Features of QM']]], [TONOMURA]],
  'qm-u2-2-1': [['Wave-Particle Duality'], ['1.1', '1.1.2'], [], [['8.04', ['L5 Equations for a Wavefunction']]]],
  'qm-u2-2-2': [[], ['1.1.1', '1.2.2'], [], [['8.04', ['L6 Normalization and Time Evolution']]]],
  'qm-u2-2-3': [[], ['2.1.4', '3.3.1'], [], [['8.04', ['L8 Uncovering Momentum Space', 'L9 Observables and Hermitian Operators']]]],
  'qm-u2-2-4': [[], ['2.1.3', '3.4.1'], [], [['8.04', ['L7 Wavepackets and Uncertainty']], ['8.05', ['Uncertainty Principle and Compatible Observables']]]],
  'qm-u3-3-1': [[], ['1.2', '1.2.1'], [], [['8.04', ['L10 Solving the TISE', 'L12 General Properties']]]],
  'qm-u3-3-2': [[], ['2.1.2', '2.3.3'], [], [['8.04', ['L11 The Infinite Square Well']]]],
  'qm-u3-3-3': [[], ['2.2', '2.2.1', '2.2.2'], [], [['8.04', ['L14&15 Algebraic Approach to the SHO']]]],
  'qm-u3-3-4': [[], ['2.1', '2.1.3'], [], [['8.04', ['L7 Wavepackets and Uncertainty', 'L8 Uncovering Momentum Space']]]],
  'qm-u3-3-5': [[], ['2.4', '2.4.1', '2.4.2'], [], [['8.04', ['L16 Scattering States and the Step Potential', 'L17 Resonant Transmission', 'L18 Scattering in One Dimension']]]],
  'qm-u4-4-1': [[], ['3.1', '3.1.1'], [], [['8.05', ['Linear Algebra: Vector Spaces and Operators', 'Dirac’s Bra and Ket Notation']]]],
  'qm-u4-4-2': [[], ['3.2', '3.2.2'], [], [['8.04', ['L9 Observables and Hermitian Operators']], ['8.05', ['Dirac’s Bra and Ket Notation']]]],
  'qm-u4-4-3': [[], ['3.4', '3.4.1'], [], [['8.05', ['Uncertainty Principle and Compatible Observables', 'Quantum Dynamics']]]],
  'qm-u4-4-4': [[], ['3.2.1', '3.2.3', '3.3'], [], [['8.05', ['Linear Algebra: Vector Spaces and Operators']]]],
  'qm-u4-4-5': [[], ['3.4'], [], [['8.05', ['Uncertainty Principle and Compatible Observables']]]],
  'qm-u5-5-1': [[], ['4.1', '4.1.1'], [], [['8.04', ['L20&21 QM in 3D and Central Potentials']], ['8.05', ['Angular Momentum']]]],
  'qm-u5-5-2': [[], ['4.1.2'], [], [['8.04', ['L20&21 QM in 3D and Central Potentials']]]],
  'qm-u5-5-3': [['Bohr’s Model of the Hydrogen Atom'], ['4.3', '4.3.1', '4.3.2'], ['3.1.5'], [['8.04', ['L21&22 Hydrogen Atom']]]],
  'qm-u6-6-1': [[], [], ['4.2.3'], [['8.05', ['Spin One-half, Bras, Kets, and Operators', 'Two State Systems']]]],
  'qm-u6-6-2': [[], [], ['4.2.3'], [['8.05', ['Spin One-half, Bras, Kets, and Operators']]], [STERN]],
  'qm-u6-6-3': [[], [], ['3.1.3'], [['8.05', ['Multiparticle States and Tensor Products', 'Addition of Angular Momentum']]]],
  'qm-u6-6-4': [[], [], ['3.2.1', '3.2.2', '3.3.2'], [['8.06', ['Ch8 Identical Particles']]]],
  'qm-u7-7-1': [[], [], ['4.1', '4.1.2'], [['8.06', ['Ch1 Perturbation Theory']]]],
  'qm-u7-7-2': [[], [], ['4.1.1', '3.1.5'], [['8.06', ['Ch1 Perturbation Theory', 'Ch2 Hydrogen Fine Structure']]]],
  'qm-u7-7-3': [[], [], ['2.1', '2.1.1', '2.1.2'], []],
  'qm-u7-7-4': [[], [], ['4.3', '4.3.1', '4.3.2', '4.3.3'], [['8.06', ['Ch4 Time Dependent Perturbation Theory']]]],
  'qm-u8-8-1': [[], ['1.2.3', '3.3'], ['5.4', '5.4.1', '5.4.3'], [['8.05', ['Quantum Dynamics']]], [ITANO]],
  'qm-u8-8-2': [[], [], ['5.3', '5.3.1', '5.3.3'], []],
  'qm-u8-8-3': [[], ['3.5.1'], ['5.1', '5.1.1', '5.1.2', '5.1.3', '5.3.2'], [], [EPR, BELL, CHSH, ASPECT, HENSEN]],
  'qm-u8-8-4': [[], ['3.5', '3.5.2', '3.5.3'], ['5.4.2', '5.5.2'], []],
};

export function qmTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const [os, tq, tt, mit, extra = []] = row;
  const refs: Reference[] = [];
  if (os.length)
    refs.push({
      id: `ref-os-up3-${id}`,
      title: `University Physics Vol. 3: ch. 6 Photons and Matter Waves (${os.join('; ')})`,
      author: 'OpenStax (CC BY-NC-SA 4.0)',
      url: 'https://openstax.org/details/books/university-physics-volume-3',
    });
  if (tq.length)
    refs.push({
      id: `ref-tong-qm-${id}`,
      title: `Quantum Mechanics: ${tq.map((k) => `§${k} ${TONG_QM[k]}`).join('; ')}`,
      author: 'D. Tong (Cambridge lecture notes)',
      url: 'https://davidtong.org/teaching/quantum-mechanics/',
    });
  if (tt.length)
    refs.push({
      id: `ref-tong-top-${id}`,
      title: `Topics in Quantum Mechanics: ${tt.map((k) => `§${k} ${TONG_TOP[k]}`).join('; ')}`,
      author: 'D. Tong (Cambridge lecture notes)',
      url: 'https://davidtong.org/teaching/topics-in-quantum-mechanics/',
    });
  for (const [c, lec] of mit)
    refs.push({ id: `ref-mit-${c.replace('.', '')}-${id}`, title: `${MIT[c][0]}: ${lec.join('; ')}`, author: 'B. Zwiebach (MIT OpenCourseWare, CC BY-NC-SA)', url: MIT[c][1] });
  return [...refs, ...extra];
}

/** Attaches the section-level sources to each spec. */
export const withQmRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? qmTopicRefs(s.id) }));
