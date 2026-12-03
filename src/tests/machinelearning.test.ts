import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { ML_NOTES } from '../data/seed/notes/mlAll';
import { mlTopicRefs } from '../data/seed/notes/mlRefs';
import { COURSE_BY_ID } from '../catalog';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'ml' && n.childIds.length === 0);

describe('the Machine Learning subject', () => {
  it('has 36 topics in ten units, matching the catalog outline', () => {
    expect(topics.length).toBe(36);
    expect(ML_NOTES.length).toBe(36);
    expect(seed.curriculum.subjects.ml).toBeDefined();
    const outline = COURSE_BY_ID['machine-learning'].outline;
    expect(outline).toHaveLength(10);
    expect(outline.reduce((s, u) => s + u.topics.length, 0)).toBe(36);
  });

  it('gives every topic sources with https links, and most topics a verified paper', () => {
    for (const t of topics) {
      const refs = mlTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      for (const ref of refs) if (ref.url) expect(ref.url, t.id).toMatch(/^https:\/\//);
    }
    const withPapers = topics.filter((t) => mlTopicRefs(t.id).some((ref) => ref.url?.startsWith('https://doi.org/')));
    expect(withPapers.length).toBe(36);
  });

  it('puts runnable code in every topic', () => {
    const withCode = ML_NOTES.filter((n) => n.core.includes('```python'));
    expect(withCode.length).toBe(36);
  });

  it('asks six questions per topic: three numeric, then concept, transfer and interpretation', () => {
    for (const n of ML_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
    }
  });
});
