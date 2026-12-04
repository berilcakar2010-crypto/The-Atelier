import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Sources for every Mathematical Modeling topic:
 * - Hiroki Sayama, Introduction to the Modeling and Analysis of Complex
 *   Systems, LibreTexts edition (CC BY-NC-SA 3.0), by chapter title (the
 *   contents page lists no sections);
 * - Jeffrey R. Chasnov, Mathematical Biology, LibreTexts edition (CC BY 3.0),
 *   by chapter, with section titles for chapter 4 as listed.
 * Neither source names dimensional analysis, estimation, random walks,
 * least-squares fitting, model selection or sensitivity analysis in its
 * chapter titles; those topics cite the nearest chapter and say so in a
 * note. The report is docs/verification/mathematical-modeling.md.
 */

const SAYAMA = 'https://math.libretexts.org/Bookshelves/Applied_Mathematics/Book%3A_Introduction_to_the_Modeling_and_Analysis_of_Complex_Systems_(Sayama)';
const CHASNOV = 'https://math.libretexts.org/Bookshelves/Applied_Mathematics/Mathematical_Biology_(Chasnov)';

const S: Record<number, string> = {
  1: 'Introduction to Modeling and Analysis',
  2: 'Fundamentals of Modeling',
  3: 'Basics of Dynamical Systems',
  4: 'Discrete-Time Models I - Modeling',
  5: 'Discrete-Time Models II - Analysis',
  6: 'Continuous-Time Models I - Modeling',
  7: 'Continuous-Time Models II - Analysis',
  8: 'Bifurcations',
  9: 'Chaos',
  10: 'Interactive Simulations of Complex Systems',
  11: 'Cellular Automata I - Modeling',
  12: 'Cellular Automata II - Analysis',
  19: 'Agent-Based Models',
};
const C: Record<number, string> = { 1: 'Population Dynamics', 3: 'Stochastic Population Growth', 4: 'Infectious Disease Modeling' };

type Row = { s?: number[]; c?: [number, string[]][]; note?: string };

const MAP: Record<string, Row> = {
  'mod-u1-1-1': { s: [1, 2] },
  'mod-u1-1-2': { s: [2], note: 'Neither source names estimation or units in its chapter titles; the chapter cited covers how models are built.' },
  'mod-u2-2-1': { s: [2], note: 'Neither source names dimensional analysis or the Buckingham π theorem in its chapter titles; the chapter cited covers model formulation in general.' },
  'mod-u2-2-2': { s: [6], c: [[1, []]], note: 'Nondimensionalisation is not named in the chapter titles; the chapters cited cover the continuous-time and population models that the topic rescales.' },
  'mod-u3-3-1': { s: [4, 5, 8, 9] },
  'mod-u3-3-2': { s: [3, 6, 7] },
  'mod-u3-3-3': { s: [7, 8] },
  'mod-u4-4-1': { c: [[1, []]], s: [6], note: 'The sections of Chasnov’s chapter 1 were not read; harvesting is not named in either source’s chapter titles.' },
  'mod-u4-4-2': { c: [[1, []]], s: [7], note: 'The sections of Chasnov’s chapter 1 were not read, so predator–prey models are not confirmed by a section title.' },
  'mod-u4-4-3': { c: [[4, ['4.1 The SI Model', '4.3 The SIR Epidemic Disease Model', '4.4 Vaccination']]] },
  'mod-u5-5-1': { s: [10], note: 'Neither source names random walks or Monte Carlo in its chapter titles; the chapter cited covers simulation.' },
  'mod-u5-5-2': { c: [[3, []]] },
  'mod-u5-5-3': { s: [11, 12, 19] },
  'mod-u6-6-1': { s: [2], note: 'Neither source names least-squares fitting in its chapter titles; the chapter cited covers modelling in general.' },
  'mod-u6-6-2': { s: [1, 2], note: 'Neither source names validation or model selection in its chapter titles; the chapters cited cover modelling in general.' },
  'mod-u6-6-3': { s: [2], note: 'Neither source names sensitivity analysis in its chapter titles; the chapter cited covers modelling in general.' },
};

const q = (xs: string[]) => xs.map((s) => `“${s}”`).join(', ');

export function modTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const out: Reference[] = [];
  for (const n of row.s ?? []) {
    out.push({ id: `ref-sayama-${id}-${n}`, title: `Introduction to the Modeling and Analysis of Complex Systems, chapter ${n} “${S[n]}”`, author: 'Hiroki Sayama (CC BY-NC-SA 3.0)', url: SAYAMA });
  }
  for (const [n, sections] of row.c ?? []) {
    out.push({ id: `ref-chasnov-${id}-${n}`, title: `Mathematical Biology, chapter ${n} “${C[n]}”${sections.length ? `, sections ${q(sections)}` : ''}`, author: 'Jeffrey R. Chasnov (CC BY 3.0)', url: CHASNOV });
  }
  if (row.note) out[0] = { ...out[0], note: row.note };
  return out;
}

/** Attaches the sources to each spec. */
export const withModRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? modTopicRefs(s.id) }));
