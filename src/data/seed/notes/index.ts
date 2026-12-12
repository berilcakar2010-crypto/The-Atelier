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
import { botA } from './botA';
import { botB } from './botB';
import { botC } from './botC';
import { philA } from './philA';
import { philB } from './philB';
import { philC } from './philC';
import { philD } from './philD';
import { PHIL_REFS } from './philKit';
import { laA } from './laA';
import { laB } from './laB';
import { laC } from './laC';
import { laD } from './laD';
import { withLaRefs } from './laRefs';
import { mvA } from './mvA';
import { mvB } from './mvB';
import { mvC } from './mvC';
import { mvD } from './mvD';
import { withMvRefs } from './mvRefs';
import { deA } from './deA';
import { deB } from './deB';
import { deC } from './deC';
import { deD } from './deD';
import { withDeRefs } from './deRefs';
import { cmA } from './cmA';
import { cmB } from './cmB';
import { cmC } from './cmC';
import { cmD } from './cmD';
import { withCmRefs } from './cmRefs';
import { qmA } from './qmA';
import { qmB } from './qmB';
import { qmC } from './qmC';
import { qmD } from './qmD';
import { withQmRefs } from './qmRefs';
import { neuroA } from './neuroA';
import { neuroB } from './neuroB';
import { neuroC } from './neuroC';
import { neuroD } from './neuroD';
import { withNeuroRefs } from './neuroRefs';
import { cnsA } from './cnsA';
import { cnsB } from './cnsB';
import { cnsC } from './cnsC';
import { cnsD } from './cnsD';
import { cnsE } from './cnsE';
import { withCnsRefs } from './cnsRefs';
import { PROG_NOTES } from './progAll';
import { withProgRefs } from './progRefs';
import { SCI_NOTES } from './sciAll';
import { withSciRefs } from './sciRefs';
import { ML_NOTES } from './mlAll';
import { withMlRefs } from './mlRefs';
import { RM_NOTES } from './rmAll';
import { withRmRefs } from './rmRefs';
import { WH_NOTES } from './whAll';
import { withWhRefs } from './whRefs';
import { HP_NOTES } from './hpAll';
import { withHpRefs } from './hpRefs';
import { PT_NOTES } from './ptAll';
import { withPtRefs } from './ptRefs';
import { FM_NOTES } from './fmAll';
import { withFmRefs } from './fmRefs';
import { AA_NOTES } from './aaAll';
import { withAaRefs } from './aaRefs';
import { NT_NOTES } from './ntAll';
import { withNtRefs } from './ntRefs';
import { TOP_NOTES } from './topAll';
import { withTopRefs } from './topRefs';
import { DG_NOTES } from './dgAll';
import { withDgRefs } from './dgRefs';
import { RA_NOTES } from './raAll';
import { withRaRefs } from './raRefs';
import { CA_NOTES } from './caAll';
import { withCaRefs } from './caRefs';
import { MT_NOTES } from './mtAll';
import { withMtRefs } from './mtRefs';
import { FA_NOTES } from './faAll';
import { withFaRefs } from './faRefs';
import { DM_NOTES } from './dmAll';
import { withDmRefs } from './dmRefs';
import { AGT_NOTES } from './agtAll';
import { withAgtRefs } from './agtRefs';
import { MS_NOTES } from './msAll';
import { withMsRefs } from './msRefs';
import { SP_NOTES } from './spAll';
import { withSpRefs } from './spRefs';
import { NA_NOTES } from './naAll';
import { withNaRefs } from './naRefs';
import { OR_NOTES } from './orAll';
import { withOrRefs } from './orRefs';
import { MOD_NOTES } from './modAll';
import { withModRefs } from './modRefs';
import { EM_NOTES } from './emAll';
import { withEmRefs } from './emRefs';
import { THERMO_NOTES } from './thermoAll';
import { withThermoRefs } from './thermoRefs';
import { SM_NOTES } from './smAll';
import { withSmRefs } from './smRefs';
import { OPT_NOTES } from './optAll';
import { SR_NOTES } from './srAll';
import { withSrRefs } from './srRefs';
import { AMP_NOTES } from './ampAll';
import { withAmpRefs } from './ampRefs';
import { NP_NOTES } from './npAll';
import { withNpRefs } from './npRefs';
import { CMP_NOTES } from './cmpAll';
import { withCmpRefs } from './cmpRefs';
import { PLA_NOTES } from './plaAll';
import { withPlaRefs } from './plaRefs';
import { QFT_NOTES } from './qftAll';
import { withQftRefs } from './qftRefs';
import { QIN_NOTES } from './qinAll';
import { withQinRefs } from './qinRefs';
import { PP_NOTES } from './ppAll';
import { withPpRefs } from './ppRefs';
import { CPH_NOTES } from './cphAll';
import { withCphRefs } from './cphRefs';
import { AST_NOTES } from './astAll';
import { withAstRefs } from './astRefs';
import { COS_NOTES } from './cosAll';
import { withCosRefs } from './cosRefs';
import { GR_NOTES } from './grAll';
import { withGrRefs } from './grRefs';
import { APH_NOTES } from './aphAll';
import { withAphRefs } from './aphRefs';
import { GRP_NOTES } from './grpAll';
import { withGrpRefs } from './grpRefs';
import { GBIO_NOTES } from './gbioAll';
import { withGbioRefs } from './gbioRefs';
import { CBIO_NOTES } from './cbioAll';
import { withCbioRefs } from './cbioRefs';
import { DEV_NOTES } from './devAll';
import { IMM_NOTES } from './immAll';
import { STRB_NOTES } from './strbAll';
import { SYNB_NOTES } from './synbAll';
import { HPHY_NOTES } from './hphyAll';
import { EVO_NOTES } from './evoAll';
import { ECO_NOTES } from './ecoAll';
import { ORGC_NOTES } from './orgcAll';
import { PCHEM_NOTES } from './pchemAll';
import { ANCH_NOTES } from './anchAll';
import { INOR_NOTES } from './inorAll';
import { BIOC_NOTES } from './biocAll';
import { BPHY_NOTES } from './bphyAll';
import { COGN_NOTES } from './cognAll';
import { MICRO_NOTES } from './microAll';
import { withDevRefs } from './devRefs';
import { withImmRefs } from './immRefs';
import { withStrbRefs } from './strbRefs';
import { withSynbRefs } from './synbRefs';
import { withHphyRefs } from './hphyRefs';
import { withEvoRefs } from './evoRefs';
import { withEcoRefs } from './ecoRefs';
import { withOrgcRefs } from './orgcRefs';
import { withPchemRefs } from './pchemRefs';
import { withAnchRefs } from './anchRefs';
import { withInorRefs } from './inorRefs';
import { withBiocRefs } from './biocRefs';
import { withBphyRefs } from './bphyRefs';
import { withCognRefs } from './cognRefs';
import { withMicroRefs } from './microRefs';
import { GGEN_NOTES } from './ggenAll';
import { withGgenRefs } from './ggenRefs';
import { MOLB_NOTES } from './molbAll';
import { withMolbRefs } from './molbRefs';
import { withOptRefs } from './optRefs';

const BIO_REFS = [{ id: 'ref-os-bio-ap', title: 'Biology for AP® Courses', author: 'OpenStax', url: 'https://openstax.org/details/books/biology-ap-courses' }];
const CALC_REFS = [
  { id: 'ref-os-calc-1', title: 'Calculus Volume 1', author: 'OpenStax', url: 'https://openstax.org/details/books/calculus-volume-1' },
  { id: 'ref-os-calc-2', title: 'Calculus Volume 2', author: 'OpenStax', url: 'https://openstax.org/details/books/calculus-volume-2' },
];
const BOT_REFS = [
  { id: 'ref-os-bio-2e', title: 'Biology 2e (plant form, physiology, diversity and reproduction)', author: 'OpenStax', url: 'https://openstax.org/details/books/biology-2e' },
  { id: 'ref-trease', title: 'Trease and Evans Pharmacognosy, 16th ed.', author: 'W. C. Evans (Saunders Elsevier, 2009)' },
  { id: 'ref-heinrich', title: 'Fundamentals of Pharmacognosy and Phytotherapy, 3rd ed.', author: 'M. Heinrich et al. (Elsevier, 2018)' },
  { id: 'ref-nelson-plants', title: 'Handbook of Poisonous and Injurious Plants, 2nd ed.', author: 'L. S. Nelson, R. D. Shih & M. J. Balick (Springer, 2007)' },
];
const LA_REFS = [
  { id: 'ref-strang-la', title: 'Introduction to Linear Algebra, 6th ed.', author: 'G. Strang (Wellesley-Cambridge Press, 2023)', url: 'https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/' },
  { id: 'ref-hefferon-la', title: 'Linear Algebra (free textbook)', author: 'J. Hefferon', url: 'https://hefferon.net/linearalgebra/' },
];
const MVC_REFS = [
  { id: 'ref-os-calc-3', title: 'Calculus Volume 3', author: 'OpenStax', url: 'https://openstax.org/details/books/calculus-volume-3' },
  { id: 'ref-1802sc', title: '18.02SC Multivariable Calculus (Fall 2010)', author: 'MIT OpenCourseWare', url: 'https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/' },
];
const DE_REFS = [
  { id: 'ref-lebl-diffyqs', title: 'Notes on Diffy Qs: Differential Equations for Engineers (version 6.11)', author: 'J. Lebl', url: 'https://www.jirka.org/diffyqs/' },
  { id: 'ref-1803sc', title: '18.03SC Differential Equations (Fall 2011)', author: 'MIT OpenCourseWare', url: 'https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/' },
];
const CM_REFS = [
  { id: 'ref-os-up1', title: 'University Physics Volume 1', author: 'OpenStax', url: 'https://openstax.org/details/books/university-physics-volume-1' },
  { id: 'ref-tong-cd', title: 'Lectures on Classical Dynamics', author: 'D. Tong', url: 'https://davidtong.org/teaching/classical-dynamics/' },
];
const QM_REFS = [
  { id: 'ref-tong-qm', title: 'Quantum Mechanics (lecture notes)', author: 'D. Tong', url: 'https://davidtong.org/teaching/quantum-mechanics/' },
  { id: 'ref-mit-804', title: '8.04 Quantum Physics I (Spring 2016)', author: 'MIT OpenCourseWare', url: 'https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/' },
];
const CNS_REFS = [
  { id: 'ref-cns-neuronal-dynamics', title: 'Neuronal Dynamics', author: 'W. Gerstner, W. M. Kistler, R. Naud and L. Paninski (Cambridge University Press, 2014; free online)', url: 'https://neuronaldynamics.epfl.ch/online/index.html' },
  { id: 'ref-cns-neuromatch', title: 'Neuromatch Academy: Computational Neuroscience', author: 'Neuromatch Academy (CC BY 4.0)', url: 'https://compneuro.neuromatch.io/tutorials/intro.html' },
];
const PROG_REFS = [
  { id: 'ref-prog-python-tutorial', title: 'The Python Tutorial', author: 'Python Software Foundation (Python 3.12 documentation)', url: 'https://docs.python.org/3.12/tutorial/index.html' },
  { id: 'ref-prog-think-python', title: 'Think Python (3rd ed.)', author: 'A. B. Downey (CC BY-NC-SA 4.0)', url: 'https://allendowney.github.io/ThinkPython' },
];
const SCI_REFS = [
  { id: 'ref-sci-numpy-guide', title: 'NumPy user guide', author: 'NumPy Developers', url: 'https://numpy.org/doc/stable/user/index.html' },
  { id: 'ref-sci-scipy-guide', title: 'SciPy User Guide', author: 'SciPy Developers', url: 'https://docs.scipy.org/doc/scipy/tutorial/index.html' },
];
const RM_REFS = [
  { id: 'ref-rm-equator', title: 'EQUATOR Network: reporting guidelines library', author: 'EQUATOR Network', url: 'https://www.equator-network.org/reporting-guidelines/' },
];
const ML_REFS = [
  { id: 'ref-ml-sklearn-guide', title: 'scikit-learn User Guide', author: 'scikit-learn developers', url: 'https://scikit-learn.org/stable/user_guide.html' },
];
const NEURO_REFS = [
  { id: 'ref-purves-neuro', title: 'Neuroscience (2nd ed.)', author: 'D. Purves et al. (Sinauer, 2001; NCBI Bookshelf)', url: 'https://www.ncbi.nlm.nih.gov/books/NBK10799/' },
  { id: 'ref-os-bio-2e-neuro', title: 'Biology 2e, chapters 35–36', author: 'OpenStax', url: 'https://openstax.org/details/books/biology-2e' },
];
const STATS_REFS = [{ id: 'ref-os-stats', title: 'Introductory Statistics 2e', author: 'OpenStax', url: 'https://openstax.org/details/books/introductory-statistics-2e' }];

/** Every note spec, exported for tests. */
export const ALL_NOTE_SPECS = [...bioA, ...bioB, extinctionNote, ...calcA, ...calcB, ...calcC, ...statsA, ...statsB, ...botA, ...botB, ...botC, ...philA, ...philB, ...philC, ...philD, ...laA, ...laB, ...laC, ...laD, ...mvA, ...mvB, ...mvC, ...mvD, ...deA, ...deB, ...deC, ...deD, ...cmA, ...cmB, ...cmC, ...cmD, ...qmA, ...qmB, ...qmC, ...qmD, ...neuroA, ...neuroB, ...neuroC, ...neuroD, ...cnsA, ...cnsB, ...cnsC, ...cnsD, ...cnsE, ...PROG_NOTES, ...SCI_NOTES, ...ML_NOTES, ...RM_NOTES, ...WH_NOTES, ...HP_NOTES, ...PT_NOTES, ...FM_NOTES, ...AA_NOTES, ...NT_NOTES, ...TOP_NOTES, ...DG_NOTES, ...RA_NOTES, ...CA_NOTES, ...MT_NOTES, ...FA_NOTES, ...DM_NOTES, ...AGT_NOTES, ...MS_NOTES, ...SP_NOTES, ...NA_NOTES, ...OR_NOTES, ...MOD_NOTES, ...EM_NOTES, ...THERMO_NOTES, ...SM_NOTES, ...OPT_NOTES, ...SR_NOTES, ...AMP_NOTES, ...NP_NOTES, ...CMP_NOTES, ...PLA_NOTES, ...QFT_NOTES];

const bio = buildNotes([...bioA, ...bioB, extinctionNote], BIO_REFS);
/** Extra questions that bring every topic to at least four, with a transfer item. */
export const EXTRA_QUESTION_SPECS = { ...bioQ1, ...bioQ2, ...calcQ1, ...calcQ2, ...calcQ3, ...statsQ1, ...statsQ2 };
const extra = [...buildExtraQuestions(EXTRA_QUESTION_SPECS), ...buildExtraQuestions(calcQ4, 't')];
const calc = buildNotes([...calcA, ...calcB, ...calcC], CALC_REFS);
const stats = buildNotes([...statsA, ...statsB], STATS_REFS);
const bot = buildNotes([...botA, ...botB, ...botC], BOT_REFS);
const phil = buildNotes([...philA, ...philB, ...philC, ...philD], PHIL_REFS);
const la = buildNotes(withLaRefs([...laA, ...laB, ...laC, ...laD]), LA_REFS);
const mvc = buildNotes(withMvRefs([...mvA, ...mvB, ...mvC, ...mvD]), MVC_REFS);
const de = buildNotes(withDeRefs([...deA, ...deB, ...deC, ...deD]), DE_REFS);
const cm = buildNotes(withCmRefs([...cmA, ...cmB, ...cmC, ...cmD]), CM_REFS);
const qm = buildNotes(withQmRefs([...qmA, ...qmB, ...qmC, ...qmD]), QM_REFS);
const neuro = buildNotes(withNeuroRefs([...neuroA, ...neuroB, ...neuroC, ...neuroD]), NEURO_REFS);
const cns = buildNotes(withCnsRefs([...cnsA, ...cnsB, ...cnsC, ...cnsD, ...cnsE]), CNS_REFS);
const prog = buildNotes(withProgRefs(PROG_NOTES), PROG_REFS);
const sci = buildNotes(withSciRefs(SCI_NOTES), SCI_REFS);
const ml = buildNotes(withMlRefs(ML_NOTES), ML_REFS);
const rm = buildNotes(withRmRefs(RM_NOTES), RM_REFS);
const wh = buildNotes(withWhRefs(WH_NOTES), []);
const hp = buildNotes(withHpRefs(HP_NOTES), []);
const pt = buildNotes(withPtRefs(PT_NOTES), []);
const fm = buildNotes(withFmRefs(FM_NOTES), []);
const aa = buildNotes(withAaRefs(AA_NOTES), []);
const nt = buildNotes(withNtRefs(NT_NOTES), []);
const top = buildNotes(withTopRefs(TOP_NOTES), []);
const dg = buildNotes(withDgRefs(DG_NOTES), []);
const ra = buildNotes(withRaRefs(RA_NOTES), []);
const ca = buildNotes(withCaRefs(CA_NOTES), []);
const mt = buildNotes(withMtRefs(MT_NOTES), []);
const fa = buildNotes(withFaRefs(FA_NOTES), []);
const dm = buildNotes(withDmRefs(DM_NOTES), []);
const agt = buildNotes(withAgtRefs(AGT_NOTES), []);
const ms = buildNotes(withMsRefs(MS_NOTES), []);
const sp = buildNotes(withSpRefs(SP_NOTES), []);
const na = buildNotes(withNaRefs(NA_NOTES), []);
const or = buildNotes(withOrRefs(OR_NOTES), []);
const mod = buildNotes(withModRefs(MOD_NOTES), []);
const em = buildNotes(withEmRefs(EM_NOTES), []);
const thermo = buildNotes(withThermoRefs(THERMO_NOTES), []);
const sm = buildNotes(withSmRefs(SM_NOTES), []);
const opt = buildNotes(withOptRefs(OPT_NOTES), []);
const sr = buildNotes(withSrRefs(SR_NOTES), []);
const amp = buildNotes(withAmpRefs(AMP_NOTES), []);
const np = buildNotes(withNpRefs(NP_NOTES), []);
const cmp = buildNotes(withCmpRefs(CMP_NOTES), []);
const pla = buildNotes(withPlaRefs(PLA_NOTES), []);
const qft = buildNotes(withQftRefs(QFT_NOTES), []);
const qin = buildNotes(withQinRefs(QIN_NOTES), []);
const pp = buildNotes(withPpRefs(PP_NOTES), []);
const cph = buildNotes(withCphRefs(CPH_NOTES), []);
const ast = buildNotes(withAstRefs(AST_NOTES), []);
const cos = buildNotes(withCosRefs(COS_NOTES), []);
const gr = buildNotes(withGrRefs(GR_NOTES), []);
const aph = buildNotes(withAphRefs(APH_NOTES), []);
const grp = buildNotes(withGrpRefs(GRP_NOTES), []);
const gbio = buildNotes(withGbioRefs(GBIO_NOTES), []);
const cbio = buildNotes(withCbioRefs(CBIO_NOTES), []);
const molb = buildNotes(withMolbRefs(MOLB_NOTES), []);
const ggen = buildNotes(withGgenRefs(GGEN_NOTES), []);
const dev = buildNotes(withDevRefs(DEV_NOTES), []);
const micro = buildNotes(withMicroRefs(MICRO_NOTES), []);
const imm = buildNotes(withImmRefs(IMM_NOTES), []);
const strb = buildNotes(withStrbRefs(STRB_NOTES), []);
const synb = buildNotes(withSynbRefs(SYNB_NOTES), []);
const hphy = buildNotes(withHphyRefs(HPHY_NOTES), []);
const evo = buildNotes(withEvoRefs(EVO_NOTES), []);
const eco = buildNotes(withEcoRefs(ECO_NOTES), []);
const orgc = buildNotes(withOrgcRefs(ORGC_NOTES), []);
const pchem = buildNotes(withPchemRefs(PCHEM_NOTES), []);
const anch = buildNotes(withAnchRefs(ANCH_NOTES), []);
const inor = buildNotes(withInorRefs(INOR_NOTES), []);
const bioc = buildNotes(withBiocRefs(BIOC_NOTES), []);
const bphy = buildNotes(withBphyRefs(BPHY_NOTES), []);
const cogn = buildNotes(withCognRefs(COGN_NOTES), []);

export const noteLessons = [...bio.lessons, ...calc.lessons, ...stats.lessons, ...bot.lessons, ...phil.lessons, ...la.lessons, ...mvc.lessons, ...de.lessons, ...cm.lessons, ...qm.lessons, ...neuro.lessons, ...cns.lessons, ...prog.lessons, ...sci.lessons, ...ml.lessons, ...rm.lessons, ...wh.lessons, ...hp.lessons, ...pt.lessons, ...fm.lessons, ...aa.lessons, ...nt.lessons, ...top.lessons, ...dg.lessons, ...ra.lessons, ...ca.lessons, ...mt.lessons, ...fa.lessons, ...dm.lessons, ...agt.lessons, ...ms.lessons, ...sp.lessons, ...na.lessons, ...or.lessons, ...mod.lessons, ...em.lessons, ...thermo.lessons, ...sm.lessons, ...opt.lessons, ...sr.lessons, ...amp.lessons, ...np.lessons, ...cmp.lessons, ...pla.lessons, ...qft.lessons, ...qin.lessons, ...pp.lessons, ...cph.lessons, ...ast.lessons, ...cos.lessons, ...gr.lessons, ...aph.lessons, ...grp.lessons, ...gbio.lessons, ...cbio.lessons, ...molb.lessons, ...ggen.lessons, ...dev.lessons, ...micro.lessons, ...imm.lessons, ...strb.lessons, ...synb.lessons, ...hphy.lessons, ...evo.lessons, ...eco.lessons, ...orgc.lessons, ...pchem.lessons, ...anch.lessons, ...inor.lessons, ...bioc.lessons, ...bphy.lessons, ...cogn.lessons];
export const noteQuestions = [...bio.questions, ...calc.questions, ...stats.questions, ...bot.questions, ...phil.questions, ...la.questions, ...mvc.questions, ...de.questions, ...cm.questions, ...qm.questions, ...neuro.questions, ...cns.questions, ...prog.questions, ...sci.questions, ...ml.questions, ...rm.questions, ...wh.questions, ...hp.questions, ...pt.questions, ...fm.questions, ...aa.questions, ...nt.questions, ...top.questions, ...dg.questions, ...ra.questions, ...ca.questions, ...mt.questions, ...fa.questions, ...dm.questions, ...agt.questions, ...ms.questions, ...sp.questions, ...na.questions, ...or.questions, ...mod.questions, ...em.questions, ...thermo.questions, ...sm.questions, ...opt.questions, ...sr.questions, ...amp.questions, ...np.questions, ...cmp.questions, ...pla.questions, ...qft.questions, ...qin.questions, ...pp.questions, ...cph.questions, ...ast.questions, ...cos.questions, ...gr.questions, ...aph.questions, ...grp.questions, ...gbio.questions, ...cbio.questions, ...molb.questions, ...ggen.questions, ...dev.questions, ...micro.questions, ...imm.questions, ...strb.questions, ...synb.questions, ...hphy.questions, ...evo.questions, ...eco.questions, ...orgc.questions, ...pchem.questions, ...anch.questions, ...inor.questions, ...bioc.questions, ...bphy.questions, ...cogn.questions, ...extra];
