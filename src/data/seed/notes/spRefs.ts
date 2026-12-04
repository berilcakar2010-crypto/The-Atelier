import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Sources for every Stochastic Processes topic: Kyle Siegrist’s
 * Probability, Mathematical Statistics, Stochastic Processes (“Random”),
 * University of Alabama in Huntsville, licensed CC BY 2.0. Chapter and
 * section titles are those listed on randomservices.org, whose chapter
 * numbering starts from 0 (the LibreTexts edition numbers them one higher).
 * The site lists no section on stochastic calculus; the LibreTexts summary of
 * the Brownian Motion chapter says it studies the Itô integral, so Unit 6
 * cites that chapter. The report is
 * docs/verification/stochastic-processes.md.
 */

const URL = 'https://www.randomservices.org/random/';
const LIBRE = 'https://stats.libretexts.org/Bookshelves/Probability_Theory/Book%3A_Probability_Mathematical_Statistics_and_Stochastic_Processes_(Siegrist)';

const MAP: Record<string, [string, number, string[]]> = {
  'sp-u1-1-1': ['Markov Processes', 15, ['Introduction', 'Introduction to Discrete Time Chains']],
  'sp-u1-1-2': ['Markov Processes', 15, ['Recurrence and Transience', 'Periodicity']],
  'sp-u1-1-3': ['Markov Processes', 15, ['Stationary and Limiting Distributions', 'Time Reversal in Discrete Time Chains', 'Random Walks on Graphs']],
  'sp-u2-2-1': ['The Poisson Process', 13, ['The Exponential Distribution', 'The Gamma Distribution', 'The Poisson Distribution']],
  'sp-u2-2-2': ['The Poisson Process', 13, ['Thinning and Superpositon']],
  'sp-u2-2-3': ['The Poisson Process', 13, ['Non-homogeneous Poisson Processes', 'Compound Poisson Processes']],
  'sp-u3-3-1': ['Markov Processes', 15, ['Introduction to Continuous Time Chains', 'Transition Matrices and Generators']],
  'sp-u3-3-2': ['Markov Processes', 15, ['Continuous Time Birth-Death Chains', 'Queuing Chains']],
  'sp-u3-3-3': ['Markov Processes', 15, ['Stationary and Limiting Distributions', 'Time Reversal in Continuous Time Chains']],
  'sp-u4-4-1': ['Martingales', 16, ['Introduction', 'Properties and Constructions']],
  'sp-u4-4-2': ['Martingales', 16, ['Stopping Times']],
  'sp-u4-4-3': ['Martingales', 16, ['Inequalities', 'Convergence']],
  'sp-u5-5-1': ['Brownian Motion', 17, ['Standard Brownian Motion']],
  'sp-u5-5-2': ['Brownian Motion', 17, ['Standard Brownian Motion', 'Brownian Motion with Drift and Scaling']],
  'sp-u5-5-3': ['Brownian Motion', 17, ['The Brownian Bridge', 'Geometric Brownian Motion']],
  'sp-u6-6-1': ['Brownian Motion', 17, ['Standard Brownian Motion']],
  'sp-u6-6-2': ['Brownian Motion', 17, []],
  'sp-u6-6-3': ['Brownian Motion', 17, ['Geometric Brownian Motion']],
};

export function spTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const [chapter, n, sections] = row;
  const unit6 = id.startsWith('sp-u6');
  return [
    {
      id: `ref-siegrist-${id}`,
      title: `Probability, Mathematical Statistics, Stochastic Processes: chapter “${chapter}” (${n})${sections.length ? `, sections ${sections.map((s) => `“${s}”`).join(', ')}` : ''}`,
      author: 'Kyle Siegrist (CC BY 2.0)',
      url: unit6 ? LIBRE : URL,
      ...(unit6 ? { note: 'The LibreTexts edition’s chapter summary says the chapter covers the Itô integral; the section list does not name it.' } : {}),
    },
  ];
}

/** Attaches the sources to each spec. */
export const withSpRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? spTopicRefs(s.id) }));
