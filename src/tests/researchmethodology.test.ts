import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { RM_NOTES } from '../data/seed/notes/rmAll';
import { rmTopicRefs } from '../data/seed/notes/rmRefs';
import { COURSE_BY_ID } from '../catalog';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'rm' && n.childIds.length === 0);

describe('the Research Methodology subject', () => {
  it('has 35 topics in ten units, matching the catalog outline', () => {
    expect(topics.length).toBe(35);
    expect(RM_NOTES.length).toBe(35);
    expect(seed.curriculum.subjects.rm).toBeDefined();
    const outline = COURSE_BY_ID['research-methodology'].outline;
    expect(outline).toHaveLength(10);
    expect(outline.reduce((s, u) => s + u.topics.length, 0)).toBe(35);
  });

  it('gives every topic sources with https links, and most topics a verified paper', () => {
    for (const t of topics) {
      const refs = rmTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      for (const ref of refs) if (ref.url) expect(ref.url, t.id).toMatch(/^https:\/\//);
    }
    const withPapers = topics.filter((t) => rmTopicRefs(t.id).some((ref) => ref.url?.startsWith('https://doi.org/')));
    expect(withPapers.length).toBe(35);
  });

  it('puts runnable code in every topic', () => {
    const withCode = RM_NOTES.filter((n) => n.core.includes('```python'));
    expect(withCode.length).toBe(35);
  });

  it('asks six questions per topic: three numeric, then concept, transfer and interpretation', () => {
    for (const n of RM_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
    }
  });
});
