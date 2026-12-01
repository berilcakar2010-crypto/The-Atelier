import { buildExtraQuestions, buildNotes } from './build';
import { bioQ1 } from './bioQ1';
import { bioQ2, extinctionNote } from './bioQ2';
import { calcQ1 } from './calcQ1';
import { calcQ2 } from './calcQ2';
import { calcQ3 } from './calcQ3';
import { calcQ4 } from './calcQ4';
import { statsQ1 } from './statsQ1';
import { statsQ2 } from './statsQ2';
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
export const ALL_NOTE_SPECS = [...bioA, ...bioB, extinctionNote, ...calcA, ...calcB, ...calcC, ...statsA, ...statsB];

const bio = buildNotes([...bioA, ...bioB, extinctionNote], BIO_REFS);
/** Extra questions that bring every topic to at least four, with a transfer item. */
export const EXTRA_QUESTION_SPECS = { ...bioQ1, ...bioQ2, ...calcQ1, ...calcQ2, ...calcQ3, ...statsQ1, ...statsQ2 };
const extra = [...buildExtraQuestions(EXTRA_QUESTION_SPECS), ...buildExtraQuestions(calcQ4, 't')];
const calc = buildNotes([...calcA, ...calcB, ...calcC], CALC_REFS);
const stats = buildNotes([...statsA, ...statsB], STATS_REFS);

export const noteLessons = [...bio.lessons, ...calc.lessons, ...stats.lessons];
export const noteQuestions = [...bio.questions, ...calc.questions, ...stats.questions, ...extra];
