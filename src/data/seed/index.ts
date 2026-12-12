import type { AppState, CurriculumNode, ID, MasteryCriteria, Subject } from '../../domain/types';
import { buildCourse } from '../build';
import { apBiology } from './apBiology';
import { apCalculusBC } from './apCalculusBC';
import { apStatistics } from './apStatistics';
import { botanics } from './botanics';
import { philosophy } from './philosophy';
import { linearAlgebra } from './linearAlgebra';
import { multivariableCalculus } from './multivariableCalculus';
import { differentialEquations } from './differentialEquations';
import { classicalMechanics } from './classicalMechanics';
import { quantumMechanics } from './quantumMechanics';
import { neuroscience } from './neuroscience';
import { computationalNeuroscience } from './computationalNeuroscience';
import { programmingFundamentals } from './programmingFundamentals';
import { scientificComputing } from './scientificComputing';
import { machineLearning } from './machineLearning';
import { researchMethodology } from './researchMethodology';
import { worldHistory } from './worldHistory';
import { historyOfPhilosophy } from './historyOfPhilosophy';
import { probabilityTheory } from './probabilityTheory';
import { foundationsOfMathematics } from './foundationsOfMathematics';
import { abstractAlgebra } from './abstractAlgebra';
import { numberTheory } from './numberTheory';
import { topology } from './topology';
import { differentialGeometry } from './differentialGeometry';
import { realAnalysis } from './realAnalysis';
import { complexAnalysis } from './complexAnalysis';
import { measureTheory } from './measureTheory';
import { functionalAnalysis } from './functionalAnalysis';
import { discreteMathematics } from './discreteMathematics';
import { advancedGraphTheory } from './advancedGraphTheory';
import { mathematicalStatistics } from './mathematicalStatistics';
import { stochasticProcesses } from './stochasticProcesses';
import { numericalAnalysis } from './numericalAnalysis';
import { optimization } from './optimization';
import { mathematicalModeling } from './mathematicalModeling';
import { electromagnetism } from './electromagnetism';
import { thermodynamics } from './thermodynamics';
import { statisticalMechanics } from './statisticalMechanics';
import { opticsPhotonics } from './opticsPhotonics';
import { specialRelativity } from './specialRelativity';
import { atomicMolecularPhysics } from './atomicMolecularPhysics';
import { nuclearParticlePhysics } from './nuclearParticlePhysics';
import { condensedMatterPhysics } from './condensedMatterPhysics';
import { plasmaPhysics } from './plasmaPhysics';
import { quantumFieldTheory } from './quantumFieldTheory';
import { quantumInformation } from './quantumInformation';
import { particlePhysics } from './particlePhysics';
import { computationalPhysics } from './computationalPhysics';
import { astronomy } from './astronomy';
import { cosmology } from './cosmology';
import { generalRelativity } from './generalRelativity';
import { astrophysics } from './astrophysics';
import { gravitationalPhysics } from './gravitationalPhysics';
import { generalBiology } from './generalBiology';
import { cellBiology } from './cellBiology';
import { developmentalBiology } from './developmentalBiology';
import { immunology } from './immunology';
import { structuralBiology } from './structuralBiology';
import { syntheticBiology } from './syntheticBiology';
import { humanPhysiology } from './humanPhysiology';
import { evolutionaryBiology } from './evolutionaryBiology';
import { ecology } from './ecology';
import { organicChemistry } from './organicChemistry';
import { physicalChemistry } from './physicalChemistry';
import { analyticalChemistry } from './analyticalChemistry';
import { inorganicChemistry } from './inorganicChemistry';
import { biochemistry } from './biochemistry';
import { biophysics } from './biophysics';
import { cognitiveNeuroscience } from './cognitiveNeuroscience';
import { microbiology } from './microbiology';
import { geneticsGenomics } from './geneticsGenomics';
import { molecularBiology } from './molecularBiology';
import { seedLessons } from './lessons';
import { seedQuestions } from './questions';
import { SIM_LINKS } from './links';
import { BENCH_LINKS } from '../../bench/registry';
import { noteLessons, noteQuestions } from './notes';
import { ENRICHMENTS } from './enrich';
import { migrateStatsFiveUnits } from './migrations';
import { applyEnrichment, BUILTIN_STAMPS, enrichmentQuestions } from './enrich/kit';

export const SCHEMA_VERSION = 1;
/** Bump whenever built-in lessons, questions or links are added. */
export const CONTENT_PACK = 77;

export const DEFAULT_MASTERY: MasteryCriteria = {
  minIndependent: 4,
  accuracy: 0.8,
  requireTransfer: true,
  retentionDays: 2,
  reviewIntervalDays: 21,
};

/** Builds a fresh application state from the seed curricula. */
export function createSeedState(): AppState {
  const subjects: Record<ID, Subject> = {};
  const nodes: Record<ID, CurriculumNode> = {};
  const order: ID[] = [];
  for (const spec of [apBiology, apCalculusBC, apStatistics, botanics, philosophy, linearAlgebra, multivariableCalculus, differentialEquations, classicalMechanics, quantumMechanics, neuroscience, computationalNeuroscience, programmingFundamentals, scientificComputing, machineLearning, researchMethodology, worldHistory, historyOfPhilosophy, probabilityTheory, foundationsOfMathematics, abstractAlgebra, numberTheory, topology, differentialGeometry, realAnalysis, complexAnalysis, measureTheory, functionalAnalysis, discreteMathematics, advancedGraphTheory, mathematicalStatistics, stochasticProcesses, numericalAnalysis, optimization, mathematicalModeling, electromagnetism, thermodynamics, statisticalMechanics, opticsPhotonics, specialRelativity, atomicMolecularPhysics, nuclearParticlePhysics, condensedMatterPhysics, plasmaPhysics, quantumFieldTheory, quantumInformation, particlePhysics, computationalPhysics, astronomy, cosmology, generalRelativity, astrophysics, gravitationalPhysics, generalBiology, cellBiology, molecularBiology, geneticsGenomics, developmentalBiology, microbiology, immunology, structuralBiology, syntheticBiology, humanPhysiology, evolutionaryBiology, ecology, organicChemistry, physicalChemistry, analyticalChemistry, inorganicChemistry, biochemistry, biophysics, cognitiveNeuroscience]) {
    const built = buildCourse(spec);
    subjects[built.subject.id] = built.subject;
    Object.assign(nodes, built.nodes);
    order.push(built.subject.id);
  }

  const allLessons = applyEnrichment([...seedLessons, ...noteLessons], ENRICHMENTS);
  const allQuestions = [...seedQuestions, ...noteQuestions, ...enrichmentQuestions(ENRICHMENTS)];
  const lessons = Object.fromEntries(allLessons.map((l) => [l.id, l]));
  const questions = Object.fromEntries(allQuestions.map((q) => [q.id, q]));

  // Attach question ids to the nodes they assess.
  for (const q of allQuestions) {
    for (const nid of q.nodeIds) {
      const n = nodes[nid];
      if (n && !n.questionIds.includes(q.id)) n.questionIds.push(q.id);
    }
  }

  for (const [nid, sims] of Object.entries(SIM_LINKS)) {
    const n = nodes[nid];
    if (n) n.simulationIds = [...new Set([...n.simulationIds, ...sims])];
  }
  // Each topic's own bench comes first in its Visual exploration tab.
  for (const [nid, bench] of Object.entries(BENCH_LINKS)) {
    const n = nodes[nid];
    if (n) n.simulationIds = [bench, ...n.simulationIds.filter((s) => s !== bench)];
  }
  for (const l of allLessons) {
    const n = nodes[l.nodeId];
    if (n && !n.lessonId) {
      n.lessonId = l.id;
      if (n.provenance === 'scope-reference') n.provenance = 'authored';
    }
  }

  return {
    schemaVersion: SCHEMA_VERSION,
    curriculum: { subjects, subjectOrder: order, nodes, drafts: [] },
    content: { lessons, questions, pack: CONTENT_PACK },
    progressData: { progress: {}, attempts: [], activity: [] },
    notes: {
      goals: [
        {
          id: 'goal-seed-1',
          title: 'Reach "Mastered" on the definition of the derivative',
          kind: 'milestone',
          subjectId: 'calc',
          notes: 'Work through the lesson, the guided activities and an independent assessment; return after two days for the retention check.',
          done: false,
          createdAt: '2026-12-01T00:00:00.000Z',
        },
      ],
      notebook: [],
      library: [],
      bookmarks: [],
    },
    settings: { mastery: { ...DEFAULT_MASTERY }, learnerName: 'Beril' },
  };
}

/** Topic codes renumbered in later packs: id → [old code, new code]. Applied only if the learner kept the old code. */
const CODE_RENAMES: Record<ID, [string, string]> = {
  'bio-u7-7-11': ['7.11', '7.12'],
  'bio-u7-7-12': ['7.12', '7.13'],
};

/**
 * Merges built-in content added since the learner's data was saved: new
 * topics, lessons, questions and simulation links. Never overwrites anything
 * that already exists, so the learner's own edits are kept.
 */
export function applySeedPack(
  state: AppState,
  seed: AppState = createSeedState(),
): { lessons: number; questions: number; topics: number; subjects: number; restructured: string[] } {
  const restructured: string[] = [];
  // Structural migrations run first, so the new units are not mistaken for new topics below.
  if (migrateStatsFiveUnits(state, seed))
    restructured.push('AP Statistics now follows the five-unit 2026–27 framework; every topic, note and result moved with it.');
  let lessons = 0;
  let questions = 0;
  let topics = 0;
  let subjects = 0;
  const nodes = state.curriculum.nodes;

  // Whole new built-in subjects (Botanics in pack 5, Philosophy in pack 6): copy the subject and
  // its entire tree, and append it after the subjects the learner already has.
  for (const sid of seed.curriculum.subjectOrder) {
    if (state.curriculum.subjects[sid]) continue;
    state.curriculum.subjects[sid] = structuredClone(seed.curriculum.subjects[sid]);
    state.curriculum.subjectOrder.push(sid);
    for (const sn of Object.values(seed.curriculum.nodes)) {
      if (sn.subjectId !== sid || nodes[sn.id]) continue;
      nodes[sn.id] = { ...structuredClone(sn), lessonId: undefined, questionIds: [] };
      if (sn.childIds.length === 0) topics++;
    }
    subjects++;
  }

  // New topics: add under their parent, right after the sibling they follow in the seed.
  for (const sn of Object.values(seed.curriculum.nodes)) {
    if (nodes[sn.id] || !sn.parentId || !nodes[sn.parentId]) continue;
    const parent = nodes[sn.parentId];
    const seedSiblings = seed.curriculum.nodes[sn.parentId]?.childIds ?? [];
    const before = seedSiblings.slice(0, seedSiblings.indexOf(sn.id)).reverse().find((id) => parent.childIds.includes(id));
    const at = before ? parent.childIds.indexOf(before) + 1 : 0;
    parent.childIds.splice(at, 0, sn.id);
    nodes[sn.id] = { ...structuredClone(sn), lessonId: undefined, questionIds: [], prerequisiteIds: sn.prerequisiteIds.filter((id) => nodes[id]) };
    topics++;
  }
  for (const [id, [from, to]] of Object.entries(CODE_RENAMES)) if (nodes[id]?.code === from) nodes[id].code = to;
  for (const l of Object.values(seed.content.lessons)) {
    const n = nodes[l.nodeId];
    const saved = state.content.lessons[l.id];
    // A built-in lesson the learner never edited is refreshed when the built-in version is newer.
    if (saved && BUILTIN_STAMPS.has(saved.updatedAt) && l.updatedAt > saved.updatedAt) {
      state.content.lessons[l.id] = structuredClone(l);
      lessons++;
      continue;
    }
    if (!n || saved) continue;
    if (n.lessonId && state.content.lessons[n.lessonId]) continue;
    state.content.lessons[l.id] = l;
    n.lessonId = l.id;
    lessons++;
  }
  for (const q of Object.values(seed.content.questions)) {
    if (state.content.questions[q.id]) continue;
    const targets = q.nodeIds.filter((id) => nodes[id]);
    if (!targets.length) continue;
    state.content.questions[q.id] = q;
    for (const id of targets) if (!nodes[id].questionIds.includes(q.id)) nodes[id].questionIds.push(q.id);
    questions++;
  }
  for (const sn of Object.values(seed.curriculum.nodes)) {
    const n = nodes[sn.id];
    if (!n) continue;
    for (const sim of sn.simulationIds) {
      if (n.simulationIds.includes(sim)) continue;
      // A topic's own bench leads its exploration tab, as it does in a fresh install.
      if (sim.startsWith('bench-')) n.simulationIds.unshift(sim);
      else n.simulationIds.push(sim);
    }
  }
  state.content.pack = CONTENT_PACK;
  return { lessons, questions, topics, subjects, restructured };
}
