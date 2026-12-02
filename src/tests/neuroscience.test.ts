import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { NEURO_SAFETY } from '../data/seed/notes/neuroB';
import { neuroTopicRefs } from '../data/seed/notes/neuroRefs';
import { nernst } from '../bench/specs/neuro1';
import { dprime, normCdf, zOf } from '../bench/specs/neuro2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'neuro' && n.childIds.length === 0);
/** Topics that discuss drugs, toxins or treatments. */
const SAFETY_TOPICS = ['neuro-u3-3-4', 'neuro-u4-4-4', 'neuro-u5-5-3'];

describe('the Neuroscience subject', () => {
  it('has 33 topics in eight units', () => {
    expect(topics.length).toBe(33);
    expect(seed.curriculum.subjects.neuro).toBeDefined();
  });

  it('puts the safety notice first on every topic about drugs, toxins or treatments', () => {
    for (const id of SAFETY_TOPICS) {
      const lesson = seed.content.lessons[seed.curriculum.nodes[id].lessonId!];
      expect(lesson.blocks[0].type, id).toBe('safety');
      expect(lesson.blocks[0].type === 'safety' && lesson.blocks[0].md, id).toBe(NEURO_SAFETY);
    }
  });

  it('says in the safety notice that it is not medical advice and where to get help', () => {
    expect(NEURO_SAFETY).toMatch(/not medical advice/i);
    expect(NEURO_SAFETY).toMatch(/doctor or pharmacist/i);
    expect(NEURO_SAFETY).toMatch(/112/);
    expect(NEURO_SAFETY).toMatch(/114/);
  });

  it('gives every topic the textbook section and at least one checked source', () => {
    for (const t of topics) {
      const refs = neuroTopicRefs(t.id);
      expect(refs.some((r) => r.id.startsWith('ref-purves-')), t.id).toBe(true);
      for (const r of refs) if (r.url) expect(r.url, t.id).toMatch(/^https:\/\//);
    }
  });

  it('computes the textbook equilibrium potentials and normal quantiles correctly', () => {
    expect(nernst(5, 140)).toBeCloseTo(-89.05, 1);
    expect(nernst(145, 12)).toBeCloseTo(66.59, 1);
    expect(nernst(2, 1e-4, 2)).toBeCloseTo(132.34, 1);
    expect(normCdf(1.96)).toBeCloseTo(0.975, 3);
    expect(zOf(0.84)).toBeCloseTo(0.9945, 3);
    expect(dprime(0.7449)).toBeCloseTo(1.5, 2);
  });
});
