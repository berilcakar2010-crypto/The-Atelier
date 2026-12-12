import { describe, expect, it } from 'vitest';
import katex from 'katex';
import { applySeedPack, createSeedState } from '../data/seed';
import { ENRICHMENTS } from '../data/seed/enrich';
import { BUILTIN_STAMPS, ENRICHED_AT } from '../data/seed/enrich/kit';
import { isStudyNode } from '../engine/curriculum';

const seed = createSeedState();
const ENRICHED_SUBJECTS = ['bio', 'calc', 'stats', 'bot', 'phil', 'la', 'mvc', 'de', 'cm', 'qm', 'neuro', 'cns', 'prog', 'sci', 'ml', 'rm', 'wh', 'hp', 'pt', 'fm', 'aa', 'nt', 'top', 'dg', 'ra', 'ca', 'mt', 'fa', 'dm', 'agt', 'ms', 'sp', 'na', 'or', 'mod', 'em', 'thermo', 'sm', 'opt', 'sr', 'amp', 'np', 'cmp', 'pla', 'qft', 'qin', 'pp', 'cph', 'ast', 'cos', 'gr', 'aph', 'grp', 'gbio', 'cbio', 'molb', 'ggen', 'dev', 'micro', 'imm', 'strb', 'synb', 'hphy', 'evo', 'eco', 'orgc', 'pchem', 'anch', 'inor', 'bioc', 'bphy', 'cogn'];

describe('every topic has the full set of parts needed to master it', () => {
  for (const sid of ENRICHED_SUBJECTS) {
    it(sid, () => {
      const nodes = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === sid && isStudyNode(n));
      expect(nodes.length).toBeGreaterThan(0);
      for (const n of nodes) {
        const l = seed.content.lessons[n.lessonId!];
        expect(l, n.id).toBeDefined();
        const types = new Set(l.blocks.map((b) => b.type));
        for (const t of ['definition', 'example', 'misconception', 'advanced'] as const) expect(types.has(t), `${n.id} ${t}`).toBe(true);
        const steps = l.guided.reduce((s, g) => s + g.steps.length, 0);
        expect(steps, n.id).toBeGreaterThanOrEqual(2);
        const qs = n.questionIds.map((id) => seed.content.questions[id]);
        expect(qs.length, n.id).toBeGreaterThanOrEqual(6);
        expect(qs.some((q) => q.skill === 'transfer' || q.skill === 'interpretation'), n.id).toBe(true);
      }
    });
  }
});

function allStrings(v: unknown, acc: string[] = []): string[] {
  if (typeof v === 'string') acc.push(v);
  else if (Array.isArray(v)) v.forEach((x) => allStrings(x, acc));
  else if (v && typeof v === 'object') Object.values(v).forEach((x) => allStrings(x, acc));
  return acc;
}

describe('enrichment data', () => {
  it('contains only maths that KaTeX can parse, with balanced dollar signs', () => {
    const bad: string[] = [];
    for (const s of allStrings(ENRICHMENTS)) {
      if ((s.replace(/\\\$/g, '').match(/\$/g) ?? []).length % 2) bad.push(`odd $: ${s.slice(0, 60)}`);
      const re = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
      let m: RegExpExecArray | null;
      while ((m = re.exec(s))) {
        try { katex.renderToString(m[1] ?? m[2], { throwOnError: true, strict: 'ignore' }); } catch (e) { bad.push(`${m[1] ?? m[2]} → ${(e as Error).message.slice(0, 80)}`); }
      }
    }
    expect(bad).toEqual([]);
  });
  it('targets real topics only', () => {
    for (const id of Object.keys(ENRICHMENTS)) expect(seed.curriculum.nodes[id], id).toBeDefined();
  });
  it('gives every guided choice a valid answer and every numeric step a value', () => {
    for (const l of Object.values(seed.content.lessons)) {
      for (const g of l.guided) for (const s of g.steps) {
        if (s.check.kind === 'choice') expect(s.check.options.some((o) => o.id === (s.check as { correctId: string }).correctId), l.id).toBe(true);
        if (s.check.kind === 'numeric') expect(Number.isFinite(s.check.value), l.id).toBe(true);
      }
    }
  });
  it('adds questions with unique ids that point at their topic', () => {
    for (const [id, e] of Object.entries(ENRICHMENTS)) {
      (e.qs ?? []).forEach((_, i) => {
        const q = seed.content.questions[`q-${id}-e${i + 1}`];
        expect(q, `${id} e${i + 1}`).toBeDefined();
        expect(seed.curriculum.nodes[id].questionIds).toContain(q.id);
      });
    }
  });
});

describe('a learner who saved before the enrichment', () => {
  it('gets refreshed built-in lessons but keeps lessons they edited', () => {
    const old = structuredClone(seed);
    const [a, b] = ['bio-u5-5-1', 'bio-u8-8-7'].map((id) => old.content.lessons[old.curriculum.nodes[id].lessonId!]);
    const stamp = [...BUILTIN_STAMPS][0];
    a.blocks = a.blocks.filter((x) => x.type !== 'advanced');
    a.updatedAt = stamp;
    b.blocks = [{ type: 'text', md: 'my own lesson' }];
    b.updatedAt = '2026-12-01T09:00:00.000Z';
    for (const id of Object.keys(old.content.questions)) if (/-e\d+$/.test(id)) delete old.content.questions[id];
    for (const n of Object.values(old.curriculum.nodes)) n.questionIds = n.questionIds.filter((id) => !/-e\d+$/.test(id));
    old.content.pack = 7;

    const added = applySeedPack(old);
    expect(added.lessons).toBeGreaterThanOrEqual(1);
    expect(a.blocks.some((x) => x.type === 'advanced')).toBe(false); // the old object is replaced, not mutated
    const fresh = old.content.lessons[a.id];
    expect(fresh.updatedAt).toBe(ENRICHED_AT);
    expect(fresh.blocks.some((x) => x.type === 'advanced')).toBe(true);
    expect(old.content.lessons[b.id].blocks).toEqual([{ type: 'text', md: 'my own lesson' }]);
    expect(old.curriculum.nodes['bio-u5-5-1'].questionIds).toContain('q-bio-u5-5-1-e1');
  });
});
