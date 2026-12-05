import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Sources for every Computational Physics topic:
 * - Konstantinos N. Anagnostopoulos, “Computational Physics” (second
 *   edition, 2016; Creative Commons Attribution-ShareAlike per the Open
 *   Textbook Library record), by chapter;
 * - Harvey Gould, Jan Tobochnik and Wolfgang Christian, “Introduction to
 *   Computer Simulation Methods” (third edition; table of contents online,
 *   no licence stated, linked only), by chapter.
 * Topics whose subject is not named in a chapter title say so in a note.
 * The report is docs/verification/computational-physics.md.
 */

const ANAG = 'https://open.umn.edu/opentextbooks/textbooks/1331';
const GTC = 'https://physics.clarku.edu/sip/3e/tableofcontents.html';

type Src = { book: 'anag' | 'gtc'; ch: string };

const BOOK = {
  anag: { title: 'Computational Physics (second edition)', author: 'Konstantinos N. Anagnostopoulos', url: ANAG },
  gtc: { title: 'Introduction to Computer Simulation Methods (third edition)', author: 'Harvey Gould, Jan Tobochnik and Wolfgang Christian', url: GTC },
};

const A4 = 'chapter 4 “Motion of a Particle”';
const A5 = 'chapter 5 “Planar Motion”';
const A7 = 'chapter 7 “Electrostatics”';
const A8 = 'chapter 8 “Diffusion Equation”';
const A10 = 'chapter 10 “Time Independent Schrodinger Equation”';
const A11 = 'chapter 11 “The Random Walker”';
const A13 = 'chapter 13 “Simulation of the d = 2 Ising Model”';
const G3 = 'chapter 3 “Simulating Particle Motion”';
const G4 = 'chapter 4 “Oscillatory Systems”';
const G7 = 'chapter 7 “Random Processes”';
const G8 = 'chapter 8 “The Dynamics of Many Particle Systems”';
const G9 = 'chapter 9 “Normal Modes and Waves”';
const G10 = 'chapter 10 “Electrodynamics”';
const G11 = 'chapter 11 “Numerical and Monte Carlo Methods”';
const G15 = 'chapter 15 “Monte Carlo Simulations of Thermal Systems”';
const G16 = 'chapter 16 “Quantum Systems”';

const MAP: Record<string, { s: Src[]; note?: string }> = {
  'cph-u1-1-1': { s: [{ book: 'anag', ch: A4 }, { book: 'gtc', ch: G3 }], note: 'Euler methods are not named in the chapter titles; these chapters treat them.' },
  'cph-u1-1-2': { s: [{ book: 'gtc', ch: G4 }, { book: 'anag', ch: A5 }], note: 'Verlet integrators are not named in the chapter titles; these chapters treat them.' },
  'cph-u1-1-3': { s: [{ book: 'anag', ch: A4 }, { book: 'gtc', ch: G3 }], note: 'Runge–Kutta methods are not named in the chapter titles; these chapters treat them.' },
  'cph-u2-2-1': { s: [{ book: 'gtc', ch: G11 }, { book: 'gtc', ch: G7 }, { book: 'anag', ch: A11 }] },
  'cph-u2-2-2': { s: [{ book: 'gtc', ch: G11 }, { book: 'gtc', ch: G15 }], note: 'Importance sampling and the Metropolis algorithm are sections of these chapters, not their titles.' },
  'cph-u2-2-3': { s: [{ book: 'anag', ch: A13 }, { book: 'gtc', ch: G15 }] },
  'cph-u3-3-1': { s: [{ book: 'anag', ch: A8 }, { book: 'gtc', ch: G7 }] },
  'cph-u3-3-2': { s: [{ book: 'anag', ch: A7 }, { book: 'gtc', ch: G10 }], note: 'Laplace’s equation is not named in the chapter titles; these chapters solve it.' },
  'cph-u3-3-3': { s: [{ book: 'gtc', ch: G9 }], note: 'Finite-difference stability is not named in the chapter title; this chapter treats waves.' },
  'cph-u4-4-1': { s: [{ book: 'gtc', ch: G8 }] },
  'cph-u4-4-2': { s: [{ book: 'gtc', ch: G8 }], note: 'Thermostats are not named in the chapter title; the chapter measures thermodynamic quantities.' },
  'cph-u5-5-1': { s: [{ book: 'anag', ch: A10 }, { book: 'gtc', ch: G16 }] },
  'cph-u5-5-2': { s: [{ book: 'gtc', ch: G16 }], note: 'Wave-packet propagation is not named in the chapter title; the chapter treats the time-dependent Schrödinger equation.' },
};

export function cphTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const out: Reference[] = row.s.map((x, i) => ({ id: `ref-cph-${id}-${x.book}-${i}`, title: `${BOOK[x.book].title}, ${x.ch}`, author: BOOK[x.book].author, url: BOOK[x.book].url }));
  if (row.note) out[0] = { ...out[0], note: row.note };
  return out;
}

/** Attaches the sources to each spec. */
export const withCphRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? cphTopicRefs(s.id) }));
