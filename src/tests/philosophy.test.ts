import { describe, expect, it } from 'vitest';
import { applySeedPack, CONTENT_PACK, createSeedState } from '../data/seed';
import { philosophy } from '../data/seed/philosophy';
import { philA } from '../data/seed/notes/philA';
import { philB } from '../data/seed/notes/philB';
import { philC } from '../data/seed/notes/philC';
import { philD } from '../data/seed/notes/philD';
import { PHIL_FIGURE_KEYS } from '../components/illustrations/PhilFigures';
import { PLANT_FIGURE_KEYS } from '../components/illustrations/PlantFigures';
import { BENCH_SPECS } from '../bench/registry';
import { SIM_BY_ID } from '../sims/registry';

const seed = createSeedState();
const nodes = seed.curriculum.nodes;
const philTopics = Object.values(nodes).filter((n) => n.subjectId === 'phil' && n.childIds.length === 0);
const philSpecs = [...philA, ...philB, ...philC, ...philD];
const lessonText = (id: string) => JSON.stringify(seed.content.lessons[nodes[id].lessonId!].blocks);

describe('the Philosophy subject', () => {
  it('is built from the course spec with nine units and every topic a leaf', () => {
    expect(seed.curriculum.subjects.phil).toBeDefined();
    expect(seed.curriculum.subjects.phil.category).toBe('Humanities');
    expect(philosophy.units).toHaveLength(9);
    expect(nodes['phil-c'].childIds).toHaveLength(9);
    expect(philTopics.length).toBeGreaterThanOrEqual(46);
  });

  it('cites real, named sources (SEP and IEP) and keeps the unverified label', () => {
    const refs = seed.curriculum.subjects.phil.references;
    expect(refs.length).toBeGreaterThanOrEqual(5);
    expect(refs.map((r) => r.title).join(' ')).toMatch(/Stanford Encyclopedia of Philosophy/);
    expect(refs.map((r) => r.title).join(' ')).toMatch(/Internet Encyclopedia of Philosophy/);
    for (const t of philTopics) {
      const l = seed.content.lessons[t.lessonId!];
      // Authored lessons show "not independently verified" in the UI.
      expect(l.provenance, t.id).toBe('authored');
      expect(l.references.length, t.id).toBeGreaterThanOrEqual(1);
      for (const r of l.references) expect(r.author, `${t.id}: ${r.title}`).toBeTruthy();
    }
  });

  it('writes one note per topic, with no topic left out', () => {
    const ids = philSpecs.map((s) => s.id).sort();
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids).toEqual(philTopics.map((t) => t.id).sort());
  });

  it('gives every topic a bench, a lesson, 4+ questions and a transfer item', () => {
    const benchIds = new Set(BENCH_SPECS.map((b) => b.id));
    for (const t of philTopics) {
      expect(benchIds.has(t.id), t.id).toBe(true);
      expect(t.simulationIds[0], t.id).toBe(`bench-${t.id}`);
      expect(SIM_BY_ID[`bench-${t.id}`].discipline, t.id).toBe('Philosophy');
      const qs = t.questionIds.map((id) => seed.content.questions[id]);
      expect(qs.length, t.id).toBeGreaterThanOrEqual(4);
      expect(qs.some((q) => q.skill === 'transfer'), t.id).toBe(true);
    }
  });

  it('illustrates the lessons with plates that exist, and uses every plate', () => {
    const keys = new Set(PHIL_FIGURE_KEYS);
    const used = new Set<string>();
    for (const t of philTopics) {
      for (const b of seed.content.lessons[t.lessonId!].blocks) {
        if (b.type !== 'figure') continue;
        expect(keys.has(b.figure), `${t.id}: ${b.figure}`).toBe(true);
        used.add(b.figure);
      }
    }
    expect(used.size).toBe(keys.size);
    expect(keys.size).toBeGreaterThanOrEqual(12);
    // Philosophy and botany plates never share a key.
    for (const k of PHIL_FIGURE_KEYS) expect(PLANT_FIGURE_KEYS.includes(k), k).toBe(false);
  });

  it('covers philosophers with short biographies, the movements, the branches and a lexicon', () => {
    // A sample of philosophers whose lives and views must appear somewhere in the course.
    const all = philTopics.map((t) => lessonText(t.id)).join('\n');
    for (const name of ['Thales', 'Heraclitus', 'Socrates', 'Plato', 'Aristotle', 'Epictetus', 'Augustine', 'Ibn Sina', 'al-Ghazali', 'Ibn Rushd', 'Aquinas', 'Machiavelli', 'Descartes', 'Spinoza', 'Locke', 'Hume', 'Kant', 'Hegel', 'Marx', 'Mill', 'Nietzsche', 'Sartre', 'Beauvoir', 'Camus', 'Wittgenstein', 'Popper', 'Rawls', 'Confucius', 'Buddha', 'Turing']) {
      expect(all.includes(name), name).toBe(true);
    }
    for (const school of ['Stoicism', 'Epicurean', 'Scepticism', 'Scholasticism', 'Rationalism', 'Empiricism', 'Utilitarianism', 'Existentialism', 'Phenomenology', 'Pragmatism', 'Logical positivism', 'Critical theory', 'Postmodernism', 'Daoism']) {
      expect(all.toLowerCase().includes(school.toLowerCase()), school).toBe(true);
    }
    for (const branch of ['Metaphysics', 'Epistemology', 'Logic', 'Ethics', 'Political philosophy', 'Aesthetics', 'Philosophy of mind', 'Philosophy of religion', 'Philosophy of science', 'Philosophy of language']) {
      expect(lessonText('phil-u1-1-1').includes(branch), branch).toBe(true);
    }
    // The lexicon is a real glossary: at least 50 defined terms in its table.
    const lexRows = lessonText('phil-u9-9-1').split('\\n').filter((l) => l.startsWith('| **'));
    expect(lexRows.length).toBeGreaterThanOrEqual(50);
    // The timeline gives dates and a one-line life for at least 50 philosophers.
    const timeRows = lessonText('phil-u9-9-2').split('\\n').filter((l) => l.startsWith('| **'));
    expect(timeRows.length).toBeGreaterThanOrEqual(50);
  });

  it('adapts the bench to philosophy: every kind of round appears', () => {
    const kinds = new Set(BENCH_SPECS.filter((b) => b.id.startsWith('phil-')).flatMap((b) => b.rounds.map((r) => r.kind)));
    for (const k of ['sort', 'order', 'match', 'pick', 'tune'] as const) expect(kinds.has(k), k).toBe(true);
  });
});

describe('Philosophy reaches a learner who saved before pack 6', () => {
  it('adds the whole subject, its lessons, questions and benches, without touching the others', () => {
    const old = structuredClone(seed);
    delete old.curriculum.subjects.phil;
    old.curriculum.subjectOrder = old.curriculum.subjectOrder.filter((id) => id !== 'phil');
    for (const id of Object.keys(old.curriculum.nodes)) if (old.curriculum.nodes[id].subjectId === 'phil') delete old.curriculum.nodes[id];
    for (const id of Object.keys(old.content.lessons)) if (old.content.lessons[id].nodeId.startsWith('phil-')) delete old.content.lessons[id];
    for (const id of Object.keys(old.content.questions)) if (id.includes('phil-')) delete old.content.questions[id];
    old.content.pack = 5;
    old.curriculum.nodes['bot-u1-1-1'].notes = 'my own note';

    const added = applySeedPack(old);
    expect(added.subjects).toBe(1);
    expect(old.curriculum.subjectOrder[old.curriculum.subjectOrder.length - 1]).toBe('phil');
    expect(old.curriculum.nodes['bot-u1-1-1'].notes).toBe('my own note');
    for (const t of philTopics) {
      const n = old.curriculum.nodes[t.id];
      expect(n, t.id).toBeDefined();
      expect(n.lessonId, t.id).toBe(`lesson-${t.id}`);
      expect(n.questionIds.length, t.id).toBeGreaterThanOrEqual(4);
      expect(n.simulationIds[0], t.id).toBe(`bench-${t.id}`);
    }
    expect(old.content.pack).toBe(CONTENT_PACK);
  });
});
