import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Chapter-level sources for every Topology topic: Schlicker, Topology: An
 * Inquiry-Based Approach (Creative Commons BY-NC-SA, GVSU) for units 1–4,
 * and Hatcher, Algebraic Topology (free online from the author), chapter 0
 * and the sections of chapter 1, for unit 5. Chapter and section titles were
 * read from the books' contents pages; topics are matched to chapters by
 * subject. The report is docs/verification/topology.md.
 */

const SCH: Record<number, string> = {
  3: 'Metric Spaces', 4: 'Applications of Metric Spaces', 6: 'Continuous Functions in Metric Spaces', 7: 'Open Balls and Neighborhoods in Metric Spaces',
  9: 'Sequences in Metric Spaces', 10: 'Closed Sets in Metric Spaces', 12: 'Topological Spaces', 13: 'Closed Sets in Topological Spaces',
  14: 'Continuity and Homeomorphisms', 15: 'Subspaces', 16: 'Quotient Spaces', 17: 'Compact Spaces', 18: 'Connected Spaces',
  19: 'Path Connected Spaces', 20: 'Products of Topological Spaces',
};
const HAT: Record<string, string> = {
  '0': 'ch. 0 Some Underlying Geometric Notions',
  '1.1': '§1.1 Basic Constructions',
  '1.2': '§1.2 Van Kampen’s Theorem',
  '1.3': '§1.3 Covering Spaces',
};

const MAP: Record<string, { sch?: number[]; hat?: string[] }> = {
  'top-u1-1-1': { sch: [12] }, 'top-u1-1-2': { sch: [12] }, 'top-u1-1-3': { sch: [13, 10] }, 'top-u1-1-4': { sch: [13] },
  'top-u2-2-1': { sch: [14, 6] }, 'top-u2-2-2': { sch: [14] }, 'top-u2-2-3': { sch: [15, 20] }, 'top-u2-2-4': { sch: [16] },
  'top-u3-3-1': { sch: [17] }, 'top-u3-3-2': { sch: [17] }, 'top-u3-3-3': { sch: [18] }, 'top-u3-3-4': { sch: [19, 18] },
  'top-u4-4-1': { sch: [3, 7] }, 'top-u4-4-2': { sch: [9, 10] }, 'top-u4-4-3': { sch: [4] },
  'top-u5-5-1': { hat: ['1.1'] }, 'top-u5-5-2': { hat: ['1.1'] }, 'top-u5-5-3': { hat: ['1.3'] }, 'top-u5-5-4': { hat: ['0', '1.2'] },
};

export function topTopicRefs(id: string): Reference[] {
  const m = MAP[id];
  if (!m) throw new Error(`No sources for ${id}`);
  const refs: Reference[] = [];
  if (m.sch)
    refs.push({
      id: `ref-schlicker-${id}`,
      title: `Topology: An Inquiry-Based Approach: ${m.sch.map((c) => `ch. ${c} ${SCH[c]}`).join('; ')}`,
      author: 'S. Schlicker (free online, Creative Commons Attribution-NonCommercial-ShareAlike licence; Grand Valley State University)',
      url: 'https://gvsuoer.github.io/topology/',
    });
  if (m.hat)
    refs.push({
      id: `ref-hatcher-${id}`,
      title: `Algebraic Topology: ${m.hat.map((s) => HAT[s]).join('; ')}`,
      author: 'A. Hatcher (free online from the author)',
      url: 'https://pi.math.cornell.edu/~hatcher/AT/ATchapters.html',
    });
  return refs;
}

/** Attaches the sources to each spec. */
export const withTopRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? topTopicRefs(s.id) }));
