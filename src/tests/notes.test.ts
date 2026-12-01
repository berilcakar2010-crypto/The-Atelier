import { describe, expect, it } from 'vitest';
import katex from 'katex';
import { createSeedState } from '../data/seed';
import { seedLessons } from '../data/seed/lessons';
import { seedQuestions } from '../data/seed/questions';
import { ALL_NOTE_SPECS, noteLessons, noteQuestions } from '../data/seed/notes';

/** Every $…$ and $$…$$ span in a string. */
function mathSpans(s: string): string[] {
  const out: string[] = [];
  const re = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(s))) out.push(m[1] ?? m[2]);
  return out;
}

function allStrings(v: unknown, acc: string[] = []): string[] {
  if (typeof v === 'string') acc.push(v);
  else if (Array.isArray(v)) v.forEach((x) => allStrings(x, acc));
  else if (v && typeof v === 'object') Object.values(v).forEach((x) => allStrings(x, acc));
  return acc;
}

describe('topic notes', () => {
  const state = createSeedState();
  const nodes = state.curriculum.nodes;

  it('target real topics, once each, and never replace a full lesson', () => {
    const ids = ALL_NOTE_SPECS.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
    const full = new Set(seedLessons.map((l) => l.nodeId));
    for (const id of ids) {
      expect(nodes[id], id).toBeDefined();
      expect(full.has(id), id).toBe(false);
    }
  });

  it('give every topic a lesson', () => {
    const topics = Object.values(nodes).filter((n) => n.childIds.length === 0);
    const missing = topics.filter((n) => !n.lessonId).map((n) => n.id);
    expect(missing).toEqual([]);
  });

  it('have unique question ids and valid answers', () => {
    const ids = [...seedQuestions, ...noteQuestions].map((q) => q.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const q of noteQuestions) {
      if (q.type === 'mcq') expect((q.options ?? []).map((o) => o.id), q.id).toContain(q.correctOptionId);
      else if (q.type === 'numeric') expect(Number.isFinite(q.answer), q.id).toBe(true);
    }
  });

  it('spread multiple-choice answers across positions', () => {
    const counts: Record<string, number> = {};
    for (const q of noteQuestions) if (q.type === 'mcq' && q.correctOptionId) counts[q.correctOptionId] = (counts[q.correctOptionId] ?? 0) + 1;
    const total = Object.values(counts).reduce((a, b) => a + b, 0);
    expect(counts.a / total).toBeLessThan(0.45);
  });

  it('contain only maths that KaTeX can parse', () => {
    const bad: string[] = [];
    for (const s of allStrings([noteLessons, noteQuestions])) {
      for (const tex of mathSpans(s)) {
        try {
          katex.renderToString(tex, { throwOnError: true, strict: 'ignore' });
        } catch (e) {
          bad.push(`${tex} → ${(e as Error).message.slice(0, 80)}`);
        }
      }
    }
    // math blocks store bare TeX
    for (const l of noteLessons) for (const b of l.blocks) if (b.type === 'math') {
      try { katex.renderToString(b.tex, { throwOnError: true, strict: 'ignore', displayMode: true }); } catch (e) { bad.push(`${b.tex} → ${(e as Error).message.slice(0, 80)}`); }
    }
    expect(bad).toEqual([]);
  });

  it('keep table rows free of pipes inside maths (they would split cells)', () => {
    const bad = allStrings(noteLessons)
      .flatMap((s) => s.split('\n'))
      .filter((line) => line.trim().startsWith('|') && mathSpans(line).some((t) => t.includes('|')));
    expect(bad).toEqual([]);
  });
});
