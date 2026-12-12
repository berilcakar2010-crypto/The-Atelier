import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import type { Attempt } from '../domain/types';
import { acceptDraft, addNode, createsCycle, deleteNode, duplicateNode, isStudyNode, parseOutline, reparent, subjectNodesInOrder } from '../engine/curriculum';
import { checkNumeric, gradeObjective, parseNumber } from '../engine/grading';
import { evaluateAll, evaluateMastery } from '../engine/mastery';
import { evaluatePrerequisites, recommend } from '../engine/recommend';
import { exportSubject, importSubject, type SubjectBundle } from '../engine/transfer';
import { normalCdf, normalQuantile } from '../lib/stats';
import { kinetics } from '../sims/EnzymeKinetics';
import { riemann } from '../sims/RiemannSum';

const DAY = 86_400_000;

describe('seed data integrity', () => {
  const s = createSeedState();
  const nodes = s.curriculum.nodes;

  it('has the five built-in subjects', () => {
    expect(s.curriculum.subjectOrder).toEqual(['bio', 'calc', 'stats', 'bot', 'phil', 'la', 'mvc', 'de', 'cm', 'qm', 'neuro', 'cns', 'prog', 'sci', 'ml', 'rm', 'wh', 'hp', 'pt', 'fm', 'aa', 'nt', 'top', 'dg', 'ra', 'ca', 'mt', 'fa', 'dm', 'agt', 'ms', 'sp', 'na', 'or', 'mod', 'em', 'thermo', 'sm', 'opt', 'sr', 'amp', 'np', 'cmp', 'pla', 'qft', 'qin', 'pp', 'cph', 'ast', 'cos', 'gr', 'aph', 'grp', 'gbio', 'cbio', 'molb', 'ggen', 'dev', 'micro', 'imm', 'strb', 'synb', 'hphy', 'evo', 'eco', 'orgc', 'pchem', 'anch', 'inor', 'bioc', 'bphy', 'cogn']);
  });

  it('every prerequisite, child and parent reference resolves', () => {
    for (const n of Object.values(nodes)) {
      for (const p of n.prerequisiteIds) expect(nodes[p], `${n.id} → prereq ${p}`).toBeDefined();
      for (const c of n.childIds) expect(nodes[c]?.parentId, `${n.id} → child ${c}`).toBe(n.id);
      if (n.parentId) expect(nodes[n.parentId].childIds).toContain(n.id);
    }
  });

  it('the prerequisite graph is acyclic', () => {
    for (const n of Object.values(nodes)) for (const p of n.prerequisiteIds) expect(createsCycle(s.curriculum, p, n.id) && p === n.id).toBe(false);
    // Full DFS cycle check
    const state = new Map<string, number>();
    const visit = (id: string): void => {
      if (state.get(id) === 1) throw new Error(`cycle at ${id}`);
      if (state.get(id) === 2) return;
      state.set(id, 1);
      nodes[id].prerequisiteIds.forEach(visit);
      state.set(id, 2);
    };
    expect(() => Object.keys(nodes).forEach(visit)).not.toThrow();
  });

  it('lessons, connections and questions point at real nodes', () => {
    for (const l of Object.values(s.content.lessons)) {
      expect(nodes[l.nodeId]?.lessonId).toBe(l.id);
      for (const b of l.blocks) if (b.type === 'connection') for (const id of b.nodeIds) expect(nodes[id], `${l.id} connection ${id}`).toBeDefined();
    }
    for (const q of Object.values(s.content.questions)) {
      for (const id of q.nodeIds) expect(nodes[id]?.questionIds, `${q.id} → ${id}`).toContain(q.id);
      if (q.type === 'mcq') expect(q.options!.some((o) => o.id === q.correctOptionId)).toBe(true);
      if (q.type === 'explain') expect(q.rubric!.length).toBeGreaterThan(0);
    }
  });

  it('guided choice steps have a valid correct option', () => {
    for (const l of Object.values(s.content.lessons))
      for (const g of l.guided)
        for (const st of g.steps) if (st.check.kind === 'choice') expect(st.check.options.some((o) => o.id === (st.check as { correctId: string }).correctId)).toBe(true);
  });
});

describe('numeric answers in the seed bank are mathematically correct', () => {
  const q = createSeedState().content.questions;
  it('derivative and Riemann items', () => {
    const f = (x: number) => x * x - 4 * x;
    expect(Math.abs((f(5 + 1e-6) - f(5)) / 1e-6 - q['q-der-2'].answer!)).toBeLessThan(1e-4);
    expect(riemann((x) => x ** 3, 0, 2, 2, 'right')).toBeCloseTo(q['q-rs-1'].answer!, 10);
    expect(riemann((x) => 4 - x * x, 0, 2, 2, 'mid')).toBeCloseTo(q['q-rs-3'].answer!, 10);
  });
  it('statistics items', () => {
    expect(12 / Math.sqrt(36)).toBe(q['q-clt-2'].answer);
    expect(Math.abs(normalCdf(-1.5) - q['q-clt-3'].answer!)).toBeLessThan(q['q-clt-3'].tolerance!);
    expect(Math.abs(1.96 * Math.sqrt((0.3 * 0.7) / 100) - q['q-ci-1'].answer!)).toBeLessThan(q['q-ci-1'].tolerance!);
  });
  it('enzyme item', () => {
    expect((120 * 15) / (5 + 15)).toBe(q['q-enz-2'].answer);
  });
});

describe('Riemann sums', () => {
  it('match the worked example for x² on [0,2], n = 4', () => {
    const f = (x: number) => x * x;
    expect(riemann(f, 0, 2, 4, 'left')).toBeCloseTo(1.75);
    expect(riemann(f, 0, 2, 4, 'right')).toBeCloseTo(3.75);
    expect(riemann(f, 0, 2, 4, 'mid')).toBeCloseTo(2.625);
    expect(riemann(f, 0, 2, 4, 'trap')).toBeCloseTo(2.75);
  });
  it('left error roughly halves and midpoint error roughly quarters when n doubles', () => {
    const f = Math.exp;
    const I = Math.exp(1) - 1;
    const e = (n: number, m: 'left' | 'mid') => Math.abs(riemann(f, 0, 1, n, m) - I);
    expect(e(64, 'left') / e(128, 'left')).toBeCloseTo(2, 1);
    expect(e(64, 'mid') / e(128, 'mid')).toBeCloseTo(4, 1);
  });
});

describe('enzyme model', () => {
  it('gives Vmax/2 at [S] = Km and raises apparent Km with competitive inhibitor', () => {
    const k = kinetics({ enzyme: 1, km: 2, temp: 37, ph: 7.2, compI: 0, nonI: 0 });
    expect(k.rate(2)).toBeCloseTo(k.vmax / 2);
    const ki = kinetics({ enzyme: 1, km: 2, temp: 37, ph: 7.2, compI: 1, nonI: 0 });
    expect(ki.vmax).toBeCloseTo(k.vmax);
    expect(ki.kmApp).toBeCloseTo(4);
    const kn = kinetics({ enzyme: 1, km: 2, temp: 37, ph: 7.2, compI: 0, nonI: 2 });
    expect(kn.vmax).toBeCloseTo(k.vmax / 2);
    expect(kn.kmApp).toBeCloseTo(2);
  });
});

describe('statistics helpers', () => {
  it('normal CDF and quantile are inverse and accurate', () => {
    expect(normalCdf(1.96)).toBeCloseTo(0.975, 3);
    expect(normalQuantile(0.975)).toBeCloseTo(1.96, 2);
    expect(normalCdf(2)).toBeCloseTo(0.97725, 4);
  });
});

describe('grading', () => {
  it('parses numbers, fractions and percentages', () => {
    expect(parseNumber('1/4')).toBe(0.25);
    expect(parseNumber('−0,25')).toBe(-0.25);
    expect(parseNumber('25%')).toBe(0.25);
    expect(parseNumber('abc')).toBeNull();
    expect(checkNumeric('0.0670', 0.0668, 0.002)).toBe(true);
    expect(checkNumeric('0.08', 0.0668, 0.002)).toBe(false);
  });
  it('grades MCQ', () => {
    const q = createSeedState().content.questions['q-der-1'];
    expect(gradeObjective(q, 'a').correct).toBe(true);
    expect(gradeObjective(q, 'b').correct).toBe(false);
  });
});

describe('curriculum operations', () => {
  it('add, duplicate, move and delete keep the tree consistent', () => {
    const s = createSeedState();
    const c = s.curriculum;
    const unit = c.nodes['calc-u2'];
    const id = addNode(c, 'calc', unit.id, 'My topic');
    expect(c.nodes[id].kind).toBe('chapter');
    expect(unit.childIds).toContain(id);
    const dup = duplicateNode(c, 'calc-u6')!;
    expect(c.nodes[dup].childIds.length).toBe(c.nodes['calc-u6'].childIds.length);
    expect(c.nodes[dup].childIds[0]).not.toBe(c.nodes['calc-u6'].childIds[0]);
    reparent(c, id, 'calc-u3');
    expect(c.nodes['calc-u3'].childIds).toContain(id);
    expect(unit.childIds).not.toContain(id);
    expect(() => reparent(c, 'calc-u3', id)).toThrow();
    deleteNode(c, 'calc-u2-derivative');
    expect(c.nodes['calc-u2-derivative']).toBeUndefined();
    for (const n of Object.values(c.nodes)) expect(n.prerequisiteIds).not.toContain('calc-u2-derivative');
  });
  it('refuses prerequisite cycles', () => {
    const c = createSeedState().curriculum;
    expect(createsCycle(c, 'calc-u1', 'calc-u6')).toBe(true); // u6 already depends on u1
    expect(createsCycle(c, 'calc-u6', 'calc-u1')).toBe(false);
  });
  it('parses an indented outline into a draft and accepts it', () => {
    const roots = parseOutline('Neurons\n  Resting potential\n  Action potential\nSynapses', 'unit');
    expect(roots.map((r) => r.title)).toEqual(['Neurons', 'Synapses']);
    expect(roots[0].children.map((r) => r.kind)).toEqual(['chapter', 'chapter']);
    const s = createSeedState();
    const ids = acceptDraft(s.curriculum, { id: 'd', subjectId: 'calc', parentId: 'calc-c', source: 'outline', createdAt: '', roots, note: '' });
    expect(ids).toHaveLength(4);
    expect(s.curriculum.nodes[ids[3]].prerequisiteIds).toContain(ids[0]); // Synapses after Neurons
  });
  it('round-trips a subject export without touching the original', () => {
    const s = createSeedState();
    const before = Object.keys(s.curriculum.nodes).length;
    const exp = exportSubject(s, 'stats');
    const newId = importSubject(s, exp.data as SubjectBundle);
    expect(newId).not.toBe('stats');
    const imported = subjectNodesInOrder(s.curriculum, newId);
    expect(imported.length).toBe(subjectNodesInOrder(s.curriculum, 'stats').length);
    expect(Object.keys(s.curriculum.nodes).length).toBe(before + imported.length);
    const clt = imported.find((n) => n.title === 'The Central Limit Theorem')!;
    expect(s.content.lessons[clt.lessonId!].nodeId).toBe(clt.id);
  });
});

describe('mastery engine', () => {
  const base = createSeedState();
  const node = base.curriculum.nodes['calc-u2-derivative'];
  const mk = (qid: string, correct: boolean, at: number, mode: Attempt['mode'] = 'independent'): Attempt => ({ id: qid + at, questionId: qid, nodeId: node.id, at: new Date(at).toISOString(), mode, score: correct ? 1 : 0, correct, response: '', selfAssessed: false });
  const qs = base.content.questions;
  const crit = base.settings.mastery;
  const now = Date.now();

  it('is not started with no evidence', () => {
    expect(evaluateMastery(node, undefined, [], qs, crit, true, now).state).toBe('not-started');
  });
  it('reading the lesson is not mastery', () => {
    const r = evaluateMastery(node, { nodeId: node.id, guidedCompleted: [], lessonCompletedAt: new Date().toISOString(), theoryOpenedAt: new Date().toISOString() }, [], qs, crit, true, now);
    expect(r.state).toBe('learning');
  });
  it('guided attempts give practicing but never mastery', () => {
    const atts = node.questionIds.map((q) => mk(q, true, now - 5 * DAY, 'guided'));
    expect(evaluateMastery(node, { nodeId: node.id, guidedCompleted: [], theoryOpenedAt: 'x' }, atts, qs, crit, true, now).state).toBe('practicing');
  });
  it('competence today gives under review; a correct retention attempt later gives mastered', () => {
    const prog = { nodeId: node.id, guidedCompleted: [], theoryOpenedAt: 'x' };
    const first = node.questionIds.map((q) => mk(q, true, now - 3 * DAY));
    expect(evaluateMastery(node, prog, first.map((a) => ({ ...a, at: new Date(now).toISOString() })), qs, crit, true, now).state).toBe('under-review');
    const later = [...first, mk(node.questionIds[0], true, now)];
    expect(evaluateMastery(node, prog, later, qs, crit, true, now).state).toBe('mastered');
  });
  it('mastery lapses to review after the review interval', () => {
    const prog = { nodeId: node.id, guidedCompleted: [], theoryOpenedAt: 'x' };
    const old = [...node.questionIds.map((q) => mk(q, true, now - 60 * DAY)), mk(node.questionIds[0], true, now - 50 * DAY)];
    expect(evaluateMastery(node, prog, old, qs, crit, true, now).state).toBe('under-review');
  });
  it('a manual override wins and is flagged', () => {
    const r = evaluateMastery(node, { nodeId: node.id, guidedCompleted: [], override: { state: 'mastered', note: 'exam', at: '' } }, [], qs, crit, true, now);
    expect(r.state).toBe('mastered');
    expect(r.overridden).toBe(true);
  });
});

describe('recommendations & prerequisites', () => {
  it('lists unsatisfied prerequisites and a preparation pathway, and respects waivers', () => {
    const s = createSeedState();
    const reports = evaluateAll(s);
    const ev = evaluatePrerequisites(s, reports, 'calc-u2-derivative');
    expect(ev.direct.some((d) => d.node.id === 'calc-u1' && !d.satisfied)).toBe(true);
    s.progressData.progress['calc-u1'] = { nodeId: 'calc-u1', guidedCompleted: [], prerequisiteWaived: true };
    const ev2 = evaluatePrerequisites(s, evaluateAll(s), 'calc-u2-derivative');
    expect(ev2.direct.find((d) => d.node.id === 'calc-u1')!.satisfied).toBe(true);
  });
  it('recommends something for a fresh learner', () => {
    const s = createSeedState();
    const recs = recommend(s, evaluateAll(s));
    expect(recs.length).toBeGreaterThan(0);
    expect(recs.every((r) => s.curriculum.nodes[r.nodeId])).toBe(true);
  });
  it('topic counts are plausible', () => {
    const s = createSeedState();
    const topics = Object.values(s.curriculum.nodes).filter(isStudyNode);
    expect(topics.length).toBeGreaterThan(200);
  });
});
