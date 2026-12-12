/**
 * Every topic bench, turned into a laboratory entry with id `bench-<nodeId>`.
 * Benches are linked to their topic by the seed, and shown in the topic's
 * Visual exploration tab and in the Laboratory's topic-bench index.
 */
import type { EmblemKey } from '../domain/types';
import type { Discipline, SimulationMeta } from '../sims/types';
import { BIO_BENCHES } from './specs/bio';
import { CALC_BENCHES_1 } from './specs/calc1';
import { CALC_BENCHES_2 } from './specs/calc2';
import { CALC_BENCHES_3 } from './specs/calc3';
import { STATS_BENCHES_1 } from './specs/stats1';
import { STATS_BENCHES_2 } from './specs/stats2';
import { BOT_BENCHES_1 } from './specs/bot1';
import { BOT_BENCHES_2 } from './specs/bot2';
import { PHIL_BENCHES_1 } from './specs/phil1';
import { PHIL_BENCHES_2 } from './specs/phil2';
import { LA_BENCHES_1 } from './specs/la1';
import { LA_BENCHES_2 } from './specs/la2';
import { MVC_BENCHES_1 } from './specs/mv1';
import { MVC_BENCHES_2 } from './specs/mv2';
import { DE_BENCHES_1 } from './specs/de1';
import { DE_BENCHES_2 } from './specs/de2';
import { CM_BENCHES_1 } from './specs/cm1';
import { CM_BENCHES_2 } from './specs/cm2';
import { QM_BENCHES_1 } from './specs/qm1';
import { QM_BENCHES_2 } from './specs/qm2';
import { NEURO_BENCHES_1 } from './specs/neuro1';
import { NEURO_BENCHES_2 } from './specs/neuro2';
import { CNS_BENCHES_1 } from './specs/cns1';
import { CNS_BENCHES_2 } from './specs/cns2';
import { PROG_BENCHES_1 } from './specs/prog1';
import { PROG_BENCHES_2 } from './specs/prog2';
import { SCI_BENCHES_1 } from './specs/sci1';
import { SCI_BENCHES_2 } from './specs/sci2';
import { ML_BENCHES_1 } from './specs/ml1';
import { ML_BENCHES_2 } from './specs/ml2';
import { RM_BENCHES_1 } from './specs/rm1';
import { RM_BENCHES_2 } from './specs/rm2';
import { WH_BENCHES_1 } from './specs/wh1';
import { WH_BENCHES_2 } from './specs/wh2';
import { HP_BENCHES_1 } from './specs/hp1';
import { HP_BENCHES_2 } from './specs/hp2';
import { PT_BENCHES_1 } from './specs/pt1';
import { PT_BENCHES_2 } from './specs/pt2';
import { FM_BENCHES_1 } from './specs/fm1';
import { FM_BENCHES_2 } from './specs/fm2';
import { AA_BENCHES_1 } from './specs/aa1';
import { AA_BENCHES_2 } from './specs/aa2';
import { NT_BENCHES_1 } from './specs/nt1';
import { NT_BENCHES_2 } from './specs/nt2';
import { TOP_BENCHES_1 } from './specs/top1';
import { TOP_BENCHES_2 } from './specs/top2';
import { DG_BENCHES_1 } from './specs/dg1';
import { DG_BENCHES_2 } from './specs/dg2';
import { RA_BENCHES_1 } from './specs/ra1';
import { RA_BENCHES_2 } from './specs/ra2';
import { CA_BENCHES_1 } from './specs/ca1';
import { CA_BENCHES_2 } from './specs/ca2';
import { MT_BENCHES_1 } from './specs/mt1';
import { MT_BENCHES_2 } from './specs/mt2';
import { FA_BENCHES_1 } from './specs/fa1';
import { FA_BENCHES_2 } from './specs/fa2';
import { DM_BENCHES_1 } from './specs/dm1';
import { DM_BENCHES_2 } from './specs/dm2';
import { AGT_BENCHES_1 } from './specs/agt1';
import { AGT_BENCHES_2 } from './specs/agt2';
import { MS_BENCHES_1 } from './specs/ms1';
import { MS_BENCHES_2 } from './specs/ms2';
import { SP_BENCHES_1 } from './specs/sp1';
import { SP_BENCHES_2 } from './specs/sp2';
import { NA_BENCHES_1 } from './specs/na1';
import { NA_BENCHES_2 } from './specs/na2';
import { OR_BENCHES_1 } from './specs/or1';
import { OR_BENCHES_2 } from './specs/or2';
import { MOD_BENCHES_1 } from './specs/mod1';
import { MOD_BENCHES_2 } from './specs/mod2';
import { EM_BENCHES_1 } from './specs/em1';
import { EM_BENCHES_2 } from './specs/em2';
import { THERMO_BENCHES_1 } from './specs/thermo1';
import { THERMO_BENCHES_2 } from './specs/thermo2';
import { SM_BENCHES_1 } from './specs/sm1';
import { SM_BENCHES_2 } from './specs/sm2';
import { OPT_BENCHES_1 } from './specs/opt1';
import { OPT_BENCHES_2 } from './specs/opt2';
import { SR_BENCHES_1 } from './specs/sr1';
import { SR_BENCHES_2 } from './specs/sr2';
import { AMP_BENCHES_1 } from './specs/amp1';
import { AMP_BENCHES_2 } from './specs/amp2';
import { NP_BENCHES_1 } from './specs/np1';
import { NP_BENCHES_2 } from './specs/np2';
import { CMP_BENCHES_1 } from './specs/cmp1';
import { CMP_BENCHES_2 } from './specs/cmp2';
import { PLA_BENCHES_1 } from './specs/pla1';
import { PLA_BENCHES_2 } from './specs/pla2';
import { QFT_BENCHES_1 } from './specs/qft1';
import { QFT_BENCHES_2 } from './specs/qft2';
import { QIN_BENCHES_1 } from './specs/qin1';
import { QIN_BENCHES_2 } from './specs/qin2';
import { PP_BENCHES_1 } from './specs/pp1';
import { PP_BENCHES_2 } from './specs/pp2';
import { CPH_BENCHES_1 } from './specs/cph1';
import { CPH_BENCHES_2 } from './specs/cph2';
import { AST_BENCHES_1 } from './specs/ast1';
import { AST_BENCHES_2 } from './specs/ast2';
import { COS_BENCHES_1 } from './specs/cos1';
import { COS_BENCHES_2 } from './specs/cos2';
import { GR_BENCHES_1 } from './specs/gr1';
import { GR_BENCHES_2 } from './specs/gr2';
import { APH_BENCHES_1 } from './specs/aph1';
import { APH_BENCHES_2 } from './specs/aph2';
import { GRP_BENCHES_1 } from './specs/grp1';
import { GRP_BENCHES_2 } from './specs/grp2';
import { GBIO_BENCHES_1 } from './specs/gbio1';
import { GBIO_BENCHES_2 } from './specs/gbio2';
import { CBIO_BENCHES_1 } from './specs/cbio1';
import { CBIO_BENCHES_2 } from './specs/cbio2';
import { DEV_BENCHES_1 } from './specs/dev1';
import { DEV_BENCHES_2 } from './specs/dev2';
import { IMM_BENCHES_1 } from './specs/imm1';
import { IMM_BENCHES_2 } from './specs/imm2';
import { STRB_BENCHES_1 } from './specs/strb1';
import { STRB_BENCHES_2 } from './specs/strb2';
import { SYNB_BENCHES_1 } from './specs/synb1';
import { SYNB_BENCHES_2 } from './specs/synb2';
import { HPHY_BENCHES_1 } from './specs/hphy1';
import { HPHY_BENCHES_2 } from './specs/hphy2';
import { EVO_BENCHES_1 } from './specs/evo1';
import { EVO_BENCHES_2 } from './specs/evo2';
import { ECO_BENCHES_1 } from './specs/eco1';
import { ECO_BENCHES_2 } from './specs/eco2';
import { ORGC_BENCHES_1 } from './specs/orgc1';
import { ORGC_BENCHES_2 } from './specs/orgc2';
import { PCHEM_BENCHES_1 } from './specs/pchem1';
import { ANCH_BENCHES_1 } from './specs/anch1';
import { PCHEM_BENCHES_2 } from './specs/pchem2';
import { ANCH_BENCHES_2 } from './specs/anch2';
import { INOR_BENCHES_1 } from './specs/inor1';
import { INOR_BENCHES_2 } from './specs/inor2';
import { BIOC_BENCHES_1 } from './specs/bioc1';
import { BIOC_BENCHES_2 } from './specs/bioc2';
import { BPHY_BENCHES_1 } from './specs/bphy1';
import { BPHY_BENCHES_2 } from './specs/bphy2';
import { COGN_BENCHES_1 } from './specs/cogn1';
import { COGN_BENCHES_2 } from './specs/cogn2';
import { MICRO_BENCHES_1 } from './specs/micro1';
import { MICRO_BENCHES_2 } from './specs/micro2';
import { GGEN_BENCHES_1 } from './specs/ggen1';
import { GGEN_BENCHES_2 } from './specs/ggen2';
import { MOLB_BENCHES_1 } from './specs/molb1';
import { MOLB_BENCHES_2 } from './specs/molb2';
import { makeBench } from './TopicBench';
import type { BenchSpec } from './types';

export const BENCH_SPECS: BenchSpec[] = [...BIO_BENCHES, ...CALC_BENCHES_1, ...CALC_BENCHES_2, ...CALC_BENCHES_3, ...STATS_BENCHES_1, ...STATS_BENCHES_2, ...BOT_BENCHES_1, ...BOT_BENCHES_2, ...PHIL_BENCHES_1, ...PHIL_BENCHES_2, ...LA_BENCHES_1, ...LA_BENCHES_2, ...MVC_BENCHES_1, ...MVC_BENCHES_2, ...DE_BENCHES_1, ...DE_BENCHES_2, ...CM_BENCHES_1, ...CM_BENCHES_2, ...QM_BENCHES_1, ...QM_BENCHES_2, ...NEURO_BENCHES_1, ...NEURO_BENCHES_2, ...CNS_BENCHES_1, ...CNS_BENCHES_2, ...PROG_BENCHES_1, ...PROG_BENCHES_2, ...SCI_BENCHES_1, ...SCI_BENCHES_2, ...ML_BENCHES_1, ...ML_BENCHES_2, ...RM_BENCHES_1, ...RM_BENCHES_2, ...WH_BENCHES_1, ...WH_BENCHES_2, ...HP_BENCHES_1, ...HP_BENCHES_2, ...PT_BENCHES_1, ...PT_BENCHES_2, ...FM_BENCHES_1, ...FM_BENCHES_2, ...AA_BENCHES_1, ...AA_BENCHES_2, ...NT_BENCHES_1, ...NT_BENCHES_2, ...TOP_BENCHES_1, ...TOP_BENCHES_2, ...DG_BENCHES_1, ...DG_BENCHES_2, ...RA_BENCHES_1, ...RA_BENCHES_2, ...CA_BENCHES_1, ...CA_BENCHES_2, ...MT_BENCHES_1, ...MT_BENCHES_2, ...FA_BENCHES_1, ...FA_BENCHES_2, ...DM_BENCHES_1, ...DM_BENCHES_2, ...AGT_BENCHES_1, ...AGT_BENCHES_2, ...MS_BENCHES_1, ...MS_BENCHES_2, ...SP_BENCHES_1, ...SP_BENCHES_2, ...NA_BENCHES_1, ...NA_BENCHES_2, ...OR_BENCHES_1, ...OR_BENCHES_2, ...MOD_BENCHES_1, ...MOD_BENCHES_2, ...EM_BENCHES_1, ...EM_BENCHES_2, ...THERMO_BENCHES_1, ...THERMO_BENCHES_2, ...SM_BENCHES_1, ...SM_BENCHES_2, ...OPT_BENCHES_1, ...OPT_BENCHES_2, ...SR_BENCHES_1, ...SR_BENCHES_2, ...AMP_BENCHES_1, ...AMP_BENCHES_2, ...NP_BENCHES_1, ...NP_BENCHES_2, ...CMP_BENCHES_1, ...CMP_BENCHES_2, ...PLA_BENCHES_1, ...PLA_BENCHES_2, ...QFT_BENCHES_1, ...QFT_BENCHES_2, ...QIN_BENCHES_1, ...QIN_BENCHES_2, ...PP_BENCHES_1, ...PP_BENCHES_2, ...CPH_BENCHES_1, ...CPH_BENCHES_2, ...AST_BENCHES_1, ...AST_BENCHES_2, ...COS_BENCHES_1, ...COS_BENCHES_2, ...GR_BENCHES_1, ...GR_BENCHES_2, ...APH_BENCHES_1, ...APH_BENCHES_2, ...GRP_BENCHES_1, ...GRP_BENCHES_2, ...GBIO_BENCHES_1, ...GBIO_BENCHES_2, ...CBIO_BENCHES_1, ...CBIO_BENCHES_2, ...MOLB_BENCHES_1, ...MOLB_BENCHES_2, ...GGEN_BENCHES_1, ...GGEN_BENCHES_2, ...DEV_BENCHES_1, ...DEV_BENCHES_2, ...MICRO_BENCHES_1, ...MICRO_BENCHES_2, ...IMM_BENCHES_1, ...IMM_BENCHES_2, ...STRB_BENCHES_1, ...STRB_BENCHES_2, ...SYNB_BENCHES_1, ...SYNB_BENCHES_2, ...HPHY_BENCHES_1, ...HPHY_BENCHES_2, ...EVO_BENCHES_1, ...EVO_BENCHES_2, ...ECO_BENCHES_1, ...ECO_BENCHES_2, ...ORGC_BENCHES_1, ...ORGC_BENCHES_2, ...PCHEM_BENCHES_1, ...PCHEM_BENCHES_2, ...ANCH_BENCHES_1, ...ANCH_BENCHES_2, ...INOR_BENCHES_1, ...INOR_BENCHES_2, ...BIOC_BENCHES_1, ...BIOC_BENCHES_2, ...BPHY_BENCHES_1, ...BPHY_BENCHES_2, ...COGN_BENCHES_1, ...COGN_BENCHES_2];

export const benchId = (nodeId: string) => `bench-${nodeId}`;

const DISC: Record<string, [Discipline, EmblemKey]> = { bio: ['Biology', 'microscope'], calc: ['Mathematics', 'curve'], stats: ['Statistics', 'bell'], bot: ['Botany', 'leaf'], phil: ['Philosophy', 'owl'], la: ['Mathematics', 'compass'], mvc: ['Mathematics', 'curve'], de: ['Mathematics', 'gear'], cm: ['Physics', 'scales'], qm: ['Physics', 'atom'], neuro: ['Biology', 'lattice'], cns: ['Biology', 'lattice'], prog: ['Computing', 'gear'], sci: ['Computing', 'gear'], ml: ['Computing', 'gear'], rm: ['Research', 'quill'], wh: ['History', 'book'], hp: ['Philosophy', 'owl'], pt: ['Mathematics', 'bell'], fm: ['Mathematics', 'compass'], aa: ['Mathematics', 'lattice'], nt: ['Mathematics', 'lattice'], top: ['Mathematics', 'lattice'], dg: ['Mathematics', 'compass'], ra: ['Mathematics', 'curve'], ca: ['Mathematics', 'curve'], mt: ['Mathematics', 'curve'], fa: ['Mathematics', 'compass'], dm: ['Mathematics', 'lattice'], agt: ['Mathematics', 'lattice'], ms: ['Statistics', 'bell'], sp: ['Mathematics', 'curve'], na: ['Mathematics', 'gear'], or: ['Mathematics', 'gear'], mod: ['Mathematics', 'gear'], em: ['Physics', 'atom'], thermo: ['Physics', 'atom'], sm: ['Physics', 'atom'], opt: ['Physics', 'microscope'], sr: ['Physics', 'atom'], amp: ['Physics', 'atom'], np: ['Physics', 'atom'], cmp: ['Physics', 'lattice'], pla: ['Physics', 'atom'], qft: ['Physics', 'atom'], qin: ['Physics', 'atom'], pp: ['Physics', 'atom'], cph: ['Physics', 'gear'], ast: ['Physics', 'compass'], cos: ['Physics', 'atom'], gr: ['Physics', 'atom'], aph: ['Physics', 'atom'], grp: ['Physics', 'atom'], gbio: ['Biology', 'microscope'], cbio: ['Biology', 'microscope'], molb: ['Biology', 'microscope'], ggen: ['Biology', 'microscope'], dev: ['Biology', 'microscope'], micro: ['Biology', 'microscope'], imm: ['Biology', 'microscope'], strb: ['Biology', 'lattice'], synb: ['Biology', 'gear'], hphy: ['Biology', 'helix'], evo: ['Biology', 'leaf'], eco: ['Biology', 'leaf'], orgc: ['Chemistry', 'flasks'], pchem: ['Chemistry', 'atom'], anch: ['Chemistry', 'flasks'], inor: ['Chemistry', 'lattice'], bioc: ['Chemistry', 'flasks'], bphy: ['Physics', 'atom'], cogn: ['Biology', 'lattice'] };

export const BENCH_SIMS: SimulationMeta[] = BENCH_SPECS.map((b) => {
  const [discipline, emblem] = DISC[b.id.split('-')[0]] ?? ['Biology', 'flasks'];
  const kinds = [...new Set(b.rounds.map((r) => r.kind))];
  return {
    id: benchId(b.id),
    title: b.title,
    discipline,
    emblem,
    summary: b.intro,
    researchQuestion: `Can you use the ideas of this topic with your hands: ${b.rounds.length} rounds (${kinds.join(', ')}).`,
    hypothesisPrompt: 'Predict which round will be hardest before you start.',
    independent: 'Your choices in each round.',
    dependent: 'Round scores and the bench medal.',
    controlled: 'The same cards and targets each play (cards reshuffle).',
    procedure: b.rounds.map((r) => r.prompt.split('\n')[0]),
    assumptions: ['A practice bench, not a model of a real experiment: it checks that you can sort, sequence, match and tune the ideas of this topic. Tune rounds use idealised textbook models.'],
    component: makeBench(b),
    handsOn: true,
  };
});

/** Node id → bench simulation id, for the seed. */
export const BENCH_LINKS: Record<string, string> = Object.fromEntries(BENCH_SPECS.map((b) => [b.id, benchId(b.id)]));
