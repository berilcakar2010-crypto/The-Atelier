import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Sources for every General Relativity topic:
 * - Benjamin Crowell, “General Relativity” on LibreTexts (Creative Commons
 *   Attribution-ShareAlike 4.0, as the LibreTexts page states), by chapter;
 * - Sean M. Carroll, “Lecture Notes on General Relativity” (arXiv
 *   gr-qc/9712019; no licence stated on the pages read, linked only), by
 *   chapter, with chapter titles from the NED copy’s contents page.
 * Topics whose subject is not named in a chapter title say so in a note.
 * The report is docs/verification/general-relativity.md.
 */

const CR = { title: 'General Relativity', author: 'Benjamin Crowell (LibreTexts, CC BY-SA 4.0)', url: 'https://phys.libretexts.org/Bookshelves/Relativity/General_Relativity_(Crowell)' };
const CA = { title: 'Lecture Notes on General Relativity', author: 'Sean M. Carroll (arXiv gr-qc/9712019; no licence stated, linked only)', url: 'https://arxiv.org/abs/gr-qc/9712019' };

const C1 = 'chapter 1 “Geometric Theory of Spacetime”';
const C3 = 'chapter 3 “Differential Geometry”';
const C4 = 'chapter 4 “Tensors”';
const C5 = 'chapter 5 “Curvature”';
const C6 = 'chapter 6 “Vacuum Solutions”';
const C8 = 'chapter 8 “Sources”';
const C9 = 'chapter 9 “Gravitational Waves”';
const K1 = 'chapter 1 “Special Relativity and Flat Spacetime”';
const K2 = 'chapter 2 “Manifolds”';
const K3 = 'chapter 3 “Curvature”';
const K4 = 'chapter 4 “Gravitation”';
const K6 = 'chapter 6 “Weak Fields and Gravitational Radiation”';
const K7 = 'chapter 7 “The Schwarzschild Solution and Black Holes”';
const K8 = 'chapter 8 “Cosmology”';

type Src = ['cr' | 'ca', string];

const MAP: Record<string, { s: Src[]; note?: string }> = {
  'gr-u1-1-1': { s: [['ca', K2], ['cr', C3]] },
  'gr-u1-1-2': { s: [['cr', C4], ['ca', K1]] },
  'gr-u1-1-3': { s: [['ca', K3], ['cr', C5]], note: 'The covariant derivative is not named in a chapter title; these chapters treat it.' },
  'gr-u2-2-1': { s: [['ca', K3], ['cr', C3]], note: 'Metrics and geodesics are not named in a chapter title; these chapters treat them.' },
  'gr-u2-2-2': { s: [['cr', C1], ['ca', K4]], note: 'The equivalence principle is not named in a chapter title; these chapters treat it.' },
  'gr-u2-2-3': { s: [['cr', C5], ['ca', K3]] },
  'gr-u3-3-1': { s: [['cr', C8], ['ca', K1]], note: 'The stress–energy tensor is not named in a chapter title; these chapters treat it.' },
  'gr-u3-3-2': { s: [['ca', K4], ['cr', C8]], note: 'The field equations are not named in a chapter title; these chapters treat them.' },
  'gr-u3-3-3': { s: [['ca', K4], ['cr', C6]], note: 'The Newtonian limit is not named in a chapter title; these chapters treat it.' },
  'gr-u4-4-1': { s: [['ca', K7], ['cr', C6]] },
  'gr-u4-4-2': { s: [['ca', K7], ['cr', C6]] },
  'gr-u4-4-3': { s: [['cr', C6], ['ca', K7]], note: 'Rotating black holes are not named in a chapter title; these chapters treat black holes in general.' },
  'gr-u5-5-1': { s: [['ca', K6], ['cr', C9]] },
  'gr-u5-5-2': { s: [['cr', C9], ['ca', K6]] },
  'gr-u5-5-3': { s: [['ca', K8]], note: 'The FRW metric is not named in a chapter title; this chapter treats it.' },
};

export function grTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const out: Reference[] = row.s.map(([b, ch], i) => {
    const src = b === 'cr' ? CR : CA;
    return { id: `ref-gr-${id}-${i}`, title: `${src.title}, ${ch}`, author: src.author, url: src.url };
  });
  if (row.note) out[0] = { ...out[0], note: row.note };
  return out;
}

/** Attaches the sources to each spec. */
export const withGrRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? grTopicRefs(s.id) }));
