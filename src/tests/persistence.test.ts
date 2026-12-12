import { beforeEach, describe, expect, it } from 'vitest';
import { createSeedState } from '../data/seed';
import { compactContent, expandContent, loadState, saveState, clearSaved } from '../store/persistence';

/** A localStorage stand-in with the same ~5.2 million character limit as Chromium. */
class LimitedStorage {
  private m = new Map<string, string>();
  constructor(private limit = 5_234_375) {}
  get length() {
    return this.m.size;
  }
  key(i: number) {
    return [...this.m.keys()][i] ?? null;
  }
  getItem(k: string) {
    return this.m.get(k) ?? null;
  }
  removeItem(k: string) {
    this.m.delete(k);
  }
  clear() {
    this.m.clear();
  }
  setItem(k: string, v: string) {
    let used = 0;
    for (const [kk, vv] of this.m) if (kk !== k) used += kk.length + vv.length;
    if (used + k.length + v.length > this.limit) {
      const e = new Error('quota');
      e.name = 'QuotaExceededError';
      throw e;
    }
    this.m.set(k, v);
  }
  total() {
    let t = 0;
    for (const [k, v] of this.m) t += k.length + v.length;
    return t;
  }
}

describe('saving fits in browser storage', () => {
  let store: LimitedStorage;
  beforeEach(() => {
    store = new LimitedStorage();
    (globalThis as unknown as { localStorage: Storage }).localStorage = store as unknown as Storage;
    clearSaved();
  });

  it('stores unchanged built-in content as ids, far below the limit', () => {
    const s = createSeedState();
    const c = compactContent(s.content);
    expect(Object.keys(c.lessons)).toHaveLength(0);
    expect(Object.keys(c.questions)).toHaveLength(0);
    expect(c.builtinLessons.length).toBe(Object.keys(s.content.lessons).length);
    expect(JSON.stringify(c).length).toBeLessThan(JSON.stringify(s.content).length / 10);
  });

  it('keeps edited and learner-made items in full, and restores exactly the saved items', () => {
    const s = createSeedState();
    const [lid] = Object.keys(s.content.lessons);
    const [qid, gone] = Object.keys(s.content.questions);
    s.content.lessons[lid] = { ...s.content.lessons[lid], title: 'My edited title' };
    s.content.questions['q-mine'] = { ...s.content.questions[qid], id: 'q-mine' };
    delete s.content.questions[gone];
    const back = expandContent(JSON.parse(JSON.stringify(compactContent(s.content))), createSeedState().content);
    expect(back.lessons[lid].title).toBe('My edited title');
    expect(back.questions['q-mine']).toBeDefined();
    expect(back.questions[gone]).toBeUndefined();
    expect(Object.keys(back.questions).sort()).toEqual(Object.keys(s.content.questions).sort());
    expect(back.pack).toBe(s.content.pack);
  });

  it('saves the whole state, including progress, without exceeding the quota', () => {
    const s = createSeedState();
    const node = Object.values(s.curriculum.nodes).find((n) => n.childIds.length === 0)!;
    s.progressData.progress[node.id] = { nodeId: node.id, guidedCompleted: ['g1'], theoryOpenedAt: '2026-12-03T10:00:00.000Z' };
    expect(saveState(s)).toBeNull();
    // The saved state grows with every course added to the catalog: the
    // curriculum is stored in full (1.8 MB of JSON at content pack 74) while
    // only content *edits* are stored, so the total is 2.01 MB against the
    // 5.23 MB Chromium limit this store models — 38 % of the quota. The bound
    // here is a headroom check, not the quota; see LIMITATIONS.md, which
    // records that the curriculum will have to be compacted the way content
    // already is before the whole 208-course catalog has lessons.
    expect(store.total()).toBeLessThan(3_000_000);
    const loaded = loadState();
    expect(loaded.source).toBe('storage');
    expect(loaded.state.progressData.progress[node.id]?.guidedCompleted).toEqual(['g1']);
    expect(Object.keys(loaded.state.content.lessons).length).toBe(Object.keys(s.content.lessons).length);
  });

  it('still reads the older full-content format', () => {
    const s = createSeedState();
    const full = JSON.parse(JSON.stringify(s.content));
    expect(expandContent(full, s.content)).toEqual(full);
  });
});
