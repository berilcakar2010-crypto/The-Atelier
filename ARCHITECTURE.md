# Architecture

The Atelier is a client-only single-page app: Vite + React 18 + TypeScript, KaTeX for mathematics, no backend.

## Layers

```
src/
  domain/types.ts      Domain model: subjects, curriculum nodes, lessons, questions,
                       attempts, progress, notebook, library, drafts, settings.
  data/                Seed content. build.ts turns compact outline specs into nodes;
                       seed/ holds the three AP structures, lessons and questions.
  engine/              Pure functions, no React:
    curriculum.ts        tree queries, add/move/archive, prerequisites, cycle checks
    mastery.ts           derives a mastery state per node from evidence + criteria
    recommend.ts         what to study next (due reviews, unblocked topics, weak spots)
    grading.ts           grades answers (numeric tolerance, choice, multi-select, rubric)
    analytics.ts         time series and breakdowns for the Analytics page
    transfer.ts          subject export/import with id remapping
  store/               React context store + persistence
    store.tsx            state, mutate(fn) via structuredClone, undo stack, toasts
    persistence.ts       localStorage slices, schema version, export/import parsing
  sims/                Laboratory simulations + registry (id → component, metadata)
  components/          Reusable UI: lesson view/editor, question card/editor,
                       assessment session, guided runner, plots, markdown+KaTeX,
                       engraving illustrations
  pages/               One component per navigation section
  ai/provider.ts       AI integration boundary (not connected)
  tests/               vitest suite for the engine and seed content
```

## Key decisions

- **Mastery is derived, never stored.** `progressData` holds raw evidence (attempts, lesson visits, lab trials). `engine/mastery.ts` recomputes each node's state from that evidence and the current criteria, so changing criteria in Settings re-evaluates everything consistently and nothing can be "marked mastered" by hand or by reading.
- **Split persistence.** State is saved as five slices (`curriculum`, `content`, `progressData`, `notes`, `settings`) under `atelier.v1.*`, so a large lesson edit does not rewrite progress. A `schemaVersion` is stored for future migrations.
- **Undo preserves evidence.** Undo restores curriculum and content edits but keeps `progressData`, so undoing an edit never deletes answers you gave.
- **Provenance on all content.** Every lesson and question carries a provenance label (`scope-reference`, `authored`, `user`, `draft`) shown in the UI.
- **Review queue for generated structure.** Pasted outlines (and any future AI output) become a `CurriculumDraft` that must be accepted before it joins the curriculum.
- **Simulation registry.** Nodes link to simulations by id (`simulationIds`); adding a lab means adding one registry entry.
- **Hash routing.** Works from a static host or a local file without server rewrites.

## Data flow

UI event → `mutate(draft => …)` → new state (structuredClone) → slices persisted → derived views (mastery, recommendations, analytics) recomputed with `useMemo`.
