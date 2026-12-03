import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Chapter-level sources for every Complex Analysis topic: Beck, Marchesi,
 * Pixton and Sabalka, A First Course in Complex Analysis (free online from
 * the authors). Chapter numbers and titles were read from the American
 * Institute of Mathematics' Open Textbook Initiative listing; the section
 * contents were not available to read, so topics are matched to chapters by
 * subject. The report is docs/verification/complex-analysis.md.
 */

const CH: Record<number, string> = {
  1: 'chapter “Complex Numbers” (1)',
  2: 'chapter “Differentiation” (2)',
  3: 'chapter “Examples of Functions” (3)',
  4: 'chapter “Integration” (4)',
  5: 'chapter “Consequences of Cauchy’s Theorem” (5)',
  6: 'chapter “Harmonic Functions” (6)',
  7: 'chapter “Power Series” (7)',
  8: 'chapter “Taylor and Laurent Series” (8)',
  9: 'chapter “Isolated Singularities and the Residue Theorem” (9)',
};

const MAP: Record<string, number[]> = {
  'ca-u1-1-1': [1], 'ca-u1-1-2': [3], 'ca-u1-1-3': [3, 1],
  'ca-u2-2-1': [2], 'ca-u2-2-2': [2], 'ca-u2-2-3': [6],
  'ca-u3-3-1': [4], 'ca-u3-3-2': [4], 'ca-u3-3-3': [4, 5],
  'ca-u4-4-1': [8, 7], 'ca-u4-4-2': [9],
  'ca-u5-5-1': [9], 'ca-u5-5-2': [9], 'ca-u5-5-3': [9],
};

export function caTopicRefs(id: string): Reference[] {
  const chs = MAP[id];
  if (!chs) throw new Error(`No sources for ${id}`);
  return [
    {
      id: `ref-bmps-${id}`,
      title: `A First Course in Complex Analysis: ${chs.map((c) => CH[c]).join('; ')}`,
      author: 'M. Beck, G. Marchesi, D. Pixton and L. Sabalka (free online from the authors)',
      url: 'https://matthbeck.github.io/complex.html',
    },
  ];
}

/** Attaches the sources to each spec. */
export const withCaRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? caTopicRefs(s.id) }));
