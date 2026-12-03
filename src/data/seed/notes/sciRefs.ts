import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Section-level sources for every Scientific Computing topic.
 * - NumPy user guide (NumPy 2.5 manual), SciPy User Guide (1.18), Matplotlib
 *   “Using Matplotlib” (3.11) and the pandas User Guide (3.1): section titles
 *   copied from each table of contents, fetched 2026-12-02.
 * - Software Carpentry / Data Carpentry lessons (CC BY 4.0) for the
 *   reproducibility unit.
 * - Original papers, each DOI checked on Crossref on 2026-12-02.
 * All wording and code in the course are original.
 * Full report: docs/verification/scientific-computing.md.
 */

const DOCS = {
  numpy: ['NumPy user guide', 'NumPy Developers', 'https://numpy.org/doc/stable/user/index.html'],
  scipy: ['SciPy User Guide', 'SciPy Developers', 'https://docs.scipy.org/doc/scipy/tutorial/index.html'],
  mpl: ['Using Matplotlib', 'Matplotlib Development Team', 'https://matplotlib.org/stable/users/index.html'],
  pandas: ['pandas User Guide', 'pandas Development Team', 'https://pandas.pydata.org/docs/user_guide/index.html'],
} as const;
type Doc = keyof typeof DOCS;

const P = (id: string, title: string, author: string, doi: string): Reference => ({ id: `ref-sci-${id}`, title, author, url: `https://doi.org/${doi}` });

const JUPYTER = P('kluyver-2016', 'Jupyter Notebooks – a publishing format for reproducible computational workflows', 'T. Kluyver et al., in Positioning and Power in Academic Publishing (IOS Press, 2016)', '10.3233/978-1-61499-649-1-87');
const RULE = P('rule-2019', 'Ten simple rules for writing and sharing computational analyses in Jupyter Notebooks', 'A. Rule et al., PLoS Comput. Biol. 15, e1007007 (2019)', '10.1371/journal.pcbi.1007007');
const NUMPY = P('harris-2020', 'Array programming with NumPy', 'C. R. Harris et al., Nature 585, 357–362 (2020)', '10.1038/s41586-020-2649-2');
const NDARRAY = P('van-der-walt-2011', 'The NumPy array: a structure for efficient numerical computation', 'S. van der Walt, S. C. Colbert and G. Varoquaux, Comput. Sci. Eng. 13, 22–30 (2011)', '10.1109/MCSE.2011.37');
const KNUTH74 = P('knuth-1974', 'Structured programming with go to statements', 'D. E. Knuth, ACM Comput. Surv. 6, 261–301 (1974)', '10.1145/356635.356640');
const MPL = P('hunter-2007', 'Matplotlib: a 2D graphics environment', 'J. D. Hunter, Comput. Sci. Eng. 9, 90–95 (2007)', '10.1109/MCSE.2007.55');
const WEISSGERBER = P('weissgerber-2015', 'Beyond bar and line graphs: time for a new data presentation paradigm', 'T. L. Weissgerber et al., PLoS Biol. 13, e1002128 (2015)', '10.1371/journal.pbio.1002128');
const ANSCOMBE = P('anscombe-1973', 'Graphs in statistical analysis', 'F. J. Anscombe, Am. Stat. 27, 17–21 (1973)', '10.1080/00031305.1973.10478966');
const ROUGIER = P('rougier-2014', 'Ten simple rules for better figures', 'N. P. Rougier, M. Droettboom and P. E. Bourne, PLoS Comput. Biol. 10, e1003833 (2014)', '10.1371/journal.pcbi.1003833');
const CRAMERI = P('crameri-2020', 'The misuse of colour in science communication', 'F. Crameri, G. E. Shephard and P. J. Heron, Nat. Commun. 11, 5444 (2020)', '10.1038/s41467-020-19160-7');
const CLEVELAND = P('cleveland-mcgill-1984', 'Graphical perception: theory, experimentation, and application to the development of graphical methods', 'W. S. Cleveland and R. McGill, J. Am. Stat. Assoc. 79, 531–554 (1984)', '10.1080/01621459.1984.10478080');
const SCIPY = P('virtanen-2020', 'SciPy 1.0: fundamental algorithms for scientific computing in Python', 'P. Virtanen et al., Nat. Methods 17, 261–272 (2020)', '10.1038/s41592-019-0686-2');
const FRITSCH = P('fritsch-carlson-1980', 'Monotone piecewise cubic interpolation', 'F. N. Fritsch and R. E. Carlson, SIAM J. Numer. Anal. 17, 238–246 (1980)', '10.1137/0717021');
const RUNGE = P('runge-1895', 'Ueber die numerische Auflösung von Differentialgleichungen', 'C. Runge, Math. Ann. 46, 167–178 (1895)', '10.1007/BF01446807');
const CURTISS = P('curtiss-hirschfelder-1952', 'Integration of stiff equations', 'C. F. Curtiss and J. O. Hirschfelder, PNAS 38, 235–243 (1952)', '10.1073/pnas.38.3.235');
const DAHLQUIST = P('dahlquist-1963', 'A special stability problem for linear multistep methods', 'G. G. Dahlquist, BIT 3, 27–43 (1963)', '10.1007/BF01963532');
const LOTKA = P('lotka-1920', 'Analytical note on certain rhythmic relations in organic systems', 'A. J. Lotka, PNAS 6, 410–415 (1920)', '10.1073/pnas.6.7.410');
const VDPOL = P('van-der-pol-1926', 'On “relaxation-oscillations”', 'B. van der Pol, Phil. Mag. 2, 978–992 (1926)', '10.1080/14786442608564127');
const MT = P('matsumoto-1998', 'Mersenne twister: a 623-dimensionally equidistributed uniform pseudo-random number generator', 'M. Matsumoto and T. Nishimura, ACM Trans. Model. Comput. Simul. 8, 3–30 (1998)', '10.1145/272991.272995');
const TESTU01 = P('lecuyer-simard-2007', 'TestU01: a C library for empirical testing of random number generators', 'P. L’Ecuyer and R. Simard, ACM Trans. Math. Softw. 33, 22 (2007)', '10.1145/1268776.1268777');
const MC49 = P('metropolis-ulam-1949', 'The Monte Carlo method', 'N. Metropolis and S. Ulam, J. Am. Stat. Assoc. 44, 335–341 (1949)', '10.1080/01621459.1949.10483310');
const MCMC53 = P('metropolis-1953', 'Equation of state calculations by fast computing machines', 'N. Metropolis et al., J. Chem. Phys. 21, 1087–1092 (1953)', '10.1063/1.1699114');
const GILLESPIE77 = P('gillespie-1977', 'Exact stochastic simulation of coupled chemical reactions', 'D. T. Gillespie, J. Phys. Chem. 81, 2340–2361 (1977)', '10.1021/j100540a008');
const GILLESPIE01 = P('gillespie-2001', 'Approximate accelerated stochastic simulation of chemically reacting systems', 'D. T. Gillespie, J. Chem. Phys. 115, 1716–1733 (2001)', '10.1063/1.1378322');
const MCKINNEY = P('mckinney-2010', 'Data structures for statistical computing in Python', 'W. McKinney, Proc. 9th Python in Science Conf., 56–61 (2010)', '10.25080/Majora-92bf1922-00a');
const SAC = P('wickham-2011', 'The split-apply-combine strategy for data analysis', 'H. Wickham, J. Stat. Softw. 40(1) (2011)', '10.18637/jss.v040.i01');
const TIDY = P('wickham-2014', 'Tidy data', 'H. Wickham, J. Stat. Softw. 59(10) (2014)', '10.18637/jss.v059.i10');
const BROMAN = P('broman-woo-2018', 'Data organization in spreadsheets', 'K. W. Broman and K. H. Woo, Am. Stat. 72, 2–10 (2018)', '10.1080/00031305.2017.1375989');
const NETCDF = P('rew-davis-1990', 'NetCDF: an interface for scientific data access', 'R. Rew and G. Davis, IEEE Comput. Graph. Appl. 10(4), 76–82 (1990)', '10.1109/38.56302');
const FAIR = P('wilkinson-2016', 'The FAIR Guiding Principles for scientific data management and stewardship', 'M. D. Wilkinson et al., Sci. Data 3, 160018 (2016)', '10.1038/sdata.2016.18');
const LEVENBERG = P('levenberg-1944', 'A method for the solution of certain non-linear problems in least squares', 'K. Levenberg, Q. Appl. Math. 2, 164–168 (1944)', '10.1090/qam/10666');
const MARQUARDT = P('marquardt-1963', 'An algorithm for least-squares estimation of nonlinear parameters', 'D. W. Marquardt, J. SIAM 11, 431–441 (1963)', '10.1137/0111030');
const EFRON = P('efron-1979', 'Bootstrap methods: another look at the jackknife', 'B. Efron, Ann. Stat. 7, 1–26 (1979)', '10.1214/aos/1176344552');
const AKAIKE = P('akaike-1974', 'A new look at the statistical model identification', 'H. Akaike, IEEE Trans. Autom. Control 19, 716–723 (1974)', '10.1109/TAC.1974.1100705');
const SCHWARZ = P('schwarz-1978', 'Estimating the dimension of a model', 'G. Schwarz, Ann. Stat. 6, 461–464 (1978)', '10.1214/aos/1176344136');
const NOBLE = P('noble-2009', 'A quick guide to organizing computational biology projects', 'W. S. Noble, PLoS Comput. Biol. 5, e1000424 (2009)', '10.1371/journal.pcbi.1000424');
const GOOD = P('wilson-2017', 'Good enough practices in scientific computing', 'G. Wilson et al., PLoS Comput. Biol. 13, e1005510 (2017)', '10.1371/journal.pcbi.1005510');
const BEST = P('wilson-2014', 'Best practices for scientific computing', 'G. Wilson et al., PLoS Biol. 12, e1001745 (2014)', '10.1371/journal.pbio.1001745');
const SANDVE = P('sandve-2013', 'Ten simple rules for reproducible computational research', 'G. K. Sandve, A. Nekrutenko, J. Taylor and E. Hovig, PLoS Comput. Biol. 9, e1003285 (2013)', '10.1371/journal.pcbi.1003285');
const PEREZRIVEROL = P('perez-riverol-2016', 'Ten simple rules for taking advantage of Git and GitHub', 'Y. Perez-Riverol et al., PLoS Comput. Biol. 12, e1004947 (2016)', '10.1371/journal.pcbi.1004947');
const BIOCONDA = P('bioconda-2018', 'Bioconda: sustainable and comprehensive software distribution for the life sciences', 'The Bioconda Team (B. Grüning et al.), Nat. Methods 15, 475–476 (2018)', '10.1038/s41592-018-0046-7');
const IVIE = P('ivie-thain-2019', 'Reproducibility in scientific computing', 'P. Ivie and D. Thain, ACM Comput. Surv. 51(3), 63 (2019)', '10.1145/3186266');
const TASCHUK = P('taschuk-wilson-2017', 'Ten simple rules for making research software more robust', 'M. Taschuk and G. Wilson, PLoS Comput. Biol. 13, e1005412 (2017)', '10.1371/journal.pcbi.1005412');

/** Per topic: documentation sections by guide, then papers. */
const MAP: Record<string, [Partial<Record<Doc, string[]>>, Reference[]]> = {
  'sci-u1-1-1': [{}, [JUPYTER, RULE]],
  'sci-u1-1-2': [{ numpy: ['NumPy quickstart', 'Array creation', 'Indexing on ndarrays', 'Data types', 'Copies and views', 'Universal functions (ufunc) basics'] }, [NUMPY, NDARRAY]],
  'sci-u1-1-3': [{ numpy: ['Broadcasting'] }, [NUMPY]],
  'sci-u1-1-4': [{ numpy: ['Writing Performant NumPy Code with Multi-Core CPUs'], pandas: ['Enhancing performance'] }, [KNUTH74, NDARRAY]],
  'sci-u2-2-1': [{ mpl: ['Quick start guide: Parts of a Figure; Coding styles', 'Introduction to figures', 'Output backends', 'Arranging multiple Axes in a Figure', 'Subplot mosaic', 'Constrained layout guide'] }, [MPL]],
  'sci-u2-2-2': [{ mpl: ['Quick start guide: Types of inputs to plotting functions; Labelling plots', 'Axis scales', 'Legends'] }, [WEISSGERBER, ANSCOMBE]],
  'sci-u2-2-3': [{ mpl: ['Customizing Matplotlib with style sheets and rcParams', 'Choosing Colormaps in Matplotlib', 'Specifying colors', 'Fonts in Matplotlib'] }, [ROUGIER, CRAMERI, CLEVELAND]],
  'sci-u3-3-1': [{ scipy: ['Optimization (scipy.optimize)'] }, [SCIPY]],
  'sci-u3-3-2': [{ scipy: ['Integration (scipy.integrate)'] }, [SCIPY]],
  'sci-u3-3-3': [{ scipy: ['Interpolation (scipy.interpolate)'] }, [SCIPY, FRITSCH]],
  'sci-u3-3-4': [{ scipy: ['Linear Algebra (scipy.linalg)', 'Sparse Arrays (scipy.sparse)'] }, [SCIPY, NUMPY]],
  'sci-u4-4-1': [{}, [RUNGE]],
  'sci-u4-4-2': [{ scipy: ['Integration (scipy.integrate)'] }, [SCIPY]],
  'sci-u4-4-3': [{ scipy: ['Integration (scipy.integrate)'] }, [CURTISS, DAHLQUIST]],
  'sci-u4-4-4': [{ mpl: ['Introduction to Axes (or Subplots)'], scipy: ['Integration (scipy.integrate)'] }, [LOTKA, VDPOL]],
  'sci-u5-5-1': [{ numpy: ['NumPy fundamentals'] }, [MT, TESTU01]],
  'sci-u5-5-2': [{ scipy: ['Statistics (scipy.stats)'] }, [MC49, MCMC53]],
  'sci-u5-5-3': [{}, [GILLESPIE77, GILLESPIE01]],
  'sci-u6-6-1': [{ pandas: ['10 minutes to pandas', 'Intro to data structures', 'Indexing and selecting data', 'Group by: split-apply-combine'] }, [MCKINNEY, SAC]],
  'sci-u6-6-2': [{ pandas: ['Working with missing data', 'Reshaping and pivot tables', 'Merge, join, concatenate and compare', 'Working with text data'] }, [TIDY, BROMAN]],
  'sci-u6-6-3': [{ pandas: ['IO tools (text, CSV, HDF5, …)'], numpy: ['I/O with NumPy'] }, [NETCDF, FAIR]],
  'sci-u7-7-1': [{ scipy: ['Optimization (scipy.optimize)'] }, [LEVENBERG, MARQUARDT]],
  'sci-u7-7-2': [{ scipy: ['Optimization (scipy.optimize)', 'Statistics (scipy.stats)'] }, [EFRON]],
  'sci-u7-7-3': [{}, [AKAIKE, SCHWARZ]],
  'sci-u8-8-1': [{}, [NOBLE, GOOD]],
  'sci-u8-8-2': [{}, [PEREZRIVEROL, BEST]],
  'sci-u8-8-3': [{}, [BIOCONDA, IVIE, SANDVE]],
  'sci-u8-8-4': [{}, [TASCHUK, BEST]],
};

const SWC: Reference = {
  id: 'ref-sci-swc',
  title: 'Software Carpentry: Version Control with Git; Programming with Python (Defensive Programming)',
  author: 'The Carpentries (CC BY 4.0)',
  url: 'https://software-carpentry.org/lessons/',
};

export function sciTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const [docs, papers] = row;
  const refs: Reference[] = [];
  for (const k of Object.keys(docs) as Doc[]) {
    const [name, author, url] = DOCS[k];
    refs.push({ id: `ref-sci-${k}-${id}`, title: `${name}: ${docs[k]!.join('; ')}`, author, url });
  }
  if (id.startsWith('sci-u8-')) refs.push(SWC);
  return [...refs, ...papers];
}

/** Attaches the section-level sources to each spec. */
export const withSciRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? sciTopicRefs(s.id) }));
