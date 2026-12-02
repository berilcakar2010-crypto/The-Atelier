import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Section-level sources for every Programming Fundamentals topic.
 * - The Python Tutorial (Python 3.12 documentation, Python Software
 *   Foundation License 2; examples 0BSD): section numbers and titles from its
 *   table of contents, fetched 2026-12-02.
 * - A. B. Downey, Think Python, 3rd ed. (CC BY-NC-SA 4.0): chapter titles
 *   only, from the online edition’s contents, fetched 2026-12-02.
 * - PEP 8 section headings, fetched 2026-12-02.
 * - Original papers, each DOI checked on Crossref on 2026-12-02.
 * All wording and code in the course are original.
 * Full report: docs/verification/programming-fundamentals.md.
 */

const TUT_URL = 'https://docs.python.org/3.12/tutorial/index.html';
const THINK_URL = 'https://allendowney.github.io/ThinkPython';
const PEP8_URL = 'https://peps.python.org/pep-0008/';

const P = (id: string, title: string, author: string, doi: string): Reference => ({ id: `ref-prog-${id}`, title, author, url: `https://doi.org/${doi}` });

const TURING = P('turing-1936', 'On computable numbers, with an application to the Entscheidungsproblem', 'A. M. Turing, Proc. London Math. Soc. s2-42, 230–265 (1937; read 1936)', '10.1112/plms/s2-42.1.230');
const KNUTH = P('knuth-1984', 'Literate programming', 'D. E. Knuth, The Computer Journal 27, 97–111 (1984)', '10.1093/comjnl/27.2.97');
const IPYTHON = P('perez-granger-2007', 'IPython: a system for interactive scientific computing', 'F. Pérez and B. E. Granger, Comput. Sci. Eng. 9, 21–29 (2007)', '10.1109/MCSE.2007.53');
const JUPYTER = P('kluyver-2016', 'Jupyter Notebooks – a publishing format for reproducible computational workflows', 'T. Kluyver et al., in Positioning and Power in Academic Publishing (IOS Press, 2016)', '10.3233/978-1-61499-649-1-87');
const RULE = P('rule-2019', 'Ten simple rules for writing and sharing computational analyses in Jupyter Notebooks', 'A. Rule et al., PLoS Comput. Biol. 15, e1007007 (2019)', '10.1371/journal.pcbi.1007007');
const GOLDBERG = P('goldberg-1991', 'What every computer scientist should know about floating-point arithmetic', 'D. Goldberg, ACM Comput. Surv. 23, 5–48 (1991)', '10.1145/103162.103163');
const IEEE754 = P('ieee-754-2019', 'IEEE Standard for Floating-Point Arithmetic (IEEE 754-2019)', 'IEEE (approved 2019)', '10.1109/IEEESTD.2019.8766229');
const DIJKSTRA = P('dijkstra-1968', 'Go to statement considered harmful (letter to the editor)', 'E. W. Dijkstra, Commun. ACM 11, 147–148 (1968)', '10.1145/362929.362947');
const MCCARTHY = P('mccarthy-1960', 'Recursive functions of symbolic expressions and their computation by machine, Part I', 'J. McCarthy, Commun. ACM 3, 184–195 (1960)', '10.1145/367177.367199');
const QUICKSORT = P('hoare-1961', 'Algorithm 64: Quicksort', 'C. A. R. Hoare, Commun. ACM 4, 321 (1961)', '10.1145/366622.366644');
const WICKHAM = P('wickham-2014', 'Tidy data', 'H. Wickham, J. Stat. Softw. 59(10) (2014)', '10.18637/jss.v059.i10');
const BROMAN = P('broman-woo-2018', 'Data organization in spreadsheets', 'K. W. Broman and K. H. Woo, Am. Stat. 72, 2–10 (2018)', '10.1080/00031305.2017.1375989');
const MT = P('matsumoto-1998', 'Mersenne twister: a 623-dimensionally equidistributed uniform pseudo-random number generator', 'M. Matsumoto and T. Nishimura, ACM Trans. Model. Comput. Simul. 8, 3–30 (1998)', '10.1145/272991.272995');
const BEST = P('wilson-2014', 'Best practices for scientific computing', 'G. Wilson et al., PLoS Biol. 12, e1001745 (2014)', '10.1371/journal.pbio.1001745');
const GOOD = P('wilson-2017', 'Good enough practices in scientific computing', 'G. Wilson et al., PLoS Comput. Biol. 13, e1005510 (2017)', '10.1371/journal.pcbi.1005510');
const HOARE69 = P('hoare-1969', 'An axiomatic basis for computer programming', 'C. A. R. Hoare, Commun. ACM 12, 576–580 (1969)', '10.1145/363235.363259');
const LEE = P('lee-2018', 'Ten simple rules for documenting scientific software', 'B. D. Lee, PLoS Comput. Biol. 14, e1006561 (2018)', '10.1371/journal.pcbi.1006561');
const TASCHUK = P('taschuk-wilson-2017', 'Ten simple rules for making research software more robust', 'M. Taschuk and G. Wilson, PLoS Comput. Biol. 13, e1005412 (2017)', '10.1371/journal.pcbi.1005412');
const RAM = P('ram-2013', 'Git can facilitate greater reproducibility and increased transparency in science', 'K. Ram, Source Code Biol. Med. 8, 7 (2013)', '10.1186/1751-0473-8-7');
const PEREZRIVEROL = P('perez-riverol-2016', 'Ten simple rules for taking advantage of Git and GitHub', 'Y. Perez-Riverol et al., PLoS Comput. Biol. 12, e1004947 (2016)', '10.1371/journal.pcbi.1004947');
const NUMPY = P('harris-2020', 'Array programming with NumPy', 'C. R. Harris et al., Nature 585, 357–362 (2020)', '10.1038/s41586-020-2649-2');
const NDARRAY = P('van-der-walt-2011', 'The NumPy array: a structure for efficient numerical computation', 'S. van der Walt, S. C. Colbert and G. Varoquaux, Comput. Sci. Eng. 13, 22–30 (2011)', '10.1109/MCSE.2011.37');
const MPL = P('hunter-2007', 'Matplotlib: a 2D graphics environment', 'J. D. Hunter, Comput. Sci. Eng. 9, 90–95 (2007)', '10.1109/MCSE.2007.55');
const WEISSGERBER = P('weissgerber-2015', 'Beyond bar and line graphs: time for a new data presentation paradigm', 'T. L. Weissgerber et al., PLoS Biol. 13, e1002128 (2015)', '10.1371/journal.pbio.1002128');
const ROUGIER = P('rougier-2014', 'Ten simple rules for better figures', 'N. P. Rougier, M. Droettboom and P. E. Bourne, PLoS Comput. Biol. 10, e1003833 (2014)', '10.1371/journal.pcbi.1003833');
const MAY = P('may-1976', 'Simple mathematical models with very complicated dynamics', 'R. M. May, Nature 261, 459–467 (1976)', '10.1038/261459a0');
const SCIPY = P('virtanen-2020', 'SciPy 1.0: fundamental algorithms for scientific computing in Python', 'P. Virtanen et al., Nat. Methods 17, 261–272 (2020)', '10.1038/s41592-019-0686-2');
const SANDVE = P('sandve-2013', 'Ten simple rules for reproducible computational research', 'G. K. Sandve, A. Nekrutenko, J. Taylor and E. Hovig, PLoS Comput. Biol. 9, e1003285 (2013)', '10.1371/journal.pcbi.1003285');

/** [Python Tutorial sections, Think Python chapters, PEP 8 sections, papers]. */
const MAP: Record<string, [string[], string[], string[], Reference[]]> = {
  'prog-u1-1-1': [['1. Whetting Your Appetite'], ['1. Programming as a way of thinking'], [], [TURING]],
  'prog-u1-1-2': [['2.1 Invoking the Interpreter', '2.1.2 Interactive Mode', '2.2 The Interpreter and Its Environment'], ['1. Programming as a way of thinking'], [], [IPYTHON, JUPYTER, KNUTH, RULE]],
  'prog-u1-1-3': [['3.1 Using Python as a Calculator', '3.1.1 Numbers'], ['1. Programming as a way of thinking', '2. Variables and Statements'], [], [GOLDBERG, IEEE754]],
  'prog-u1-1-4': [['3.2 First Steps Towards Programming', '9.1 A Word About Names and Objects'], ['2. Variables and Statements'], ['Naming Conventions'], []],
  'prog-u2-2-1': [['5.7 More on Conditions', '5.8 Comparing Sequences and Other Types'], ['5. Conditionals and Recursion'], ['Programming Recommendations'], []],
  'prog-u2-2-2': [['4.1 if Statements', '4.7 match Statements'], ['5. Conditionals and Recursion'], [], [DIJKSTRA]],
  'prog-u2-2-3': [['3.2 First Steps Towards Programming', '4.4 break and continue Statements', '4.5 else Clauses on Loops'], ['7. Iteration and Search'], [], [TURING]],
  'prog-u2-2-4': [['4.2 for Statements', '4.3 The range() Function', '5.6 Looping Techniques', '9.8 Iterators'], ['7. Iteration and Search'], [], []],
  'prog-u3-3-1': [['4.8 Defining Functions', '4.9.7 Documentation Strings'], ['3. Functions', '4. Functions and Interfaces'], [], []],
  'prog-u3-3-2': [['4.9.1 Default Argument Values', '4.9.2 Keyword Arguments', '4.9.3 Special parameters', '4.9.4 Arbitrary Argument Lists', '4.9.5 Unpacking Argument Lists'], ['6. Return Values'], [], []],
  'prog-u3-3-3': [['9.2 Python Scopes and Namespaces', '9.2.1 Scopes and Namespaces Example'], ['3. Functions'], [], []],
  'prog-u3-3-4': [['4.8 Defining Functions'], ['5. Conditionals and Recursion', '6. Return Values'], [], [MCCARTHY, QUICKSORT]],
  'prog-u4-4-1': [['3.1.2 Text', '7.1 Fancier Output Formatting', '7.1.1 Formatted String Literals'], ['8. Strings and Regular Expressions'], ['String Quotes'], []],
  'prog-u4-4-2': [['3.1.3 Lists', '5.1 More on Lists', '5.1.1 Using Lists as Stacks', '5.1.2 Using Lists as Queues', '5.2 The del statement'], ['9. Lists'], [], []],
  'prog-u4-4-3': [['5.3 Tuples and Sequences'], ['11. Tuples'], [], []],
  'prog-u4-4-4': [['5.4 Sets', '5.5 Dictionaries', '5.6 Looping Techniques'], ['10. Dictionaries', '12. Text Analysis and Generation'], [], []],
  'prog-u4-4-5': [['5.1.3 List Comprehensions', '5.1.4 Nested List Comprehensions', '9.10 Generator Expressions'], ['18. Python Extras'], [], []],
  'prog-u5-5-1': [['7.2 Reading and Writing Files', '7.2.1 Methods of File Objects', '7.2.2 Saving structured data with json', '8.8 Predefined Clean-up Actions'], ['13. Files and Databases'], [], []],
  'prog-u5-5-2': [['7.2 Reading and Writing Files'], ['13. Files and Databases'], [], [WICKHAM, BROMAN]],
  'prog-u5-5-3': [['8.1 Syntax Errors', '8.2 Exceptions', '8.3 Handling Exceptions', '8.4 Raising Exceptions', '8.6 User-defined Exceptions', '8.7 Defining Clean-up Actions'], ['5. Conditionals and Recursion'], ['Programming Recommendations'], []],
  'prog-u5-5-4': [['8.2 Exceptions'], ['19. Final thoughts'], [], [BEST]],
  'prog-u6-6-1': [['9.3 A First Look at Classes', '9.3.1 Class Definition Syntax', '9.3.2 Class Objects', '9.3.3 Instance Objects'], ['14. Classes and Functions', '16. Classes and Objects'], ['Naming Conventions'], []],
  'prog-u6-6-2': [['9.3.4 Method Objects', '9.3.5 Class and Instance Variables', '9.4 Random Remarks', '9.5 Inheritance', '9.6 Private Variables'], ['15. Classes and Methods', '17. Inheritance'], [], []],
  'prog-u6-6-3': [['6. Modules', '6.1.1 Executing modules as scripts', '6.1.2 The Module Search Path', '6.4 Packages'], ['18. Python Extras'], ['Code Lay-out'], [GOOD]],
  'prog-u6-6-4': [['6.2 Standard Modules', '10.5 String Pattern Matching', '10.6 Mathematics', '10.8 Dates and Times', '10.10 Performance Measurement', '10.12 Batteries Included'], ['8. Strings and Regular Expressions'], [], [MT]],
  'prog-u7-7-1': [['10.11 Quality Control'], ['19. Final thoughts'], [], [BEST, TASCHUK]],
  'prog-u7-7-2': [['10.11 Quality Control'], ['18. Python Extras'], ['Programming Recommendations'], [HOARE69]],
  'prog-u7-7-3': [['4.9.7 Documentation Strings', '4.9.8 Function Annotations', '4.10 Intermezzo: Coding Style'], ['4. Functions and Interfaces'], ['Introduction', 'A Foolish Consistency is the Hobgoblin of Little Minds', 'Code Lay-out', 'Whitespace in Expressions and Statements', 'Comments', 'Naming Conventions'], [LEE, TASCHUK]],
  'prog-u7-7-4': [[], [], [], [RAM, PEREZRIVEROL, BEST]],
  'prog-u8-8-1': [['10.6 Mathematics'], [], [], [NUMPY, NDARRAY]],
  'prog-u8-8-2': [[], [], [], [MPL, WEISSGERBER, ROUGIER]],
  'prog-u8-8-3': [['10.6 Mathematics'], [], [], [MAY, SCIPY, NUMPY]],
  'prog-u8-8-4': [[], [], [], [SANDVE, GOOD, RULE]],
};

const SWC_GIT: Reference = {
  id: 'ref-prog-swc-git',
  title: 'Software Carpentry: Version Control with Git',
  author: 'The Carpentries (CC BY 4.0)',
  url: 'https://swcarpentry.github.io/git-novice/',
};
const SWC_PY: Reference = {
  id: 'ref-prog-swc-python',
  title: 'Software Carpentry: Programming with Python',
  author: 'The Carpentries (CC BY 4.0)',
  url: 'https://swcarpentry.github.io/python-novice-inflammation/',
};

export function progTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const [tut, think, pep8, papers] = row;
  const refs: Reference[] = [];
  if (tut.length)
    refs.push({ id: `ref-prog-tut-${id}`, title: `The Python Tutorial: ${tut.join('; ')}`, author: 'Python Software Foundation (Python 3.12 documentation)', url: TUT_URL });
  if (think.length)
    refs.push({ id: `ref-prog-think-${id}`, title: `Think Python (3rd ed.): ${think.join('; ')}`, author: 'A. B. Downey (CC BY-NC-SA 4.0; cited by chapter title)', url: THINK_URL });
  if (pep8.length)
    refs.push({ id: `ref-prog-pep8-${id}`, title: `PEP 8: ${pep8.join('; ')}`, author: 'G. van Rossum, B. Warsaw and A. Coghlan', url: PEP8_URL });
  if (id === 'prog-u7-7-4') refs.push(SWC_GIT);
  if (id.startsWith('prog-u8-')) refs.push(SWC_PY);
  return [...refs, ...papers];
}

/** Attaches the section-level sources to each spec. */
export const withProgRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? progTopicRefs(s.id) }));
