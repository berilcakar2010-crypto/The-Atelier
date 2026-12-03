import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Chapter-level sources for every Measure Theory topic: Axler, Measure,
 * Integration & Real Analysis (Springer Graduate Texts in Mathematics 282,
 * open access; the publisher's chapter pages state a Creative Commons
 * Attribution-NonCommercial 4.0 licence). Chapter numbers and titles were
 * read from the publisher's chapter pages; section contents were not
 * available to read, so topics are matched to chapters by subject. The
 * report is docs/verification/measure-theory.md.
 */

const CH: Record<number, string> = {
  2: 'chapter “Measures” (2)',
  3: 'chapter “Integration” (3)',
  5: 'chapter “Product Measures” (5)',
  7: 'chapter “Lp Spaces” (7)',
};

const MAP: Record<string, number[]> = {
  'mt-u1-1-1': [2], 'mt-u1-1-2': [2], 'mt-u1-1-3': [2],
  'mt-u2-2-1': [2], 'mt-u2-2-2': [2], 'mt-u2-2-3': [2],
  'mt-u3-3-1': [2], 'mt-u3-3-2': [2],
  'mt-u4-4-1': [3], 'mt-u4-4-2': [3], 'mt-u4-4-3': [3],
  'mt-u5-5-1': [5], 'mt-u5-5-2': [5],
  'mt-u6-6-1': [7], 'mt-u6-6-2': [7],
};

export function mtTopicRefs(id: string): Reference[] {
  const chs = MAP[id];
  if (!chs) throw new Error(`No sources for ${id}`);
  return [
    {
      id: `ref-axler-${id}`,
      title: `Measure, Integration & Real Analysis: ${chs.map((c) => CH[c]).join('; ')}`,
      author: 'S. Axler (Springer Graduate Texts in Mathematics 282, open access)',
      url: 'https://measure.axler.net/',
    },
  ];
}

/** Attaches the sources to each spec. */
export const withMtRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? mtTopicRefs(s.id) }));
