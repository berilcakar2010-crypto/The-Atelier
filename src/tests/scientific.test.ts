import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { SCI_NOTES } from '../data/seed/notes/sciAll';
import { sciTopicRefs } from '../data/seed/notes/sciRefs';
import { COURSE_BY_ID } from '../catalog';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'sci' && n.childIds.length === 0);

describe('the Scientific Computing subject', () => {
  it('has 28 topics in eight units, matching the catalog outline', () => {
    expect(topics.length).toBe(28);
    expect(SCI_NOTES.length).toBe(28);
    expect(seed.curriculum.subjects.sci).toBeDefined();
    const outline = COURSE_BY_ID['scientific-computing'].outline;
    expect(outline).toHaveLength(8);
    expect(outline.reduce((s, u) => s + u.topics.length, 0)).toBe(28);
  });

  it('gives every topic sources with https links, and most topics a verified paper', () => {
    for (const t of topics) {
      const refs = sciTopicRefs(t.id);
      expect(refs.length, t.id).toBeGreaterThan(0);
      for (const ref of refs) if (ref.url) expect(ref.url, t.id).toMatch(/^https:\/\//);
    }
    const withPapers = topics.filter((t) => sciTopicRefs(t.id).some((ref) => ref.url?.startsWith('https://doi.org/')));
    expect(withPapers.length).toBe(28);
  });

  it('puts runnable code in every topic', () => {
    const withCode = SCI_NOTES.filter((n) => n.core.includes('```python') || n.core.includes('```sh'));
    expect(withCode.length).toBe(28);
  });
});
