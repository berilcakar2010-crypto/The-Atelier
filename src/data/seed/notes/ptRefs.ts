import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Chapter-level sources for every Probability Theory topic. Chapter titles
 * were copied from the contents of Grinstead & Snell's Introduction to
 * Probability (2nd rev. ed., LibreTexts edition) and class titles from the
 * MIT OCW 18.05 (Spring 2022) readings page. The verification report is
 * docs/verification/probability-theory.md.
 */

const GS: Record<number, string> = {
  1: 'Discrete Probability Distributions', 2: 'Continuous Probability Densities', 3: 'Combinatorics', 4: 'Conditional Probability',
  5: 'Distributions and Densities', 6: 'Expected Value and Variance', 7: 'Sums of Random Variables', 8: 'Law of Large Numbers',
  9: 'Central Limit Theorem', 10: 'Generating Functions', 11: 'Markov Chains', 12: 'Random Walks',
};

const OCW: Record<string, string> = {
  '1a': 'Introduction', '1b': 'Counting and Sets', '2': 'Probability: Terminology and Examples', '3': 'Conditional Probability, Independence, Bayes’ Theorem',
  '4a': 'Discrete Random Variables', '4b': 'Expected Value of Discrete Random Variables', '5a': 'Variance of Discrete Random Variables', '5b': 'Continuous Random Variables',
  '5c': 'Gallery of Continuous Random Variables', '5d': 'Manipulating Random Variables', '6a': 'Continuous Random Variables: Expectation and Variance',
  '6b': 'Central Limit Theorem', '7a': 'Joint Distributions, Independence', '7b': 'Covariance and Correlation', '15': 'Beta Distributions, Conjugate Priors',
};

/** [Grinstead & Snell chapters, MIT 18.05 classes]. */
type Row = [number[], string[]];

const MAP: Record<string, Row> = {
  'pt-u1-1-1': [[1], ['1a', '2']],
  'pt-u1-1-2': [[1], ['1b', '2']],
  'pt-u1-1-3': [[3], ['1b']],
  'pt-u2-2-1': [[4], ['3']],
  'pt-u2-2-2': [[4], ['3']],
  'pt-u2-2-3': [[4], ['3']],
  'pt-u2-2-4': [[4], ['3']],
  'pt-u3-3-1': [[1, 5], ['4a']],
  'pt-u3-3-2': [[2, 5], ['5b']],
  'pt-u3-3-3': [[5], ['4a', '5b']],
  'pt-u3-3-4': [[5, 7], ['5d']],
  'pt-u4-4-1': [[5], ['4a']],
  'pt-u4-4-2': [[5], ['5c']],
  'pt-u4-4-3': [[5], ['5c', '15']],
  'pt-u5-5-1': [[4, 7], ['7a']],
  'pt-u5-5-2': [[4, 7], ['7a']],
  'pt-u5-5-3': [[6], ['7b']],
  'pt-u6-6-1': [[6], ['4b', '6a']],
  'pt-u6-6-2': [[6], ['5a', '6a']],
  'pt-u6-6-3': [[10], []],
  'pt-u6-6-4': [[4, 6], []],
  'pt-u7-7-1': [[8], []],
  'pt-u7-7-2': [[8], ['6b']],
  'pt-u7-7-3': [[9], ['6b']],
  'pt-u8-8-1': [[11], []],
  'pt-u8-8-2': [[11], []],
  'pt-u8-8-3': [[11], []],
  'pt-u8-8-4': [[12, 11], []],
};

export function ptTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const [ch, cl] = row;
  const refs: Reference[] = [
    {
      id: `ref-gs-${id}`,
      title: `Introduction to Probability: ${ch.map((n) => `Ch. ${n} ${GS[n]}`).join('; ')}`,
      author: 'C. M. Grinstead & J. L. Snell (AMS; free under the GNU FDL; LibreTexts edition)',
      url: 'https://stats.libretexts.org/Bookshelves/Probability_Theory/Book%3A_Introductory_Probability_(Grinstead_and_Snell)',
    },
  ];
  if (cl.length)
    refs.push({
      id: `ref-ocw1805-${id}`,
      title: `MIT 18.05 readings: ${cl.map((k) => `Class ${k} ${OCW[k]}`).join('; ')}`,
      author: 'J. Orloff & J. Bloom, MIT OpenCourseWare (Spring 2022)',
      url: 'https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/classes-reading-and-in-class-materials',
    });
  return refs;
}

/** Attaches the chapter-level sources to each spec. */
export const withPtRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? ptTopicRefs(s.id) }));
