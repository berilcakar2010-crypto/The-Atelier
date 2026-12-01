import { buildNotes } from './build';
import { bioA } from './bioA';
import { bioB } from './bioB';
import { calcA } from './calcA';
import { calcB } from './calcB';
import { calcC } from './calcC';
import { statsA } from './statsA';
import { statsB } from './statsB';

const BIO_REFS = [{ id: 'ref-os-bio-ap', title: 'Biology for AP® Courses', author: 'OpenStax', url: 'https://openstax.org/details/books/biology-ap-courses' }];
const CALC_REFS = [
  { id: 'ref-os-calc-1', title: 'Calculus Volume 1', author: 'OpenStax', url: 'https://openstax.org/details/books/calculus-volume-1' },
  { id: 'ref-os-calc-2', title: 'Calculus Volume 2', author: 'OpenStax', url: 'https://openstax.org/details/books/calculus-volume-2' },
];
const STATS_REFS = [{ id: 'ref-os-stats', title: 'Introductory Statistics 2e', author: 'OpenStax', url: 'https://openstax.org/details/books/introductory-statistics-2e' }];

/** Every note spec, exported for tests. */
export const ALL_NOTE_SPECS = [...bioA, ...bioB, ...calcA, ...calcB, ...calcC, ...statsA, ...statsB];

const bio = buildNotes([...bioA, ...bioB], BIO_REFS);
const calc = buildNotes([...calcA, ...calcB, ...calcC], CALC_REFS);
const stats = buildNotes([...statsA, ...statsB], STATS_REFS);

export const noteLessons = [...bio.lessons, ...calc.lessons, ...stats.lessons];
export const noteQuestions = [...bio.questions, ...calc.questions, ...stats.questions];
