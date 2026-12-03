import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Section-level sources for every Machine Learning topic.
 * - scikit-learn User Guide (release 1.9.1): section titles copied from its
 *   table of contents, fetched 2026-12-03.
 * - Original papers, each DOI checked on Crossref on 2026-12-03. Pages and
 *   years are Crossref's.
 * Papers without a DOI (or whose DOI did not resolve) are named in
 * docs/verification/machine-learning.md under “Not verified”.
 * All wording and code in the course are original.
 */

const GUIDE = ['scikit-learn User Guide', 'scikit-learn developers', 'https://scikit-learn.org/stable/user_guide.html'] as const;

const P = (id: string, title: string, author: string, doi: string): Reference => ({ id: `ref-ml-${id}`, title, author, url: `https://doi.org/${doi}` });

const WOLPERT = P('wolpert-1996', 'The lack of a priori distinctions between learning algorithms', 'D. H. Wolpert, Neural Comput. 8, 1341–1390 (1996)', '10.1162/neco.1996.8.7.1341');
const FIX = P('fix-hodges-1989', 'Discriminatory analysis. Nonparametric discrimination: consistency properties (1951 report, reprinted)', 'E. Fix and J. L. Hodges, Int. Stat. Rev. 57, 238–247 (1989)', '10.2307/1403797');
const STONE = P('stone-1974', 'Cross-validatory choice and assessment of statistical predictions', 'M. Stone, J. R. Stat. Soc. B 36, 111–133 (1974)', '10.1111/j.2517-6161.1974.tb00994.x');
const KAPOOR = P('kapoor-2023', 'Leakage and the reproducibility crisis in machine-learning-based science', 'S. Kapoor and A. Narayanan, Patterns 4, 100804 (2023)', '10.1016/j.patter.2023.100804');
const DWORK15 = P('dwork-2015', 'The reusable holdout: preserving validity in adaptive data analysis', 'C. Dwork et al., Science 349, 636–638 (2015)', '10.1126/science.aaa9375');
const HUBER = P('huber-1964', 'Robust estimation of a location parameter', 'P. J. Huber, Ann. Math. Stat. 35, 73–101 (1964)', '10.1214/aoms/1177703732');
const GNEITING = P('gneiting-2007', 'Strictly proper scoring rules, prediction, and estimation', 'T. Gneiting and A. E. Raftery, J. Am. Stat. Assoc. 102, 359–378 (2007)', '10.1198/016214506000001437');
const VAPNIK = P('vapnik-1999', 'An overview of statistical learning theory', 'V. N. Vapnik, IEEE Trans. Neural Netw. 10, 988–999 (1999)', '10.1109/72.788640');
const GEMAN = P('geman-1992', 'Neural networks and the bias/variance dilemma', 'S. Geman, E. Bienenstock and R. Doursat, Neural Comput. 4, 1–58 (1992)', '10.1162/neco.1992.4.1.1');
const BELKIN = P('belkin-2019', 'Reconciling modern machine-learning practice and the classical bias–variance trade-off', 'M. Belkin et al., PNAS 116, 15849–15854 (2019)', '10.1073/pnas.1903070116');
const GEBRU = P('gebru-2021', 'Datasheets for datasets', 'T. Gebru et al., Commun. ACM 64, 86–92 (2021)', '10.1145/3458723');
const ZECH = P('zech-2018', 'Variable generalization performance of a deep learning model to detect pneumonia in chest radiographs: a cross-sectional study', 'J. R. Zech et al., PLoS Med. 15, e1002683 (2018)', '10.1371/journal.pmed.1002683');
const AMBROISE = P('ambroise-2002', 'Selection bias in gene extraction on the basis of microarray gene-expression data', 'C. Ambroise and G. J. McLachlan, PNAS 99, 6562–6566 (2002)', '10.1073/pnas.102102699');
const KAUFMAN = P('kaufman-2012', 'Leakage in data mining: formulation, detection, and avoidance', 'S. Kaufman et al., ACM Trans. Knowl. Discov. Data 6, 1–21 (2012)', '10.1145/2382577.2382579');
const MICCI = P('micci-barreca-2001', 'A preprocessing scheme for high-cardinality categorical attributes in classification and prediction problems', 'D. Micci-Barreca, SIGKDD Explor. 3, 27–32 (2001)', '10.1145/507533.507538');
const BENGIO13 = P('bengio-2013', 'Representation learning: a review and new perspectives', 'Y. Bengio, A. Courville and P. Vincent, IEEE Trans. Pattern Anal. Mach. Intell. 35, 1798–1828 (2013)', '10.1109/TPAMI.2013.50');
const RUBIN76 = P('rubin-1976', 'Inference and missing data', 'D. B. Rubin, Biometrika 63, 581–592 (1976)', '10.1093/biomet/63.3.581');
const RUBIN87 = P('rubin-1987', 'Multiple Imputation for Nonresponse in Surveys', 'D. B. Rubin (Wiley, 1987)', '10.1002/9780470316696');
const GALTON = P('galton-1886', 'Regression towards mediocrity in hereditary stature', 'F. Galton, J. Anthropol. Inst. 15, 246–263 (1886)', '10.2307/2841583');
const ROBBINS = P('robbins-1951', 'A stochastic approximation method', 'H. Robbins and S. Monro, Ann. Math. Stat. 22, 400–407 (1951)', '10.1214/aoms/1177729586');
const BOTTOU = P('bottou-2010', 'Large-scale machine learning with stochastic gradient descent', 'L. Bottou, Proc. COMPSTAT 2010, 177–186 (Physica-Verlag, 2010)', '10.1007/978-3-7908-2604-3_16');
const HOERL = P('hoerl-1970', 'Ridge regression: biased estimation for nonorthogonal problems', 'A. E. Hoerl and R. W. Kennard, Technometrics 12, 55–67 (1970)', '10.1080/00401706.1970.10488634');
const TIBSHIRANI = P('tibshirani-1996', 'Regression shrinkage and selection via the lasso', 'R. Tibshirani, J. R. Stat. Soc. B 58, 267–288 (1996)', '10.1111/j.2517-6161.1996.tb02080.x');
const ZOU = P('zou-2005', 'Regularization and variable selection via the elastic net', 'H. Zou and T. Hastie, J. R. Stat. Soc. B 67, 301–320 (2005)', '10.1111/j.1467-9868.2005.00503.x');
const MEINSHAUSEN = P('meinshausen-2010', 'Stability selection', 'N. Meinshausen and P. Bühlmann, J. R. Stat. Soc. B 72, 417–473 (2010)', '10.1111/j.1467-9868.2010.00740.x');
const EILERS = P('eilers-1996', 'Flexible smoothing with B-splines and penalties', 'P. H. C. Eilers and B. D. Marx, Stat. Sci. 11, 89–121 (1996)', '10.1214/ss/1038425655');
const COX = P('cox-1958', 'The regression analysis of binary sequences', 'D. R. Cox, J. R. Stat. Soc. B 20, 215–232 (1958)', '10.1111/j.2517-6161.1958.tb00292.x');
const NICULESCU = P('niculescu-mizil-2005', 'Predicting good probabilities with supervised learning', 'A. Niculescu-Mizil and R. Caruana, Proc. ICML 2005, 625–632', '10.1145/1102351.1102430');
const COVER = P('cover-hart-1967', 'Nearest neighbor pattern classification', 'T. Cover and P. Hart, IEEE Trans. Inf. Theory 13, 21–27 (1967)', '10.1109/TIT.1967.1053964');
const BEYER = P('beyer-1999', 'When is “nearest neighbor” meaningful?', 'K. Beyer et al., Database Theory – ICDT’99, LNCS 1540, 217–235 (1999)', '10.1007/3-540-49257-7_15');
const QUINLAN = P('quinlan-1986', 'Induction of decision trees', 'J. R. Quinlan, Mach. Learn. 1, 81–106 (1986)', '10.1007/BF00116251');
const HYAFIL = P('hyafil-rivest-1976', 'Constructing optimal binary decision trees is NP-complete', 'L. Hyafil and R. L. Rivest, Inf. Process. Lett. 5, 15–17 (1976)', '10.1016/0020-0190(76)90095-8');
const DOMINGOS = P('domingos-pazzani-1997', 'On the optimality of the simple Bayesian classifier under zero-one loss', 'P. Domingos and M. Pazzani, Mach. Learn. 29, 103–130 (1997)', '10.1023/A:1007413511361');
const VARMA = P('varma-simon-2006', 'Bias in error estimation when using cross-validation for model selection', 'S. Varma and R. Simon, BMC Bioinformatics 7, 91 (2006)', '10.1186/1471-2105-7-91');
const SAITO = P('saito-2015', 'The precision-recall plot is more informative than the ROC plot when evaluating binary classifiers on imbalanced datasets', 'T. Saito and M. Rehmsmeier, PLoS ONE 10, e0118432 (2015)', '10.1371/journal.pone.0118432');
const HANLEY = P('hanley-mcneil-1982', 'The meaning and use of the area under a receiver operating characteristic (ROC) curve', 'J. A. Hanley and B. J. McNeil, Radiology 143, 29–36 (1982)', '10.1148/radiology.143.1.7063747');
const FAWCETT = P('fawcett-2006', 'An introduction to ROC analysis', 'T. Fawcett, Pattern Recognit. Lett. 27, 861–874 (2006)', '10.1016/j.patrec.2005.10.010');
const DIETTERICH = P('dietterich-1998', 'Approximate statistical tests for comparing supervised classification learning algorithms', 'T. G. Dietterich, Neural Comput. 10, 1895–1923 (1998)', '10.1162/089976698300017197');
const NADEAU = P('nadeau-bengio-2003', 'Inference for the generalization error', 'C. Nadeau and Y. Bengio, Mach. Learn. 52, 239–281 (2003)', '10.1023/A:1024068626366');
const CHRISTODOULOU = P('christodoulou-2019', 'A systematic review shows no performance benefit of machine learning over logistic regression for clinical prediction models', 'E. Christodoulou et al., J. Clin. Epidemiol. 110, 12–22 (2019)', '10.1016/j.jclinepi.2019.02.004');
const CORTES = P('cortes-vapnik-1995', 'Support-vector networks', 'C. Cortes and V. Vapnik, Mach. Learn. 20, 273–297 (1995)', '10.1007/BF00994018');
const BOSER = P('boser-1992', 'A training algorithm for optimal margin classifiers', 'B. E. Boser, I. M. Guyon and V. N. Vapnik, Proc. COLT ’92, 144–152 (1992)', '10.1145/130385.130401');
const KIMELDORF = P('kimeldorf-wahba-1971', 'Some results on Tchebycheffian spline functions', 'G. Kimeldorf and G. Wahba, J. Math. Anal. Appl. 33, 82–95 (1971)', '10.1016/0022-247X(71)90184-3');
const RASMUSSEN = P('rasmussen-williams-2006', 'Gaussian Processes for Machine Learning', 'C. E. Rasmussen and C. K. I. Williams (MIT Press; Crossref lists 2005, printed 2006)', '10.7551/mitpress/3206.001.0001');
const NEAL = P('neal-1996', 'Bayesian Learning for Neural Networks', 'R. M. Neal, Lecture Notes in Statistics 118 (Springer, 1996)', '10.1007/978-1-4612-0745-0');
const BREIMAN96 = P('breiman-1996', 'Bagging predictors', 'L. Breiman, Mach. Learn. 24, 123–140 (1996)', '10.1007/BF00058655');
const BREIMAN01 = P('breiman-2001', 'Random forests', 'L. Breiman, Mach. Learn. 45, 5–32 (2001)', '10.1023/A:1010933404324');
const STROBL = P('strobl-2007', 'Bias in random forest variable importance measures: illustrations, sources and a solution', 'C. Strobl et al., BMC Bioinformatics 8, 25 (2007)', '10.1186/1471-2105-8-25');
const GEURTS = P('geurts-2006', 'Extremely randomized trees', 'P. Geurts, D. Ernst and L. Wehenkel, Mach. Learn. 63, 3–42 (2006)', '10.1007/s10994-006-6226-1');
const SCHAPIRE = P('schapire-1990', 'The strength of weak learnability', 'R. E. Schapire, Mach. Learn. 5, 197–227 (1990)', '10.1007/BF00116037');
const FREUND = P('freund-schapire-1997', 'A decision-theoretic generalization of on-line learning and an application to boosting', 'Y. Freund and R. E. Schapire, J. Comput. Syst. Sci. 55, 119–139 (1997)', '10.1006/jcss.1997.1504');
const FRIEDMAN = P('friedman-2001', 'Greedy function approximation: a gradient boosting machine', 'J. H. Friedman, Ann. Stat. 29, 1189–1232 (2001)', '10.1214/aos/1013203451');
const CHEN = P('chen-guestrin-2016', 'XGBoost: a scalable tree boosting system', 'T. Chen and C. Guestrin, Proc. KDD 2016, 785–794', '10.1145/2939672.2939785');
const LLOYD = P('lloyd-1982', 'Least squares quantization in PCM', 'S. P. Lloyd, IEEE Trans. Inf. Theory 28, 129–137 (1982)', '10.1109/TIT.1982.1056489');
const ROUSSEEUW = P('rousseeuw-1987', 'Silhouettes: a graphical aid to the interpretation and validation of cluster analysis', 'P. J. Rousseeuw, J. Comput. Appl. Math. 20, 53–65 (1987)', '10.1016/0377-0427(87)90125-7');
const WARD = P('ward-1963', 'Hierarchical grouping to optimize an objective function', 'J. H. Ward, J. Am. Stat. Assoc. 58, 236–244 (1963)', '10.1080/01621459.1963.10500845');
const DEMPSTER = P('dempster-1977', 'Maximum likelihood from incomplete data via the EM algorithm', 'A. P. Dempster, N. M. Laird and D. B. Rubin, J. R. Stat. Soc. B 39, 1–22 (1977)', '10.1111/j.2517-6161.1977.tb01600.x');
const PEARSON = P('pearson-1901', 'On lines and planes of closest fit to systems of points in space', 'K. Pearson, Phil. Mag. 2, 559–572 (1901)', '10.1080/14786440109462720');
const HOTELLING = P('hotelling-1933', 'Analysis of a complex of statistical variables into principal components', 'H. Hotelling, J. Educ. Psychol. 24, 417–441 (1933)', '10.1037/h0071325');
const TURK = P('turk-pentland-1991', 'Eigenfaces for recognition', 'M. Turk and A. Pentland, J. Cogn. Neurosci. 3, 71–86 (1991)', '10.1162/jocn.1991.3.1.71');
const ROSENBLATT = P('rosenblatt-1958', 'The perceptron: a probabilistic model for information storage and organization in the brain', 'F. Rosenblatt, Psychol. Rev. 65, 386–408 (1958)', '10.1037/h0042519');
const CYBENKO = P('cybenko-1989', 'Approximation by superpositions of a sigmoidal function', 'G. Cybenko, Math. Control Signals Syst. 2, 303–314 (1989)', '10.1007/BF02551274');
const HORNIK = P('hornik-1989', 'Multilayer feedforward networks are universal approximators', 'K. Hornik, M. Stinchcombe and H. White, Neural Netw. 2, 359–366 (1989)', '10.1016/0893-6080(89)90020-8');
const RUMELHART = P('rumelhart-1986', 'Learning representations by back-propagating errors', 'D. E. Rumelhart, G. E. Hinton and R. J. Williams, Nature 323, 533–536 (1986)', '10.1038/323533a0');
const BENGIO94 = P('bengio-1994', 'Learning long-term dependencies with gradient descent is difficult', 'Y. Bengio, P. Simard and P. Frasconi, IEEE Trans. Neural Netw. 5, 157–166 (1994)', '10.1109/72.279181');
const HE = P('he-2015', 'Delving deep into rectifiers: surpassing human-level performance on ImageNet classification', 'K. He et al., Proc. ICCV 2015, 1026–1034', '10.1109/ICCV.2015.123');
const ZHANG = P('zhang-2021', 'Understanding deep learning (still) requires rethinking generalization', 'C. Zhang et al., Commun. ACM 64, 107–115 (2021)', '10.1145/3446776');
const OBERMEYER = P('obermeyer-2019', 'Dissecting racial bias in an algorithm used to manage the health of populations', 'Z. Obermeyer et al., Science 366, 447–453 (2019)', '10.1126/science.aax2342');
const CHOULDECHOVA = P('chouldechova-2017', 'Fair prediction with disparate impact: a study of bias in recidivism prediction instruments', 'A. Chouldechova, Big Data 5, 153–163 (2017)', '10.1089/big.2016.0047');
const MITCHELL19 = P('mitchell-2019', 'Model cards for model reporting', 'M. Mitchell et al., Proc. FAT* 2019, 220–229', '10.1145/3287560.3287596');
const RUDIN = P('rudin-2019', 'Stop explaining black box machine learning models for high stakes decisions and use interpretable models instead', 'C. Rudin, Nat. Mach. Intell. 1, 206–215 (2019)', '10.1038/s42256-019-0048-x');
const LAPUSCHKIN = P('lapuschkin-2019', 'Unmasking Clever Hans predictors and assessing what machines really learn', 'S. Lapuschkin et al., Nat. Commun. 10, 1096 (2019)', '10.1038/s41467-019-08987-4');
const RIBEIRO = P('ribeiro-2016', '“Why should I trust you?”: explaining the predictions of any classifier', 'M. T. Ribeiro, S. Singh and C. Guestrin, Proc. KDD 2016, 1135–1144', '10.1145/2939672.2939778');
const DWORK06 = P('dwork-2006', 'Calibrating noise to sensitivity in private data analysis', 'C. Dwork et al., Theory of Cryptography, LNCS 3876, 265–284 (2006)', '10.1007/11681878_14');
const NARAYANAN = P('narayanan-2008', 'Robust de-anonymization of large sparse datasets', 'A. Narayanan and V. Shmatikov, IEEE Symp. Security and Privacy 2008, 111–125', '10.1109/SP.2008.33');
const SHOKRI = P('shokri-2017', 'Membership inference attacks against machine learning models', 'R. Shokri et al., IEEE Symp. Security and Privacy 2017, 3–18', '10.1109/SP.2017.41');
const ABADI = P('abadi-2016', 'Deep learning with differential privacy', 'M. Abadi et al., Proc. ACM CCS 2016, 308–318', '10.1145/2976749.2978318');
const ABOWD = P('abowd-2018', 'The U.S. Census Bureau adopts differential privacy', 'J. M. Abowd, Proc. KDD 2018, 2867', '10.1145/3219819.3226070');
const SWEENEY = P('sweeney-2002', 'k-anonymity: a model for protecting privacy', 'L. Sweeney, Int. J. Uncertain. Fuzziness Knowl.-Based Syst. 10, 557–570 (2002)', '10.1142/S0218488502001648');

const PITFALLS = '12 Common pitfalls and recommended practices';
const METRICS = '3.4.4 Classification metrics';

/** Per topic: scikit-learn User Guide sections, then papers. */
const MAP: Record<string, [string[], Reference[]]> = {
  'ml-u1-1-1': [['1.6.2 Nearest Neighbors Classification', '2.3.2 K-means', '9.1 Toy datasets'], [WOLPERT, FIX]],
  'ml-u1-1-2': [['3.1 Cross-validation: evaluating estimator performance', PITFALLS], [STONE, KAPOOR, DWORK15]],
  'ml-u1-1-3': [['3.4 Metrics and scoring: quantifying the quality of predictions'], [HUBER, GNEITING]],
  'ml-u1-1-4': [['3.5 Validation curves: plotting scores to evaluate models'], [GEMAN, BELKIN, VAPNIK]],
  'ml-u2-2-1': [['9.1 Toy datasets', '3.4.8 Dummy estimators'], [GEBRU, ZECH]],
  'ml-u2-2-2': [['8.1 Pipelines and composite estimators', '1.13 Feature selection', '1.13.6 Feature selection as part of a pipeline', PITFALLS], [AMBROISE, KAUFMAN]],
  'ml-u2-2-3': [['8.2 Feature extraction', '1.1.16 Polynomial regression: extending linear models with basis functions'], [MICCI, BENGIO13]],
  'ml-u2-2-4': [['8.4 Imputation of missing values', '8.3 Preprocessing data'], [RUBIN76, RUBIN87]],
  'ml-u3-3-1': [['1.1.1 Ordinary Least Squares'], [GALTON]],
  'ml-u3-3-2': [['1.5 Stochastic Gradient Descent'], [ROBBINS, BOTTOU]],
  'ml-u3-3-3': [['1.1.2 Ridge regression and classification', '1.1.3 Lasso', '1.1.5 Elastic-Net'], [HOERL, TIBSHIRANI, ZOU, MEINSHAUSEN]],
  'ml-u3-3-4': [['1.1.16 Polynomial regression: extending linear models with basis functions', '3.5.1 Validation curve'], [EILERS, GEMAN]],
  'ml-u4-4-1': [['1.1.11 Logistic regression', '1.16 Probability calibration'], [COX, NICULESCU]],
  'ml-u4-4-2': [['1.6 Nearest Neighbors'], [FIX, COVER, BEYER]],
  'ml-u4-4-3': [['1.10 Decision Trees', '1.10.9 Minimal Cost-Complexity Pruning'], [QUINLAN, HYAFIL]],
  'ml-u4-4-4': [['1.9 Naive Bayes'], [DOMINGOS]],
  'ml-u5-5-1': [['3.1 Cross-validation: evaluating estimator performance', '3.2 Tuning the hyper-parameters of an estimator'], [STONE, VARMA, KAUFMAN]],
  'ml-u5-5-2': [[METRICS, '3.3 Tuning the decision threshold for class prediction'], [SAITO]],
  'ml-u5-5-3': [[METRICS], [HANLEY, FAWCETT, SAITO]],
  'ml-u5-5-4': [['3.4.8 Dummy estimators', '3.1.5 Permutation test score'], [DIETTERICH, NADEAU, CHRISTODOULOU]],
  'ml-u6-6-1': [['1.4 Support Vector Machines'], [CORTES, BOSER]],
  'ml-u6-6-2': [['1.4.6 Kernel functions', '1.3 Kernel ridge regression', '8.8 Pairwise metrics, Affinities and Kernels', '8.7 Kernel Approximation'], [BOSER, KIMELDORF]],
  'ml-u6-6-3': [['1.7 Gaussian Processes'], [RASMUSSEN, NEAL]],
  'ml-u7-7-1': [['1.11.2 Random forests and other randomized tree ensembles', '1.11.3 Bagging meta-estimator'], [BREIMAN96, BREIMAN01, STROBL, GEURTS]],
  'ml-u7-7-2': [['1.11.1 Gradient-boosted trees', '1.11.7 AdaBoost'], [SCHAPIRE, FREUND, FRIEDMAN, CHEN]],
  'ml-u8-8-1': [['2.3.2 K-means', '2.3.11 Clustering performance evaluation'], [LLOYD, ROUSSEEUW]],
  'ml-u8-8-2': [['2.3.6 Hierarchical clustering'], [WARD]],
  'ml-u8-8-3': [['2.1 Gaussian mixture models'], [DEMPSTER]],
  'ml-u8-8-4': [['2.5.1 Principal component analysis (PCA)'], [PEARSON, HOTELLING, TURK]],
  'ml-u9-9-1': [['1.5 Stochastic Gradient Descent'], [ROSENBLATT]],
  'ml-u9-9-2': [['1.17 Neural network models (supervised)'], [CYBENKO, HORNIK]],
  'ml-u9-9-3': [['1.17 Neural network models (supervised)'], [RUMELHART]],
  'ml-u9-9-4': [['1.17 Neural network models (supervised)'], [BENGIO94, HE, ZHANG]],
  'ml-u10-10-1': [[METRICS], [OBERMEYER, CHOULDECHOVA, MITCHELL19]],
  'ml-u10-10-2': [['5.1 Partial Dependence and Individual Conditional Expectation plots', '5.2 Permutation feature importance'], [RUDIN, LAPUSCHKIN, RIBEIRO]],
  'ml-u10-10-3': [[], [DWORK06, NARAYANAN, SHOKRI, ABADI, ABOWD, SWEENEY]],
};

export function mlTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const [sections, papers] = row;
  const [name, author, url] = GUIDE;
  const refs: Reference[] = sections.length ? [{ id: `ref-ml-guide-${id}`, title: `${name}: ${sections.join('; ')}`, author, url }] : [];
  return [...refs, ...papers];
}

/** Attaches the section-level sources to each spec. */
export const withMlRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? mlTopicRefs(s.id) }));
