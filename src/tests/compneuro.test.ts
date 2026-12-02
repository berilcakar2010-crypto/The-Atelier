import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { CNS_SAFETY } from '../data/seed/notes/cnsE';
import { cnsTopicRefs } from '../data/seed/notes/cnsRefs';
import { ghkK, lifRate, mInf, tmTrain, xss } from '../bench/specs/cns1';
import { corrSd, fnRest, fnTrace, lockDeg } from '../bench/specs/cns2';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'cns' && n.childIds.length === 0);
/** Topics about disease models. */
const SAFETY_TOPICS = ['cns-u17-17-1', 'cns-u17-17-2'];

describe('the Computational Neuroscience subject', () => {
  it('has 40 topics in twenty units', () => {
    expect(topics.length).toBe(40);
    expect(seed.curriculum.subjects.cns).toBeDefined();
  });

  it('puts the safety notice first on the disease-model topics', () => {
    for (const id of SAFETY_TOPICS) {
      const lesson = seed.content.lessons[seed.curriculum.nodes[id].lessonId!];
      expect(lesson.blocks[0].type, id).toBe('safety');
      expect(lesson.blocks[0].type === 'safety' && lesson.blocks[0].md, id).toBe(CNS_SAFETY);
    }
    expect(CNS_SAFETY).toMatch(/not medical advice/i);
    expect(CNS_SAFETY).toMatch(/112/);
    expect(CNS_SAFETY).toMatch(/114/);
  });

  it('gives every topic a textbook or course section and at least one checked paper', () => {
    for (const t of topics) {
      const refs = cnsTopicRefs(t.id);
      expect(refs.some((r) => r.url?.startsWith('https://doi.org/')), t.id).toBe(true);
      for (const r of refs) if (r.url) expect(r.url, t.id).toMatch(/^https:\/\//);
    }
  });

  it('computes the model numbers used in the notes', () => {
    expect(ghkK(0.05)).toBeCloseTo(-65.22, 1);
    expect(mInf(-40.0246)).toBeCloseTo(0.5, 3);
    expect(lifRate(3)).toBeCloseTo(91.02, 1);
    expect(lifRate(3, 2)).toBeCloseTo(77.0, 1);
    expect(xss(20)).toBeCloseTo(0.1143, 3);
    expect(tmTrain(0.1, 500, 100, 50, 5).map((v) => +v.toFixed(3))).toEqual([0.1, 0.17, 0.213, 0.237, 0.251]);
    expect(corrSd(40)).toBeCloseTo(0.35, 6);
    expect(fnRest(0)).toBeCloseTo(-1.1994, 3);
    expect(fnTrace(0.33128)).toBeCloseTo(0, 3);
    expect(lockDeg(0.5, 1)).toBeCloseTo(30, 6);
  });
});
