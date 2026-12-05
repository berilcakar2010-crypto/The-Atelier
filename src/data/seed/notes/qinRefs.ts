import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Sources for every Quantum Information topic:
 * - John Preskill, Physics 219/Computer Science 219 Quantum Computation
 *   lecture notes (Caltech; no licence stated, linked only), by chapter;
 * - The Open University, OpenLearn “Introduction to quantum computing”
 *   (CC BY-NC-SA 4.0), by section.
 * Topics whose subject is not named in a chapter or section title say so in a note.
 * The report is docs/verification/quantum-information.md.
 */

const PRESKILL = 'https://preskill.caltech.edu/ph219/';
const OPENLEARN = 'https://www.open.edu/openlearn/science-maths-technology/introduction-quantum-computing/altformat-printable';

type Src = { book: 'preskill' | 'openlearn'; ch: string };

const BOOK = {
  preskill: { title: 'Quantum Computation (Physics 219/CS 219 lecture notes)', author: 'John Preskill, Caltech', url: PRESKILL },
  openlearn: { title: 'Introduction to quantum computing', author: 'The Open University (OpenLearn)', url: OPENLEARN },
};

const P2 = 'chapter 2 “Foundations I: States and Ensembles”';
const P3 = 'chapter 3 “Foundations II: Measurement and Evolution”';
const P4 = 'chapter 4 “Quantum Entanglement”';
const P5 = 'chapter 5 “Classical and Quantum Circuits”';
const P6 = 'chapter 6 “Quantum Algorithms”';
const P7 = 'chapter 7 “Quantum Error Correction”';
const P10 = 'chapter 10 “Quantum Shannon Theory”';
const OL5 = 'chapter 5 “Qubits and quantum gates”';

const MAP: Record<string, { s: Src[]; note?: string }> = {
  'qin-u1-1-1': { s: [{ book: 'openlearn', ch: `${OL5}, section 5.1 “Defining a qubit”` }, { book: 'preskill', ch: P2 }] },
  'qin-u1-1-2': { s: [{ book: 'openlearn', ch: `${OL5}, section 5.2 “Single qubit gates”` }, { book: 'preskill', ch: P3 }] },
  'qin-u2-2-1': { s: [{ book: 'openlearn', ch: 'chapter 3 “Setting the scene in quantum physics”, section 3.5 “Entanglement”' }, { book: 'preskill', ch: P4 }] },
  'qin-u2-2-2': { s: [{ book: 'preskill', ch: P4 }], note: 'Bell inequalities are not named in the chapter title; this chapter treats them.' },
  'qin-u2-2-3': { s: [{ book: 'preskill', ch: P2 }, { book: 'preskill', ch: P10 }], note: 'Density matrices and entropy are not named in the chapter titles; these chapters are the nearest.' },
  'qin-u3-3-1': { s: [{ book: 'openlearn', ch: `${OL5}, section 5.3 “Two-qubit gates”` }, { book: 'preskill', ch: P5 }] },
  'qin-u3-3-2': { s: [{ book: 'openlearn', ch: `${OL5}, section 5.4 “Quantum circuits”` }, { book: 'preskill', ch: P4 }], note: 'Teleportation and superdense coding are not named in the titles; these are the nearest.' },
  'qin-u4-4-1': { s: [{ book: 'preskill', ch: P6 }] },
  'qin-u4-4-2': { s: [{ book: 'preskill', ch: P6 }] },
  'qin-u5-5-1': { s: [{ book: 'preskill', ch: P7 }] },
  'qin-u5-5-2': { s: [{ book: 'preskill', ch: P7 }], note: 'Fault tolerance has its own chapter 8, which is not yet typeset; chapter 7 is the nearest.' },
  'qin-u6-6-1': { s: [{ book: 'preskill', ch: P4 }, { book: 'preskill', ch: P10 }], note: 'Key distribution is not named in the chapter titles; these chapters are the nearest.' },
  'qin-u6-6-2': { s: [{ book: 'preskill', ch: P4 }, { book: 'preskill', ch: P10 }], note: 'Key distribution is not named in the chapter titles; these chapters are the nearest.' },
};

export function qinTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const out: Reference[] = row.s.map((x, i) => ({ id: `ref-qin-${id}-${x.book}-${i}`, title: `${BOOK[x.book].title}, ${x.ch}`, author: BOOK[x.book].author, url: BOOK[x.book].url }));
  if (row.note) out[0] = { ...out[0], note: row.note };
  return out;
}

/** Attaches the sources to each spec. */
export const withQinRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? qinTopicRefs(s.id) }));
