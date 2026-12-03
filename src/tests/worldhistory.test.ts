import { describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { WH_NOTES } from '../data/seed/notes/whAll';
import { WH_ALL_REFS, whTopicRefs } from '../data/seed/notes/whRefs';
import { COURSE_BY_ID } from '../catalog';

const seed = createSeedState();
const topics = Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'wh' && n.childIds.length === 0);
const LENSES = ['Regional context', 'Political systems', 'Economic structures', 'Social organisation', 'Science and technology', 'Culture and art', 'Primary sources', 'Historical debates', 'Multiple perspectives'];

describe('the World History subject', () => {
  it('has 33 periods in eight units, matching the catalog outline', () => {
    expect(topics.length).toBe(33);
    expect(WH_NOTES.length).toBe(33);
    expect(seed.curriculum.subjects.wh).toBeDefined();
    const outline = COURSE_BY_ID['world-history'].outline;
    expect(outline).toHaveLength(8);
    const titles = outline.flatMap((u) => u.topics);
    expect(WH_NOTES.map((n) => n.title)).toEqual(titles);
    expect(COURSE_BY_ID['world-history'].subjectId).toBe('wh');
  });

  it('reads every period through all nine lenses', () => {
    for (const n of WH_NOTES) for (const lens of LENSES) expect(n.core, `${n.id}: ${lens}`).toContain(`**${lens}.**`);
  });

  it('cites OpenStax by title only and the pages used to check dates', () => {
    for (const t of topics) {
      const refs = whTopicRefs(t.id);
      expect(refs.some((r) => r.url?.includes('openstax.org')), t.id).toBe(true);
      expect(refs.some((r) => r.url?.includes('wikipedia.org')), t.id).toBe(true);
      for (const ref of refs) if (ref.url) expect(ref.url, t.id).toMatch(/^https:\/\//);
    }
    for (const r of WH_ALL_REFS.filter((x) => x.url?.includes('openstax.org'))) expect(r.note).toMatch(/BY-NC-SA/);
  });

  it('adds a content note to the topics on the slave trade and the Second World War', () => {
    expect(WH_NOTES.find((n) => n.id === 'wh-u5-5-4')?.safety).toMatch(/Content note/);
    expect(WH_NOTES.find((n) => n.id === 'wh-u7-7-2')?.safety).toMatch(/Holocaust/);
  });

  it('asks six questions per topic: three numeric, then concept, transfer and interpretation', () => {
    for (const n of WH_NOTES) {
      expect(n.qs, n.id).toHaveLength(6);
      expect(n.checks, n.id).toHaveLength(2);
    }
  });
});
