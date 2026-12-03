import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Section-level sources for every Research Methodology topic.
 * - Original papers, each DOI checked on Crossref on 2026-12-03. Volumes,
 *   pages and years are Crossref's (where Crossref gives only a start page,
 *   only the start page is shown).
 * - Reporting-guideline pages: the EQUATOR Network library.
 * Books and reports without a DOI (Popper, Kuhn, the Belmont Report, APA 7,
 * Gibbs) are named in docs/verification/research-methodology.md under
 * “Not verified”. All wording and code in the course are original.
 */

const P = (id: string, title: string, author: string, doi: string): Reference => ({ id: `ref-rm-${id}`, title, author, url: `https://doi.org/${doi}` });
const EQUATOR: Reference = { id: 'ref-rm-equator', title: 'EQUATOR Network: reporting guidelines library', author: 'EQUATOR Network', url: 'https://www.equator-network.org/reporting-guidelines/' };
const STATSMODELS: Reference = { id: 'ref-rm-statsmodels', title: 'statsmodels documentation (release 0.15)', author: 'statsmodels developers', url: 'https://www.statsmodels.org/stable/index.html' };

const IOANNIDIS = P('ioannidis-2005', 'Why most published research findings are false', 'J. P. A. Ioannidis, PLoS Med. 2, e124 (2005)', '10.1371/journal.pmed.0020124');
const OSC = P('osc-2015', 'Estimating the reproducibility of psychological science', 'Open Science Collaboration, Science 349, aac4716 (2015)', '10.1126/science.aac4716');
const SIMMONS = P('simmons-2011', 'False-positive psychology: undisclosed flexibility in data collection and analysis allows presenting anything as significant', 'J. P. Simmons, L. D. Nelson and U. Simonsohn, Psychol. Sci. 22, 1359–1366 (2011)', '10.1177/0956797611417632');
const BUTTON = P('button-2013', 'Power failure: why small sample size undermines the reliability of neuroscience', 'K. S. Button et al., Nat. Rev. Neurosci. 14, 365–376 (2013)', '10.1038/nrn3475');
const MUNAFO = P('munafo-2017', 'A manifesto for reproducible science', 'M. R. Munafò et al., Nat. Hum. Behav. 1, 0021 (2017)', '10.1038/s41562-016-0021');
const COHEN92 = P('cohen-1992', 'A power primer', 'J. Cohen, Psychol. Bull. 112, 155–159 (1992)', '10.1037/0033-2909.112.1.155');
const CRONBACH = P('cronbach-1951', 'Coefficient alpha and the internal structure of tests', 'L. J. Cronbach, Psychometrika 16, 297–334 (1951)', '10.1007/BF02310555');
const COHEN60 = P('cohen-1960', 'A coefficient of agreement for nominal scales', 'J. Cohen, Educ. Psychol. Meas. 20, 37–46 (1960)', '10.1177/001316446002000104');
const LANDIS = P('landis-koch-1977', 'The measurement of observer agreement for categorical data', 'J. R. Landis and G. G. Koch, Biometrics 33, 159 (1977)', '10.2307/2529310');
const BH = P('benjamini-hochberg-1995', 'Controlling the false discovery rate: a practical and powerful approach to multiple testing', 'Y. Benjamini and Y. Hochberg, J. R. Stat. Soc. B 57, 289–300 (1995)', '10.1111/j.2517-6161.1995.tb02031.x');
const BRAUN = P('braun-clarke-2006', 'Using thematic analysis in psychology', 'V. Braun and V. Clarke, Qual. Res. Psychol. 3, 77–101 (2006)', '10.1191/1478088706qp063oa');
const CAMPBELL = P('campbell-1957', 'Factors relevant to the validity of experiments in social settings', 'D. T. Campbell, Psychol. Bull. 54, 297–312 (1957)', '10.1037/h0040950');
const PLATT = P('platt-1964', 'Strong inference', 'J. R. Platt, Science 146, 347–353 (1964)', '10.1126/science.146.3642.347');
const CHAMBERLIN = P('chamberlin-1965', 'The method of multiple working hypotheses (1890 essay, reprinted)', 'T. C. Chamberlin, Science 148, 754–759 (1965)', '10.1126/science.148.3671.754');
const WASSERSTEIN = P('wasserstein-lazar-2016', 'The ASA statement on p-values: context, process, and purpose', 'R. L. Wasserstein and N. A. Lazar, Am. Stat. 70, 129–133 (2016)', '10.1080/00031305.2016.1154108');
const GREENLAND = P('greenland-2016', 'Statistical tests, P values, confidence intervals, and power: a guide to misinterpretations', 'S. Greenland et al., Eur. J. Epidemiol. 31, 337–350 (2016)', '10.1007/s10654-016-0149-3');
const CUMMING = P('cumming-2014', 'The new statistics: why and how', 'G. Cumming, Psychol. Sci. 25, 7–29 (2014)', '10.1177/0956797613504966');
const HILL = P('hill-1965', 'The environment and disease: association or causation?', 'A. B. Hill, Proc. R. Soc. Med. 58, 295–300 (1965)', '10.1177/003591576505800503');
const HIGGINS = P('higgins-thompson-2002', 'Quantifying heterogeneity in a meta-analysis', 'J. P. T. Higgins and S. G. Thompson, Stat. Med. 21, 1539–1558 (2002)', '10.1002/sim.1186');
const DERSIMONIAN = P('dersimonian-laird-1986', 'Meta-analysis in clinical trials', 'R. DerSimonian and N. Laird, Control. Clin. Trials 7, 177–188 (1986)', '10.1016/0197-2456(86)90046-2');
const EGGER = P('egger-1997', 'Bias in meta-analysis detected by a simple, graphical test', 'M. Egger et al., BMJ 315, 629–634 (1997)', '10.1136/bmj.315.7109.629');
const PRISMA = P('page-2021', 'The PRISMA 2020 statement: an updated guideline for reporting systematic reviews', 'M. J. Page et al., BMJ n71 (2021)', '10.1136/bmj.n71');
const NOSEK18 = P('nosek-2018', 'The preregistration revolution', 'B. A. Nosek et al., PNAS 115, 2600–2606 (2018)', '10.1073/pnas.1708274114');
const NOSEK15 = P('nosek-2015', 'Promoting an open research culture', 'B. A. Nosek et al., Science 348, 1422–1425 (2015)', '10.1126/science.aab2374');
const BOURNE = P('bourne-2007', 'Ten simple rules for making good oral presentations', 'P. E. Bourne, PLoS Comput. Biol. 3, e77 (2007)', '10.1371/journal.pcbi.0030077');
const MESSICK = P('messick-1995', 'Validity of psychological assessment', 'S. Messick, Am. Psychol. 50, 741–749 (1995)', '10.1037/0003-066X.50.9.741');
const FANELLI = P('fanelli-2009', 'How many scientists fabricate and falsify research? A systematic review and meta-analysis of survey data', 'D. Fanelli, PLoS ONE 4, e5738 (2009)', '10.1371/journal.pone.0005738');
const ALLEN = P('allen-2014', 'Publishing: credit where credit is due', 'L. Allen et al., Nature 508, 312–313 (2014)', '10.1038/508312a');
const BAKER = P('baker-2016', '1,500 scientists lift the lid on reproducibility', 'M. Baker, Nature 533, 452–454 (2016)', '10.1038/533452a');
const CONSORT = P('schulz-2010', 'CONSORT 2010 statement: updated guidelines for reporting parallel group randomised trials', 'K. F. Schulz, D. G. Altman and D. Moher, BMJ 340, c332 (2010)', '10.1136/bmj.c332');
const STROBE = P('von-elm-2007', 'The Strengthening the Reporting of Observational Studies in Epidemiology (STROBE) statement', 'E. von Elm et al., Lancet 370, 1453–1457 (2007)', '10.1016/S0140-6736(07)61602-X');
const ARRIVE = P('percie-du-sert-2020', 'The ARRIVE guidelines 2.0: updated guidelines for reporting animal research', 'N. Percie du Sert et al., PLoS Biol. 18, e3000410 (2020)', '10.1371/journal.pbio.3000410');
const HELSINKI = P('wma-2013', 'World Medical Association Declaration of Helsinki: ethical principles for medical research involving human subjects', 'World Medical Association, JAMA 310, 2191 (2013)', '10.1001/jama.2013.281053');
const ROSENTHAL = P('rosenthal-1979', 'The file drawer problem and tolerance for null results', 'R. Rosenthal, Psychol. Bull. 86, 638–641 (1979)', '10.1037/0033-2909.86.3.638');
const GELMAN = P('gelman-loken-2014', 'The statistical crisis in science', 'A. Gelman and E. Loken, Am. Sci. 102, 460 (2014)', '10.1511/2014.111.460');
const SACKETT = P('sackett-1979', 'Bias in analytic research', 'D. L. Sackett, J. Chronic Dis. 32, 51–63 (1979)', '10.1016/0021-9681(79)90012-2');
const TVERSKY = P('tversky-kahneman-1971', 'Belief in the law of small numbers', 'A. Tversky and D. Kahneman, Psychol. Bull. 76, 105–110 (1971)', '10.1037/h0031322');
const BOX = P('box-1976', 'Science and statistics', 'G. E. P. Box, J. Am. Stat. Assoc. 71, 791–799 (1976)', '10.1080/01621459.1976.10480949');
const LAKENS = P('lakens-2013', 'Calculating and reporting effect sizes to facilitate cumulative science: a practical primer for t-tests and ANOVAs', 'D. Lakens, Front. Psychol. 4 (2013)', '10.3389/fpsyg.2013.00863');
const FAUL = P('faul-2007', 'G*Power 3: a flexible statistical power analysis program for the social, behavioral, and biomedical sciences', 'F. Faul et al., Behav. Res. Methods 39, 175–191 (2007)', '10.3758/BF03193146');
const ALTMAN95 = P('altman-bland-1995', 'Absence of evidence is not evidence of absence', 'D. G. Altman and J. M. Bland, BMJ 311, 485 (1995)', '10.1136/bmj.311.7003.485');
const BLAND86 = P('bland-altman-1986', 'Statistical methods for assessing agreement between two methods of clinical measurement', 'J. M. Bland and D. G. Altman, Lancet 327, 307–310 (1986)', '10.1016/S0140-6736(86)90837-8');
const BIK = P('bik-2016', 'The prevalence of inappropriate image duplication in biomedical research publications', 'E. M. Bik, A. Casadevall and F. C. Fang, mBio 7, e00809-16 (2016)', '10.1128/mBio.00809-16');
const SMALDINO = P('smaldino-mcelreath-2016', 'The natural selection of bad science', 'P. E. Smaldino and R. McElreath, R. Soc. Open Sci. 3, 160384 (2016)', '10.1098/rsos.160384');
const HEAD = P('head-2015', 'The extent and consequences of p-hacking in science', 'M. L. Head et al., PLoS Biol. 13, e1002106 (2015)', '10.1371/journal.pbio.1002106');
const KERR = P('kerr-1998', 'HARKing: hypothesizing after the results are known', 'N. L. Kerr, Pers. Soc. Psychol. Rev. 2, 196–217 (1998)', '10.1207/s15327957pspr0203_4');
const MENSH = P('mensh-kording-2017', 'Ten simple rules for structuring papers', 'B. Mensh and K. Kording, PLoS Comput. Biol. 13, e1005619 (2017)', '10.1371/journal.pcbi.1005619');
const MICHENER = P('michener-2015', 'Ten simple rules for creating a good data management plan', 'W. K. Michener, PLoS Comput. Biol. 11, e1004525 (2015)', '10.1371/journal.pcbi.1004525');
const SCHNELL = P('schnell-2015', "Ten simple rules for a computational biologist's laboratory notebook", 'S. Schnell, PLoS Comput. Biol. 11, e1004385 (2015)', '10.1371/journal.pcbi.1004385');
const ERREN = P('erren-bourne-2007', 'Ten simple rules for a good poster presentation', 'T. C. Erren and P. E. Bourne, PLoS Comput. Biol. 3, e102 (2007)', '10.1371/journal.pcbi.0030102');
const KESHAV = P('keshav-2007', 'How to read a paper', 'S. Keshav, ACM SIGCOMM Comput. Commun. Rev. 37, 83–84 (2007)', '10.1145/1273445.1273458');
const GREENHALGH = P('greenhalgh-1997', 'How to read a paper: getting your bearings (deciding what the paper is about)', 'T. Greenhalgh, BMJ 315, 243–246 (1997)', '10.1136/bmj.315.7102.243');
const TRACY = P('tracy-2010', 'Qualitative quality: eight “big-tent” criteria for excellent qualitative research', 'S. J. Tracy, Qual. Inq. 16, 837–851 (2010)', '10.1177/1077800410383121');
const GUEST = P('guest-2006', 'How many interviews are enough? An experiment with data saturation and variability', 'G. Guest, A. Bunce and L. Johnson, Field Methods 18, 59–82 (2006)', '10.1177/1525822X05279903');
const NEYMAN = P('neyman-1934', 'On the two different aspects of the representative method: the method of stratified sampling and the method of purposive selection', 'J. Neyman, J. R. Stat. Soc. 97, 558 (1934)', '10.2307/2342192');
const SCHULZ95 = P('schulz-1995', 'Empirical evidence of bias: dimensions of methodological quality associated with estimates of treatment effects in controlled trials', 'K. F. Schulz et al., JAMA 273, 408 (1995)', '10.1001/jama.1995.03520290060030');
const SCHWARZ = P('schwarz-1999', 'Self-reports: how the questions shape the answers', 'N. Schwarz, Am. Psychol. 54, 93–105 (1999)', '10.1037/0003-066X.54.2.93');
const KROSNICK = P('krosnick-1999', 'Survey research', 'J. A. Krosnick, Annu. Rev. Psychol. 50, 537–567 (1999)', '10.1146/annurev.psych.50.1.537');
const GOODMAN = P('goodman-1961', 'Snowball sampling', 'L. A. Goodman, Ann. Math. Stat. 32, 148–170 (1961)', '10.1214/aoms/1177705148');
const HSIEH = P('hsieh-shannon-2005', 'Three approaches to qualitative content analysis', 'H.-F. Hsieh and S. E. Shannon, Qual. Health Res. 15, 1277–1288 (2005)', '10.1177/1049732305276687');
const CHALMERS = P('chalmers-glasziou-2009', 'Avoidable waste in the production and reporting of research evidence', 'I. Chalmers and P. Glasziou, Lancet 374, 86–89 (2009)', '10.1016/S0140-6736(09)60329-9');
const STENECK = P('steneck-2006', 'Fostering integrity in research: definitions, current knowledge, and future directions', 'N. H. Steneck, Sci. Eng. Ethics 12, 53–74 (2006)', '10.1007/PL00022268');
const PIWOWAR = P('piwowar-2018', 'The state of OA: a large-scale analysis of the prevalence and impact of Open Access articles', 'H. Piwowar et al., PeerJ 6, e4375 (2018)', '10.7717/peerj.4375');
const MCKIERNAN = P('mckiernan-2016', 'How open science helps researchers succeed', 'E. C. McKiernan et al., eLife 5, e16800 (2016)', '10.7554/eLife.16800');
const GUSENBAUER = P('gusenbauer-haddaway-2020', 'Which academic search systems are suitable for systematic reviews or meta-analyses?', 'M. Gusenbauer and N. R. Haddaway, Res. Synth. Methods 11, 181–217 (2020)', '10.1002/jrsm.1378');
const GRADE = P('guyatt-2008', 'GRADE: an emerging consensus on rating quality of evidence and strength of recommendations', 'G. H. Guyatt et al., BMJ 336, 924–926 (2008)', '10.1136/bmj.39489.470347.AD');
const GRANT = P('grant-booth-2009', 'A typology of reviews: an analysis of 14 review types and associated methodologies', 'M. J. Grant and A. Booth, Health Info. Libr. J. 26, 91–108 (2009)', '10.1111/j.1471-1842.2009.00848.x');
const BORNMANN = P('bornmann-mutz-2015', 'Growth rates of modern science: a bibliometric analysis based on the number of publications and cited references', 'L. Bornmann and R. Mutz, J. Assoc. Inf. Sci. Technol. 66, 2215–2222 (2015)', '10.1002/asi.23329');
const WILD = P('wild-pfannkuch-1999', 'Statistical thinking in empirical enquiry', 'C. J. Wild and M. Pfannkuch, Int. Stat. Rev. 67, 223–248 (1999)', '10.1111/j.1751-5823.1999.tb00442.x');
const STEVENS = P('stevens-1946', 'On the theory of scales of measurement', 'S. S. Stevens, Science 103, 677–680 (1946)', '10.1126/science.103.2684.677');
const ALTMAN11 = P('altman-bland-2011', 'How to obtain the P value from a confidence interval', 'D. G. Altman and J. M. Bland, BMJ 343, d2304 (2011)', '10.1136/bmj.d2304');
const EVALUE = P('vanderweele-ding-2017', 'Sensitivity analysis in observational research: introducing the E-value', 'T. J. VanderWeele and P. Ding, Ann. Intern. Med. 167, 268–274 (2017)', '10.7326/M16-2607');
const FAIR = P('wilkinson-2016', 'The FAIR Guiding Principles for scientific data management and stewardship', 'M. D. Wilkinson et al., Sci. Data 3, 160018 (2016)', '10.1038/sdata.2016.18');
const WEISSGERBER = P('weissgerber-2015', 'Beyond bar and line graphs: time for a new data presentation paradigm', 'T. L. Weissgerber et al., PLoS Biol. 13, e1002128 (2015)', '10.1371/journal.pbio.1002128');
const ROUGIER = P('rougier-2014', 'Ten simple rules for better figures', 'N. P. Rougier, M. Droettboom and P. E. Bourne, PLoS Comput. Biol. 10, e1003833 (2014)', '10.1371/journal.pcbi.1003833');
const CRAMERI = P('crameri-2020', 'The misuse of colour in science communication', 'F. Crameri, G. E. Shephard and P. J. Heron, Nat. Commun. 11, 5444 (2020)', '10.1038/s41467-020-19160-7');
const CLEVELAND = P('cleveland-mcgill-1984', 'Graphical perception: theory, experimentation, and application to the development of graphical methods', 'W. S. Cleveland and R. McGill, J. Am. Stat. Assoc. 79, 531–554 (1984)', '10.1080/01621459.1984.10478080');
const SANDVE = P('sandve-2013', 'Ten simple rules for reproducible computational research', 'G. K. Sandve, A. Nekrutenko, J. Taylor and E. Hovig, PLoS Comput. Biol. 9, e1003285 (2013)', '10.1371/journal.pcbi.1003285');

const MAP: Record<string, Reference[]> = {
  'rm-u1-1-1': [HILL, TVERSKY, GRADE],
  'rm-u1-1-2': [CHALMERS, KERR, WILD],
  'rm-u1-1-3': [IOANNIDIS, GRADE, PLATT, CHAMBERLIN],
  'rm-u2-2-1': [CHALMERS, PLATT],
  'rm-u2-2-2': [CHAMBERLIN, COHEN92, EQUATOR],
  'rm-u2-2-3': [WILD],
  'rm-u3-3-1': [GUSENBAUER, PRISMA],
  'rm-u3-3-2': [KESHAV, GREENHALGH],
  'rm-u3-3-3': [GRANT, PRISMA, DERSIMONIAN, HIGGINS, EGGER],
  'rm-u3-3-4': [BORNMANN],
  'rm-u4-4-1': [PLATT, ALTMAN95, KERR],
  'rm-u4-4-2': [STEVENS, MESSICK, EVALUE],
  'rm-u4-4-3': [BOX, CHAMBERLIN],
  'rm-u5-5-1': [SCHULZ95, CONSORT, CAMPBELL],
  'rm-u5-5-2': [STROBE, GUEST, HILL],
  'rm-u5-5-3': [NEYMAN, GOODMAN, COHEN92, BUTTON, FAUL],
  'rm-u5-5-4': [CAMPBELL, COHEN60, LANDIS, CRONBACH, MESSICK],
  'rm-u6-6-1': [STEVENS, SCHWARZ, KROSNICK, BLAND86],
  'rm-u6-6-2': [SCHNELL, SANDVE],
  'rm-u6-6-3': [MICHENER, FAIR],
  'rm-u7-7-1': [STEVENS, LAKENS, STATSMODELS],
  'rm-u7-7-2': [WASSERSTEIN, GREENLAND, CUMMING, LAKENS, BH, SIMMONS, GELMAN, STATSMODELS],
  'rm-u7-7-3': [BRAUN, HSIEH, TRACY],
  'rm-u7-7-4': [WEISSGERBER, CLEVELAND, CRAMERI, ROUGIER],
  'rm-u8-8-1': [ALTMAN11, MENSH],
  'rm-u8-8-2': [SACKETT, EVALUE],
  'rm-u8-8-3': [HILL, ALTMAN95, GREENLAND],
  'rm-u9-9-1': [MENSH, EQUATOR],
  'rm-u9-9-2': [ROUGIER, WEISSGERBER, BIK],
  'rm-u9-9-3': [STENECK, ALLEN],
  'rm-u9-9-4': [BOURNE, ERREN],
  'rm-u10-10-1': [HELSINKI, ARRIVE],
  'rm-u10-10-2': [OSC, BAKER, MUNAFO, BUTTON, ROSENTHAL, SMALDINO, HEAD, SANDVE],
  'rm-u10-10-3': [NOSEK18, NOSEK15, PIWOWAR, MCKIERNAN, FAIR],
  'rm-u10-10-4': [FANELLI, STENECK, ALLEN, SMALDINO],
};

/** Every distinct reference used by the course (for the checker and tests). */
export const RM_ALL_REFS: Reference[] = [...new Map(Object.values(MAP).flat().map((r) => [r.id, r])).values()];

export function rmTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  return row;
}

/** Attaches the section-level sources to each spec. */
export const withRmRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? rmTopicRefs(s.id) }));
