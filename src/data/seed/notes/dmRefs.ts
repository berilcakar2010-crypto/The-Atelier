import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Chapter-level sources for every Discrete Mathematics topic. Units 1–4 cite
 * Levin, Discrete Mathematics: An Open Introduction (3rd ed.), whose pages
 * state a Creative Commons Attribution-ShareAlike 4.0 licence; chapter
 * titles were read from the American Institute of Mathematics' Open
 * Textbook Initiative page, which lists chapters but not sections, so topics
 * are matched to chapters by subject. Unit 5 cites Grinstead & Snell's
 * Introduction to Probability (chapter titles from the LibreTexts edition).
 * The report is docs/verification/discrete-mathematics.md.
 */

const LEVIN: Record<number, string> = {
  0: 'Introduction', 1: 'Counting', 2: 'Sequences', 3: 'Symbolic Logic and Proofs', 4: 'Graph Theory', 5: 'Additional Topics',
};
const GS: Record<number, string> = { 1: 'Discrete Probability Distributions', 3: 'Combinatorics', 6: 'Expected Value and Variance' };

/** [Levin chapters, Grinstead & Snell chapters]. */
const MAP: Record<string, [number[], number[]]> = {
  'dm-u1-1-1': [[0, 3], []], 'dm-u1-1-2': [[0, 3], []], 'dm-u1-1-3': [[2, 3], []],
  'dm-u2-2-1': [[1], []], 'dm-u2-2-2': [[1], []], 'dm-u2-2-3': [[1], []], 'dm-u2-2-4': [[5], []],
  'dm-u3-3-1': [[2], []], 'dm-u3-3-2': [[2], []], 'dm-u3-3-3': [[2], []],
  'dm-u4-4-1': [[4], []], 'dm-u4-4-2': [[4], []], 'dm-u4-4-3': [[4], []], 'dm-u4-4-4': [[4], []],
  'dm-u5-5-1': [[], [1, 3]], 'dm-u5-5-2': [[], [6]], 'dm-u5-5-3': [[], [1, 6]],
};

export function dmTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const [lv, gs] = row;
  const refs: Reference[] = [];
  if (lv.length)
    refs.push({
      id: `ref-levin-${id}`,
      title: `Discrete Mathematics: An Open Introduction: ${lv.map((c) => `chapter “${LEVIN[c]}” (${c})`).join('; ')}`,
      author: 'O. Levin (3rd ed., CC BY-SA 4.0)',
      url: 'https://discrete.openmathbooks.org/dmoi3.html',
    });
  if (gs.length)
    refs.push({
      id: `ref-gs-${id}`,
      title: `Introduction to Probability: ${gs.map((c) => `chapter “${GS[c]}” (${c})`).join('; ')}`,
      author: 'C. M. Grinstead & J. L. Snell (AMS; free under the GNU FDL; LibreTexts edition)',
      url: 'https://stats.libretexts.org/Bookshelves/Probability_Theory/Book%3A_Introductory_Probability_(Grinstead_and_Snell)',
    });
  return refs;
}

/** Attaches the sources to each spec. */
export const withDmRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? dmTopicRefs(s.id) }));
