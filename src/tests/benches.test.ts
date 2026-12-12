import { describe, expect, it } from 'vitest';
import { applySeedPack, createSeedState } from '../data/seed';
import { evaluateMastery } from '../engine/mastery';
import { BENCH_SPECS, benchId } from '../bench/registry';
import { orderScore, pickScore } from '../bench/TopicBench';
import { scoreByError } from '../practicals/kit';
import { SIM_BY_ID } from '../sims/registry';
import type { Attempt, AppState } from '../domain/types';

const DAY = 86_400_000;
const seed = createSeedState();
const nodes = seed.curriculum.nodes;

/** Subjects whose topics have all been brought up to the full standard. */
const COMPLETE = ['bio', 'calc', 'stats', 'bot', 'phil', 'la', 'mvc', 'de', 'cm', 'qm', 'neuro', 'cns', 'prog', 'sci', 'ml', 'rm', 'wh', 'hp', 'pt', 'fm', 'aa', 'nt', 'top', 'dg', 'ra', 'ca', 'mt', 'fa', 'dm', 'agt', 'ms', 'sp', 'na', 'or', 'mod', 'em', 'thermo', 'sm', 'opt', 'sr', 'amp', 'np', 'cmp', 'pla', 'qft', 'qin', 'pp', 'cph', 'ast', 'cos', 'gr', 'aph', 'grp', 'gbio', 'cbio', 'molb', 'ggen', 'dev', 'micro', 'imm', 'strb', 'synb', 'hphy', 'evo', 'eco', 'orgc', 'pchem', 'anch', 'inor', 'bioc', 'bphy', 'cogn'];
const leaves = Object.values(nodes).filter((n) => n.childIds.length === 0 && n.parentId && COMPLETE.some((p) => n.id.startsWith(`${p}-`)));

describe('every topic is complete and masterable', () => {
  it('finds the topics', () => {
    expect(leaves.length).toBeGreaterThan(60);
  });

  it.each(leaves.map((n) => [n.id, n] as const))('%s has a bench, a lesson, 4+ questions and a transfer item', (_, n) => {
    expect(n.simulationIds[0]).toBe(benchId(n.id));
    expect(SIM_BY_ID[benchId(n.id)]).toBeDefined();
    expect(n.lessonId && seed.content.lessons[n.lessonId]).toBeTruthy();
    const qs = n.questionIds.map((id) => seed.content.questions[id]);
    expect(qs.every(Boolean)).toBe(true);
    expect(qs.length).toBeGreaterThanOrEqual(4);
    expect(qs.some((q) => q.skill === 'transfer' || q.skill === 'interpretation')).toBe(true);
  });

  it('a learner who studies, answers well and comes back later reaches Mastered on every topic', () => {
    const now = Date.now();
    for (const n of leaves) {
      const mk = (qid: string, at: number): Attempt => ({ id: qid + at, questionId: qid, nodeId: n.id, at: new Date(at).toISOString(), mode: 'independent', score: 1, correct: true, response: '', selfAssessed: false });
      const atts = [...n.questionIds.map((q) => mk(q, now - 3 * DAY)), mk(n.questionIds[0], now)];
      const r = evaluateMastery(n, { nodeId: n.id, guidedCompleted: [], theoryOpenedAt: 'x' }, atts, seed.content.questions, seed.settings.mastery, true, now);
      expect(r.state, n.id).toBe('mastered');
      // Mastery takes the full four questions, not fewer.
      expect(r.criteria[1].label).toContain('at least 4');
    }
  });

  it('mastery is not given for answering only two questions', () => {
    const now = Date.now();
    for (const n of leaves) {
      const mk = (qid: string, at: number): Attempt => ({ id: qid + at, questionId: qid, nodeId: n.id, at: new Date(at).toISOString(), mode: 'independent', score: 1, correct: true, response: '', selfAssessed: false });
      const two = n.questionIds.slice(0, 2);
      const atts = [...two.map((q) => mk(q, now - 3 * DAY)), mk(two[0], now)];
      const r = evaluateMastery(n, { nodeId: n.id, guidedCompleted: [], theoryOpenedAt: 'x' }, atts, seed.content.questions, seed.settings.mastery, true, now);
      expect(r.state, n.id).not.toBe('mastered');
    }
  });
});

describe('bench specs are playable', () => {
  it('has one bench per topic, each attached to a real leaf topic', () => {
    const ids = BENCH_SPECS.map((b) => b.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) {
      expect(nodes[id], id).toBeDefined();
      expect(nodes[id].childIds.length, id).toBe(0);
    }
  });

  for (const b of BENCH_SPECS) {
    it(`${b.id}: rounds are well formed and winnable`, () => {
      expect(b.rounds.length).toBeGreaterThanOrEqual(2);
      for (const r of b.rounds) {
        expect(r.prompt.length).toBeGreaterThan(5);
        expect(r.why.length).toBeGreaterThan(10);
        switch (r.kind) {
          case 'sort': {
            expect(r.bins.length).toBeGreaterThanOrEqual(2);
            expect(r.items.length).toBeGreaterThanOrEqual(4);
            for (const [, bin] of r.items) expect(bin >= 0 && bin < r.bins.length).toBe(true);
            // Every bin gets at least one card, so no bin is a decoy.
            for (let k = 0; k < r.bins.length; k++) expect(r.items.some(([, bin]) => bin === k), `${b.id} bin ${k}`).toBe(true);
            expect(new Set(r.items.map(([t]) => t)).size).toBe(r.items.length);
            break;
          }
          case 'order':
            expect(r.steps.length).toBeGreaterThanOrEqual(3);
            expect(new Set(r.steps).size).toBe(r.steps.length);
            expect(orderScore(r.steps.map((_, i) => i))).toBe(1);
            break;
          case 'match':
            expect(r.pairs.length).toBeGreaterThanOrEqual(3);
            expect(new Set(r.pairs.map(([a]) => a)).size).toBe(r.pairs.length);
            expect(new Set(r.pairs.map(([, z]) => z)).size).toBe(r.pairs.length);
            break;
          case 'pick': {
            const right = new Set(r.options.flatMap(([, ok], i) => (ok ? [i] : [])));
            expect(right.size).toBeGreaterThanOrEqual(1);
            expect(right.size).toBeLessThan(r.options.length);
            expect(pickScore(r.options, right)).toBe(1);
            break;
          }
          case 'tune': {
            const c = r.control;
            expect(c.min).toBeLessThan(c.max);
            expect(c.start >= c.min && c.start <= c.max).toBe(true);
            let best = Infinity;
            for (let v = c.min; v <= c.max + c.step / 2; v += c.step) {
              const got = r.value(v);
              expect(Number.isFinite(got), `${b.id} value(${v})`).toBe(true);
              best = Math.min(best, Math.abs(got - r.target));
              expect(typeof r.reveal(v)).toBe('string');
              if (r.plot) for (const s of r.plot.series(v)) expect(s.length).toBeGreaterThan(1);
            }
            // A perfect score must be reachable on the slider, and the start must not already win.
            expect(scoreByError(best, r.tolerance), `${b.id} best error ${best}`).toBeGreaterThanOrEqual(0.9);
            expect(scoreByError(r.value(c.start) - r.target, r.tolerance), `${b.id} start`).toBeLessThan(0.9);
            break;
          }
        }
      }
    });
  }
});

describe('new topics reach existing learners', () => {
  it('adds Extinction to an old save after Speciation and renumbers the topics after it', () => {
    const old: AppState = structuredClone(seed);
    const unit = old.curriculum.nodes['bio-u7-extinction'].parentId!;
    delete old.curriculum.nodes['bio-u7-extinction'];
    old.curriculum.nodes[unit].childIds = old.curriculum.nodes[unit].childIds.filter((id) => id !== 'bio-u7-extinction');
    old.curriculum.nodes['bio-u7-7-11'].code = '7.11';
    old.curriculum.nodes['bio-u7-7-12'].code = '7.12';
    for (const q of Object.keys(old.content.questions)) if (q.startsWith('q-bio-u7-extinction')) delete old.content.questions[q];
    delete old.content.lessons['lesson-bio-u7-extinction'];

    const added = applySeedPack(old);
    expect(added.topics).toBe(1);
    const kids = old.curriculum.nodes[unit].childIds;
    expect(kids.indexOf('bio-u7-extinction')).toBe(kids.indexOf('bio-u7-7-10') + 1);
    expect(old.curriculum.nodes['bio-u7-7-11'].code).toBe('7.12');
    expect(old.curriculum.nodes['bio-u7-7-12'].code).toBe('7.13');
    const ext = old.curriculum.nodes['bio-u7-extinction'];
    expect(ext.lessonId).toBe('lesson-bio-u7-extinction');
    expect(ext.questionIds.length).toBeGreaterThanOrEqual(4);
    expect(ext.simulationIds[0]).toBe(benchId('bio-u7-extinction'));
  });

  it('keeps a learner’s own renumbering', () => {
    const old: AppState = structuredClone(seed);
    old.curriculum.nodes['bio-u7-7-11'].code = 'my code';
    applySeedPack(old);
    expect(old.curriculum.nodes['bio-u7-7-11'].code).toBe('my code');
  });

  it('puts a bench first for an old save that lacked it', () => {
    const old: AppState = structuredClone(seed);
    const n = old.curriculum.nodes['bio-u1-1-1'];
    n.simulationIds = n.simulationIds.filter((s) => !s.startsWith('bench-'));
    applySeedPack(old);
    expect(n.simulationIds[0]).toBe(benchId('bio-u1-1-1'));
  });
});

describe('linear algebra and multivariable calculus bench text', () => {
  it('contains only maths that KaTeX can parse', async () => {
    const katex = (await import('katex')).default;
    const bad: string[] = [];
    const re = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
    for (const b of BENCH_SPECS.filter((s) => s.id.startsWith('la-') || s.id.startsWith('mvc-') || s.id.startsWith('de-') || s.id.startsWith('cm-') || s.id.startsWith('qm-') || s.id.startsWith('neuro-') || s.id.startsWith('cns-') || s.id.startsWith('prog-') || s.id.startsWith('sci-') || s.id.startsWith('ml-') || s.id.startsWith('rm-') || s.id.startsWith('wh-') || s.id.startsWith('hp-') || s.id.startsWith('pt-') || s.id.startsWith('fm-') || s.id.startsWith('aa-') || s.id.startsWith('nt-') || s.id.startsWith('top-') || s.id.startsWith('dg-') || s.id.startsWith('ra-') || s.id.startsWith('ca-') || s.id.startsWith('mt-') || s.id.startsWith('fa-') || s.id.startsWith('dm-') || s.id.startsWith('agt-') || s.id.startsWith('ms-') || s.id.startsWith('sp-') || s.id.startsWith('na-') || s.id.startsWith('or-') || s.id.startsWith('mod-') || s.id.startsWith('em-') || s.id.startsWith('sr-') || s.id.startsWith('amp-') || s.id.startsWith('np-') || s.id.startsWith('cmp-') || s.id.startsWith('pla-') || s.id.startsWith('qft-') || s.id.startsWith('qin-') || s.id.startsWith('pp-') || s.id.startsWith('cph-') || s.id.startsWith('ast-') || s.id.startsWith('cos-') || s.id.startsWith('gr-') || s.id.startsWith('aph-') || s.id.startsWith('grp-') || s.id.startsWith('gbio-') || s.id.startsWith('cbio-') || s.id.startsWith('molb-') || s.id.startsWith('ggen-') || s.id.startsWith('dev-') || s.id.startsWith('micro-') || s.id.startsWith('imm-') || s.id.startsWith('strb-') || s.id.startsWith('synb-') || s.id.startsWith('hphy-') || s.id.startsWith('evo-') || s.id.startsWith('eco-') || s.id.startsWith('orgc-') || s.id.startsWith('pchem-'))) {
      const texts: string[] = [];
      for (const r of b.rounds) {
        texts.push(r.prompt, r.why);
        if (r.kind === 'sort') texts.push(...r.bins, ...r.items.map(([t]) => t));
        if (r.kind === 'order') texts.push(...r.steps);
        if (r.kind === 'match') texts.push(...r.pairs.flat());
        if (r.kind === 'pick') texts.push(...r.options.map(([t]) => t));
      }
      for (const t of texts) {
        expect((t.match(/\$/g) ?? []).length % 2, `${b.id}: ${t}`).toBe(0);
        let m: RegExpExecArray | null;
        while ((m = re.exec(t))) {
          try {
            katex.renderToString(m[1] ?? m[2], { throwOnError: true });
          } catch (e) {
            bad.push(`${b.id}: ${m[1] ?? m[2]} (${(e as Error).message})`);
          }
        }
      }
    }
    expect(bad).toEqual([]);
  });
});
