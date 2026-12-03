import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Section-level sources for every Real Analysis topic: Lebl, Basic Analysis I:
 * Introduction to Real Analysis (free online, Creative Commons licence).
 * Section numbers and titles were read from the book's online table of
 * contents. Topics are matched to sections by subject; Weierstrass
 * approximation is not one of the cited sections, so topic 6.4 cites the
 * sections on uniform convergence it builds on. The report is
 * docs/verification/real-analysis.md.
 */

const LEBL: Record<string, string> = {
  '1.1': '§1.1 Basic properties',
  '1.2': '§1.2 The set of real numbers',
  '1.3': '§1.3 Absolute value and bounded functions',
  '1.4': '§1.4 Intervals and the size of R',
  '2.1': '§2.1 Sequences and limits',
  '2.2': '§2.2 Facts about limits of sequences',
  '2.3': '§2.3 Limit superior, limit inferior, and Bolzano–Weierstrass',
  '2.4': '§2.4 Cauchy sequences',
  '2.5': '§2.5 Series',
  '2.6': '§2.6 More on series',
  '3.1': '§3.1 Limits of functions',
  '3.2': '§3.2 Continuous functions',
  '3.3': '§3.3 Extreme and intermediate value theorems',
  '3.4': '§3.4 Uniform continuity',
  '4.1': '§4.1 The derivative',
  '4.2': '§4.2 Mean value theorem',
  '4.3': '§4.3 Taylor’s theorem',
  '5.1': '§5.1 The Riemann integral',
  '5.2': '§5.2 Properties of the integral',
  '5.3': '§5.3 Fundamental theorem of calculus',
  '6.1': '§6.1 Pointwise and uniform convergence',
  '6.2': '§6.2 Interchange of limits',
};

const MAP: Record<string, string[]> = {
  'ra-u1-1-1': ['1.1'], 'ra-u1-1-2': ['1.1', '1.2'], 'ra-u1-1-3': ['1.2', '1.3'], 'ra-u1-1-4': ['1.2', '1.4'],
  'ra-u2-2-1': ['2.1'], 'ra-u2-2-2': ['2.1', '2.2'], 'ra-u2-2-3': ['2.3'], 'ra-u2-2-4': ['2.4', '2.5'],
  'ra-u3-3-1': ['3.1'], 'ra-u3-3-2': ['3.2'], 'ra-u3-3-3': ['3.3'], 'ra-u3-3-4': ['3.4'],
  'ra-u4-4-1': ['4.1'], 'ra-u4-4-2': ['4.2'], 'ra-u4-4-3': ['4.3'],
  'ra-u5-5-1': ['5.1'], 'ra-u5-5-2': ['5.1', '5.2'], 'ra-u5-5-3': ['5.3'],
  'ra-u6-6-1': ['6.1'], 'ra-u6-6-2': ['6.1', '6.2'], 'ra-u6-6-3': ['2.6', '6.2'], 'ra-u6-6-4': ['6.1', '6.2'],
};

export function raTopicRefs(id: string): Reference[] {
  const secs = MAP[id];
  if (!secs) throw new Error(`No sources for ${id}`);
  return [
    {
      id: `ref-lebl-${id}`,
      title: `Basic Analysis I: Introduction to Real Analysis: ${secs.map((s) => LEBL[s]).join('; ')}`,
      author: 'J. Lebl (free online, Creative Commons licence)',
      url: 'https://www.jirka.org/ra/',
    },
  ];
}

/** Attaches the sources to each spec. */
export const withRaRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? raTopicRefs(s.id) }));
