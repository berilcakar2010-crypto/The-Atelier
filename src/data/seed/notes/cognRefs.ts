import type { NoteSpec } from './build';
import type { Reference } from '../../../domain/types';

/**
 * Sources for the Cognitive Neuroscience topics.
 *
 * Three open books:
 *
 *  - CCN: “Computational Cognitive Neuroscience, 5th Edition”, Randall
 *    C. O'Reilly, Yuko Munakata, Michael J. Frank, Thomas E. Hazy and
 *    Contributors. The book site (book.compcogneuro.org) states
 *    “Licensed under CC-BY-4.0”. LICENCE CONFLICT TO DISCLOSE: the
 *    README of the book's source repository carries both “Licensed
 *    under CC-BY-4.0” and the phrase “All rights reserved” in the same
 *    passage. This course follows the explicit grant, cites only
 *    chapter and section titles, and records the conflict here, in the
 *    verification report and in LIMITATIONS.
 *
 *    CCN does not number its sections, so it is cited as
 *    `chapter N section “Title”`. Chapter H1s and `##` section titles
 *    were read verbatim from the repository markdown
 *    (raw.githubusercontent.com/compcogneuro/book/main/chapter-NN.md)
 *    on 2026-12-12. Two chapter 6 section titles carry markdown
 *    emphasis asterisks on the page (`*What*`, `*Where/How*`); the
 *    asterisks are stripped here and the stripping is disclosed, since
 *    they are typesetting rather than part of the title.
 *
 *  - BP: “Biological Psychology”, Michael Hove (Fitchburg State
 *    University) and Steven A. Martinez (Temple University), on Social
 *    Sciences LibreTexts, “shared under a CC BY-NC-SA 4.0 license”
 *    (tags license:ccbyncsa, licenseversion:40). Section titles read
 *    verbatim on 2026-12-12.
 *
 *  - PSY: OpenStax “Psychology 2e”, Rose M. Spielman (content lead),
 *    William J. Jenkins and Marilyn D. Lovett (senior contributing
 *    authors). The preface states that the book “is licensed under a
 *    Creative Commons Attribution-NonCommercial-ShareAlike 4.0 (CC
 *    BY-NC-SA) license”. Section titles read verbatim from each
 *    chapter's introduction outline on 2026-12-12.
 *
 * None of the three is a problem book, so several topics carry a note
 * saying that the citation gives the surrounding science rather than
 * the particular number; every number in the course is recomputed
 * independently by docs/verification/cognitive_neuroscience_check.py.
 */
const CCN = {
  title: 'Computational Cognitive Neuroscience, 5th Edition',
  author:
    "Randall C. O'Reilly, Yuko Munakata, Michael J. Frank, Thomas E. Hazy and Contributors (Creative Commons Attribution 4.0)",
  url: 'https://book.compcogneuro.org/',
};

const BP = {
  title: 'Biological Psychology',
  author:
    'Michael Hove and Steven A. Martinez (Creative Commons Attribution-NonCommercial-ShareAlike 4.0)',
  url: 'https://socialsci.libretexts.org/Bookshelves/Psychology/Biological_Psychology/Biological_Psychology_(Hove_and_Martinez)',
};

const PSY = {
  title: 'Psychology 2e',
  author:
    'Rose M. Spielman, William J. Jenkins and Marilyn D. Lovett, OpenStax (Creative Commons Attribution-NonCommercial-ShareAlike 4.0)',
  url: 'https://openstax.org/books/psychology-2e/pages/preface',
};

/** CCN chapter titles, verbatim (read 2026-12-12; the Part prefixes are on the page). */
const CH: Record<string, string> = {
  '5': 'Part II: Brain Areas',
  '6': 'Perception and Attention',
  '7': 'Memory',
  '8': 'Motor Control and Reinforcement Learning',
  '9': 'Executive Function',
  '10': 'Language',
};

/** CCN section titles, verbatim by chapter (asterisks stripped in 6c and 6d). */
const CS: Record<string, string> = {
  '5a': 'Navigating the Functional Anatomy of the Brain',
  '5b': 'Perception and Attention: What vs. Where',
  '5c': 'Memory: Temporal Cortex and the Hippocampus',
  '5d': 'Executive Function: Prefrontal Cortex and Basal Ganglia',
  '6a': 'Biology of Perception',
  '6b': 'Oriented Edge Detectors in Primary Visual Cortex',
  '6c': 'Invariant Object Recognition in the What Pathway',
  '6d': 'Spatial Attention and Neglect in the Where/How Pathway',
  '7a': 'Episodic Memory',
  '7b': 'The Hippocampus and Pattern Separation / Pattern Completion',
  '7c': 'Complementary Learning Systems',
  '7d': 'Familiarity and Recognition Memory',
  '8a': 'Basal Ganglia, Action Selection and Reinforcement Learning',
  '8b': 'Dopamine and Temporal Difference Reinforcement Learning',
  '9a': 'Biology of PFC/BG and Dopamine Supporting Robust Active Maintenance',
  '9b': 'The PBWM Computational Model',
  '9c': 'Dynamic Updating of PFC Active Memory: The SIR Model',
  '9d': 'More Complex Dynamic Updating of PFC Active Memory: The N-Back Task',
  '9e': 'Affective Influences over Executive Function: Roles of the OFC and ACC',
  '10a': 'Biology of Language',
  '10b': 'Latent Semantics in Word Co-Occurrence',
  '10c': 'Spelling to Sound Mappings in Word Reading',
  '10d': 'Reading and Dyslexia in the Triangle Model',
  '10e': 'Syntax and Semantics in a Sentence Gestalt',
  '10f': 'Next Steps in Language Modeling of Sentences and Beyond',
};

/** Hove and Martinez section titles, verbatim (read 2026-12-12). */
const SB: Record<string, string> = {
  '4.2': 'Historical Methods – Studies of Brain Damage in Humans',
  '4.3': 'Invasive Physiological Research Methods',
  '4.4': 'Tools of Cognitive Neuroscience – EEG and MEG',
  '4.5': 'Tools of Cognitive Neuroscience – Brain imaging, PET and MRI',
  '4.6': 'Techniques that Modulate Brain Activity',
  '8.2': 'Types of Memory',
  '8.3': 'Brain Structures in Memory',
  '8.5': 'Stages of Memory',
  '8.7': 'Memory-Related Disorders',
  '10.1': 'What is it?',
  '10.2': 'Basic Emotions',
  '10.4': 'Brain Structures have Multiple Functions',
};

/** Psychology 2e section titles, verbatim (read 2026-12-12). */
const SP: Record<string, string> = {
  '4.1': 'What Is Consciousness?',
  '4.2': 'Sleep and Why We Sleep',
  '4.3': 'Stages of Sleep',
  '4.4': 'Sleep Problems and Disorders',
  '4.5': 'Substance Use and Abuse',
  '4.6': 'Other States of Consciousness',
  '5.1': 'Sensation versus Perception',
  '5.2': 'Waves and Wavelengths',
  '5.3': 'Vision',
  '5.6': 'Gestalt Principles of Perception',
  '7.1': 'What Is Cognition?',
  '7.2': 'Language',
  '7.3': 'Problem Solving',
  '8.1': 'How Memory Functions',
  '8.3': 'Problems with Memory',
  '10.4': 'Emotion',
  '12.1': 'What Is Social Psychology?',
  '12.4': 'Conformity, Compliance, and Obedience',
  '12.5': 'Prejudice and Discrimination',
  '12.7': 'Prosocial Behavior',
};

type Row = { c?: string[]; b?: string[]; p?: string[]; note?: string };

const MAP: Record<string, Row> = {
  'cogn-u1-1-1': { b: ['4.2', '4.3', '4.6'], c: ['5a'] },
  'cogn-u1-1-2': {
    b: ['4.4', '4.5'],
    note: 'The canonical haemodynamic response function whose shape and timing are used here is not named in a section title; the sections cited cover what EEG, MEG, PET and MRI measure, and the function is written out in full in the note and recomputed in the verification script.',
  },
  'cogn-u2-2-1': { p: ['5.1', '5.2', '5.3'], c: ['6a', '6b'] },
  'cogn-u2-2-2': { c: ['6c'], p: ['5.6'] },
  'cogn-u3-3-1': { c: ['6d', '5b'] },
  'cogn-u3-3-2': {
    c: ['6d'],
    p: ['5.1'],
    note: 'The divided-attention cost measured as a search slope is not named in a chapter or section title; the sections cited cover spatial attention, neglect and the separation of sensation from perception, and every slope quoted here is recomputed in the verification script from the model stated in the note.',
  },
  'cogn-u4-4-1': { c: ['7a', '7b', '5c'], b: ['8.3'] },
  'cogn-u4-4-2': {
    c: ['7c', '7d'],
    b: ['8.2', '8.5', '8.7'],
    p: ['8.1', '8.3'],
    note: 'Signal detection theory and the power law of forgetting are not named in a chapter or section title; the sections cited cover recognition memory, the stages of memory and the problems with memory, and both models are written out in the note and recomputed in the verification script.',
  },
  'cogn-u5-5-1': { c: ['10a', '10b', '10c', '10d'] },
  'cogn-u5-5-2': { c: ['10e', '10f'], p: ['7.2'] },
  'cogn-u6-6-1': { c: ['9a', '9b', '9c', '9d', '5d'] },
  'cogn-u6-6-2': {
    c: ['8a', '8b'],
    p: ['7.1', '7.3'],
    note: 'The two-boundary drift diffusion model whose error rate and decision time are computed here is not named in a chapter or section title; the sections cited cover action selection, reinforcement learning and problem solving, and the first-passage expressions are written out in the note and re-derived in the verification script.',
  },
  'cogn-u7-7-1': { b: ['10.1', '10.2', '10.4'], p: ['10.4'] },
  'cogn-u7-7-2': {
    p: ['12.1', '12.4', '12.5', '12.7'],
    c: ['9e'],
    note: 'The statistical machinery of effect sizes, replication power and shrinkage is not named in a chapter or section title; the sections cited give the social cognition findings being weighed, and every estimate quoted here is recomputed in the verification script.',
  },
  'cogn-u8-8-1': {
    p: ['4.1', '4.6'],
    b: ['4.4'],
    note: 'The no-report and signal detection designs analysed here are not named in a section title; the sections cited cover what consciousness is taken to be, other states of consciousness and what EEG and MEG measure, and the designs are specified in full in the note.',
  },
  'cogn-u8-8-2': { p: ['4.2', '4.3', '4.4', '4.5'] },
};

export function cognTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const out: Reference[] = [];
  for (const k of row.c ?? []) {
    const ch = k.replace(/[a-z]+$/, '');
    out.push({
      id: `ref-cogn-${id}-c${k}`,
      title: `${CCN.title}, chapter ${ch} “${CH[ch]}” section “${CS[k]}”`,
      author: CCN.author,
      url: CCN.url,
    });
  }
  for (const k of row.b ?? []) {
    out.push({
      id: `ref-cogn-${id}-b${k.replace(/\./g, '-')}`,
      title: `${BP.title}, section ${k} “${SB[k]}”`,
      author: BP.author,
      url: BP.url,
    });
  }
  for (const k of row.p ?? []) {
    out.push({
      id: `ref-cogn-${id}-p${k.replace(/\./g, '-')}`,
      title: `${PSY.title}, section ${k} “${SP[k]}”`,
      author: PSY.author,
      url: PSY.url,
    });
  }
  if (row.note) out[0] = { ...out[0], note: row.note };
  return out;
}

/** Attaches the sources to each spec. */
export const withCognRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? cognTopicRefs(s.id) }));
