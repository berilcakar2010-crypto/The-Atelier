import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Sources for every Mathematical Statistics topic: Penn State's STAT 415
 * course notes, Introduction to Mathematical Statistics, whose home page
 * states “These notes are free to use under Creative Commons license CC BY-NC
 * 4.0”. The pages read describe their sections in prose rather than listing
 * lessons, so topics cite sections by the subject the notes give them:
 * estimation (point estimates and confidence intervals), hypothesis tests
 * (including ANOVA and tests for a linear relationship), Bayesian estimation,
 * and “More Theory & Practice” (sufficiency, power and likelihood-ratio
 * tests). The report is
 * docs/verification/mathematical-statistics.md.
 */

const SECTIONS: Record<string, string> = {
  est: 'section on estimation (point estimates and confidence intervals)',
  test: 'section on hypothesis testing',
  theory: 'section “More Theory & Practice” (sufficiency, power, likelihood-ratio tests)',
  bayes: 'section on Bayesian estimation',
};

const MAP: Record<string, string[]> = {
  'ms-u1-1-1': ['est'], 'ms-u1-1-2': ['est'],
  'ms-u2-2-1': ['est'], 'ms-u2-2-2': ['est'], 'ms-u2-2-3': ['est'], 'ms-u2-2-4': ['theory'],
  'ms-u3-3-1': ['est'], 'ms-u3-3-2': ['est'],
  'ms-u4-4-1': ['test', 'theory'], 'ms-u4-4-2': ['theory'], 'ms-u4-4-3': ['theory'],
  'ms-u5-5-1': ['est'], 'ms-u5-5-2': ['est', 'test'], 'ms-u5-5-3': ['test'],
  'ms-u6-6-1': ['bayes'], 'ms-u6-6-2': ['bayes'], 'ms-u6-6-3': ['bayes'],
};

export function msTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  return [
    {
      id: `ref-psu-${id}`,
      title: `STAT 415: Introduction to Mathematical Statistics: ${row.map((k) => SECTIONS[k]).join('; ')}`,
      author: 'Penn State Eberly College of Science (CC BY-NC 4.0)',
      url: 'https://online.stat.psu.edu/stat415/',
    },
  ];
}

/** Attaches the sources to each spec. */
export const withMsRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? msTopicRefs(s.id) }));
