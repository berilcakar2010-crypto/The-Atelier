import { describe, expect, it } from 'vitest';
import { applySeedPack, CONTENT_PACK, createSeedState } from '../data/seed';
import { botanics } from '../data/seed/botanics';
import { noteLessons } from '../data/seed/notes';
import { botA } from '../data/seed/notes/botA';
import { botB, BOT_SAFETY } from '../data/seed/notes/botB';
import { botC } from '../data/seed/notes/botC';
import { PLANT_FIGURE_KEYS } from '../components/illustrations/PlantFigures';
import { BENCH_SPECS } from '../bench/registry';

const seed = createSeedState();
const nodes = seed.curriculum.nodes;
const botTopics = Object.values(nodes).filter((n) => n.subjectId === 'bot' && n.childIds.length === 0);
const botSpecs = [...botA, ...botB, ...botC];
/** Units whose lessons cover drugs, pharmacology or toxicology. */
const SAFETY_UNITS = ['bot-u5', 'bot-u6', 'bot-u7'];

describe('the Botanics subject', () => {
  it('is built from the course spec with seven units and every topic a leaf', () => {
    expect(seed.curriculum.subjects.bot).toBeDefined();
    expect(nodes['bot-c'].childIds).toHaveLength(botanics.units.length);
    expect(botanics.units).toHaveLength(7);
    expect(botTopics.length).toBeGreaterThanOrEqual(38);
  });

  it('cites real, named sources and keeps the unverified label', () => {
    const refs = seed.curriculum.subjects.bot.references;
    expect(refs.length).toBeGreaterThanOrEqual(5);
    for (const r of refs) expect(r.author, r.title).toBeTruthy();
    expect(refs.map((r) => r.title).join(' ')).toMatch(/OpenStax|Pharmacognosy/);
    // Lessons are authored, so the UI shows "not independently verified".
    for (const t of botTopics) expect(seed.content.lessons[t.lessonId!].provenance).toBe('authored');
  });

  it('writes one note per topic, with no topic left out', () => {
    const specIds = botSpecs.map((s) => s.id).sort();
    expect(new Set(specIds).size).toBe(specIds.length);
    expect(specIds).toEqual(botTopics.map((t) => t.id).sort());
  });

  it('gives every topic a bench, a lesson, 4+ questions and a transfer item', () => {
    const benchIds = new Set(BENCH_SPECS.map((b) => b.id));
    for (const t of botTopics) {
      expect(benchIds.has(t.id), t.id).toBe(true);
      expect(t.simulationIds[0], t.id).toBe(`bench-${t.id}`);
      const qs = t.questionIds.map((id) => seed.content.questions[id]);
      expect(qs.length, t.id).toBeGreaterThanOrEqual(4);
      expect(qs.some((q) => q.skill === 'transfer' || q.skill === 'interpretation'), t.id).toBe(true);
    }
  });

  it('illustrates the lessons with plates that exist', () => {
    const keys = new Set(PLANT_FIGURE_KEYS);
    const used = new Set<string>();
    for (const t of botTopics) {
      for (const b of seed.content.lessons[t.lessonId!].blocks) {
        if (b.type !== 'figure') continue;
        expect(keys.has(b.figure), `${t.id}: ${b.figure}`).toBe(true);
        expect(b.caption.length, `${t.id}: ${b.figure}`).toBeGreaterThan(10);
        used.add(b.figure);
      }
    }
    // Most topics carry a plate, and every plate that exists is used somewhere.
    expect(used.size).toBe(keys.size);
    const withFigure = botSpecs.filter((s) => s.figures?.length).length;
    expect(withFigure).toBeGreaterThanOrEqual(20);
  });

  it('puts the safety notice first on every pharmacognosy, pharmacology and toxicology lesson', () => {
    for (const t of botTopics) {
      const lesson = seed.content.lessons[t.lessonId!];
      const needs = SAFETY_UNITS.some((u) => t.id.startsWith(u));
      const first = lesson.blocks[0];
      if (!needs) continue;
      expect(first.type, t.id).toBe('safety');
      expect(first.type === 'safety' && first.md, t.id).toBe(BOT_SAFETY);
    }
  });

  it('says in the safety notice that it is not medical advice and where to get help', () => {
    expect(BOT_SAFETY).toMatch(/not medical advice/i);
    expect(BOT_SAFETY).toMatch(/doctor or pharmacist/i);
    expect(BOT_SAFETY).toMatch(/112/);
    expect(BOT_SAFETY).toMatch(/114/);
  });

  it('keeps toxic-plant content educational: no preparation, extraction or dosing', () => {
    const text = noteLessons
      .filter((l) => l.nodeId.startsWith('bot-'))
      .flatMap((l) => l.blocks.map((b) => JSON.stringify(b)))
      .join('\n')
      .toLowerCase();
    // Phrases that would turn a lesson into a how-to.
    for (const bad of ['how to prepare', 'how to extract', 'recipe for', 'lethal dose for a person', 'to poison someone']) {
      expect(text.includes(bad), bad).toBe(false);
    }
  });
});

describe('Botanics reaches a learner who saved before pack 5', () => {
  it('adds the whole subject, its lessons, questions and benches, without touching the others', () => {
    const old = structuredClone(seed);
    delete old.curriculum.subjects.bot;
    old.curriculum.subjectOrder = old.curriculum.subjectOrder.filter((id) => id !== 'bot');
    for (const id of Object.keys(old.curriculum.nodes)) if (old.curriculum.nodes[id].subjectId === 'bot') delete old.curriculum.nodes[id];
    for (const id of Object.keys(old.content.lessons)) if (old.content.lessons[id].nodeId.startsWith('bot-')) delete old.content.lessons[id];
    for (const id of Object.keys(old.content.questions)) if (id.includes('bot-')) delete old.content.questions[id];
    old.content.pack = 4;
    // A learner edit that must survive the merge.
    old.curriculum.nodes['bio-u1-1-1'].notes = 'my own note';

    const added = applySeedPack(old);
    expect(added.subjects).toBe(1);
    expect(old.curriculum.subjectOrder).toContain('bot');
    expect(old.curriculum.nodes['bio-u1-1-1'].notes).toBe('my own note');
    for (const t of botTopics) {
      const n = old.curriculum.nodes[t.id];
      expect(n, t.id).toBeDefined();
      expect(n.lessonId, t.id).toBe(`lesson-${t.id}`);
      expect(n.questionIds.length, t.id).toBeGreaterThanOrEqual(4);
      expect(n.simulationIds[0], t.id).toBe(`bench-${t.id}`);
    }
    expect(old.content.pack).toBe(CONTENT_PACK);
  });
});
