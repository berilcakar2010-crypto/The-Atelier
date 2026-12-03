import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Chapter-level sources for every Functional Analysis topic: Axler, Measure,
 * Integration & Real Analysis (Springer Graduate Texts in Mathematics 282,
 * open access; the publisher's chapter pages state a Creative Commons
 * Attribution-NonCommercial 4.0 licence). Chapter numbers and titles were
 * read from the publisher's chapter pages; section contents were not
 * available to read, so topics are matched to chapters by subject. The
 * report is docs/verification/functional-analysis.md.
 */

const CH: Record<number, string> = {
  6: 'chapter “Banach Spaces” (6)',
  7: 'chapter “Lp Spaces” (7)',
  8: 'chapter “Hilbert Spaces” (8)',
  10: 'chapter “Linear Maps on Hilbert Spaces” (10)',
};

const MAP: Record<string, number[]> = {
  'fa-u1-1-1': [6], 'fa-u1-1-2': [6, 7], 'fa-u1-1-3': [6],
  'fa-u2-2-1': [8], 'fa-u2-2-2': [8], 'fa-u2-2-3': [8],
  'fa-u3-3-1': [6], 'fa-u3-3-2': [7, 8], 'fa-u3-3-3': [10],
  'fa-u4-4-1': [6], 'fa-u4-4-2': [6], 'fa-u4-4-3': [6],
  'fa-u5-5-1': [10], 'fa-u5-5-2': [10], 'fa-u5-5-3': [10],
};

export function faTopicRefs(id: string): Reference[] {
  const chs = MAP[id];
  if (!chs) throw new Error(`No sources for ${id}`);
  return [
    {
      id: `ref-axler-fa-${id}`,
      title: `Measure, Integration & Real Analysis: ${chs.map((c) => CH[c]).join('; ')}`,
      author: 'S. Axler (Springer Graduate Texts in Mathematics 282, open access)',
      url: 'https://measure.axler.net/',
    },
  ];
}

/** Attaches the sources to each spec. */
export const withFaRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? faTopicRefs(s.id) }));
