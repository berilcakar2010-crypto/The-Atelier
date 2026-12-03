import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { HP_NOTES } from '../data/seed/notes/hpAll';
import { HP_ALL_REFS, hpTopicRefs } from '../data/seed/notes/hpRefs';
import { HP_ORDER_LOG, HP_YEAR_DIALS, HP_YEARS } from '../bench/specs/hp1';
import { BENCH_SPECS } from '../bench/registry';
import { COURSE_BY_ID } from '../catalog';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'hp' && n.childIds.length === 0);
const HEADINGS = ['Context', 'Central question', 'Key ideas', 'An argument', 'Primary texts', 'Objections and debates', 'Connections'];

describe('the History of Philosophy subject', () => {
  it('has 51 topics in twelve traditions, matching the catalog outline', () => {
    expect(topics.length).toBe(51);
    expect(HP_NOTES.length).toBe(51);
    expect(seed.curriculum.subjects.hp).toBeDefined();
    const outline = COURSE_BY_ID['history-of-philosophy'].outline;
    expect(outline).toHaveLength(12);
    expect(HP_NOTES.map((n) => n.title)).toEqual(outline.flatMap((u) => u.topics));
    expect(COURSE_BY_ID['history-of-philosophy'].subjectId).toBe('hp');
  });

  it('studies every topic under the same seven headings', () => {
    for (const n of HP_NOTES) for (const h of HEADINGS) expect(n.core, `${n.id}: ${h}`).toContain(`**${h}.**`);
  });

  it('cites SEP entries and the pages used to check dates', () => {
    for (const t of topics) {
      const refs = hpTopicRefs(t.id);
      expect(refs.some((r) => r.url?.startsWith('https://plato.stanford.edu/')), t.id).toBe(true);
      for (const ref of refs) expect(ref.url, t.id).toMatch(/^https:\/\//);
    }
    expect(HP_ALL_REFS.filter((r) => r.url?.includes('wikipedia.org')).length).toBeGreaterThanOrEqual(3);
  });

  it('asks six questions and two guided steps per topic', () => {
    for (const n of HP_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
      expect((n.qs ?? []).slice(3).map((q) => q.skill), n.id).toEqual(['concept', 'transfer', 'interpretation']);
    }
  });

  it('builds a lab game for every topic whose chronologies follow the checked birth years', () => {
    expect(BENCH_SPECS.filter((b) => b.id.startsWith('hp-')).length).toBe(51);
    expect(HP_ORDER_LOG.length).toBeGreaterThan(30);
    for (const [bench, names] of HP_ORDER_LOG) {
      const years = names.map((n) => HP_YEARS[n][0] as number);
      for (let i = 1; i < years.length; i++) expect(years[i], `${bench}: ${names[i]}`).toBeGreaterThan(years[i - 1]);
    }
    for (const d of HP_YEAR_DIALS) expect(Math.abs(HP_YEARS[d.name][d.which === 'born' ? 0 : 1] as number), d.bench).toBe(d.target);
  });
});
