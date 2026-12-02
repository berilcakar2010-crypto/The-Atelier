# Architecture

The Atelier is a client-only single-page app: Vite + React 18 + TypeScript, KaTeX for mathematics, no backend.

## Layers

```
src/
  domain/types.ts      Domain model: subjects, curriculum nodes, lessons, questions,
                       attempts, progress, notebook, library, drafts, settings.
  data/                Seed content. build.ts turns compact outline specs into nodes;
                       seed/ holds the three AP structures, Botanics and Philosophy, with
                       their lessons and questions.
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
  practicals/          Hands-on bench games: kit.tsx (step widgets, scoring, runner),
                       PracticalLab.tsx (conditions, runs, data set), experiments/
  components/          Reusable UI: lesson view/editor, question card/editor,
                       assessment session, guided runner, plots, markdown+KaTeX,
                       engraving illustrations
  pages/               One component per navigation section
  catalog/             Academic catalog (V2): faculties, departments, courses as data,
                       relations, concept bridges, search, validation, and
                       materialize.ts (copy a course into My Academy)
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

## Practicals

A practical is data, not a page: a list of conditions, a list of step factories `(ctx) => Step` and an `outcome(ctx)`. Steps are built when reached, so a later step (e.g. reading a balance) can show a value computed from earlier technique (the length you cut, whether you tared). `makePractical` turns that definition into an ordinary simulation component, so it plugs into the registry, topic links and notebook like any other lab. Each run has a `seed` in its context so random specimens stay the same across steps; shared drawing helpers live in `practicals/art.tsx`, and the second set of 25 practicals is registered in `practicals/catalog.ts` (topic links in `data/seed/links.ts`). Optional `predict` and `summaryKey` add a prediction check and a mean ± SD table. Runs are kept in `localStorage` under `atelier.practical.<id>` as a per-browser convenience; the durable record is the notebook entry.

## Subjects as data

A built-in subject is one `CourseSpec` (`src/data/seed/<subject>.ts`), a set of `NoteSpec`s under `seed/notes/` and a set of `BenchSpec`s under `bench/specs/`. Adding one — Botanics and Philosophy were added this way — means writing those three files, listing the course in `createSeedState`, the notes in `seed/notes/index.ts` and the benches in `bench/registry.ts`, adding the subject's id prefix to `COMPLETE` in `tests/benches.test.ts`, and bumping `CONTENT_PACK`. No page, route or component changes. `applySeedPack` copies a whole new subject (tree, lessons, questions and benches) into saved data without touching the learner's own subjects or edits.

**Lesson enrichment** (`src/data/seed/enrich/`). `kit.ts` defines an `Enrichment` per topic: key terms, a worked example, a common misconception, a “going deeper” block, a step-by-step guided activity and extra questions (ids `q-<topic>-e<n>`). `applyEnrichment` adds only the parts a lesson is missing and stamps it with `ENRICHED_AT`. One file per subject (`bioA.ts`, `bioB.ts`, …) is spread into `ENRICHMENTS` in `enrich/index.ts`. In saved data, `applySeedPack` replaces a built-in lesson with the newer version only while its `updatedAt` is still one of `BUILTIN_STAMPS`, i.e. the learner never edited it; edited lessons are kept and only gain the new questions. `tests/enrich.test.ts` checks that every topic of each enriched subject has terms, example, misconception, extension, at least two guided steps and at least six questions including a transfer question.

Lesson blocks are a closed union in `domain/types.ts`. Botanics added one, `safety`, rendered as a bordered notice and emitted first on every lesson whose `NoteSpec` sets `safety`. Figure keys are a closed union too: `components/illustrations/Figures.tsx` dispatches the original plates and falls through to `PlantFigures.tsx` for the eighteen botanical ones and `PhilFigures.tsx` for the twelve philosophy ones.

## Topic benches

Every topic gets a bench: a short game defined purely as data in `src/bench/specs/<subject>.ts` (`BenchSpec`: a few rounds of `sort`, `order`, `match`, `pick` or `tune`). `src/bench/TopicBench.tsx` plays any spec with tap-only controls, so a topic gains a game by adding data, not a component. `src/bench/registry.ts` turns each spec into a simulation with id `bench-<nodeId>`; these are in `SIM_BY_ID` but not in the main laboratory list, and the seed links each one first in its topic's `simulationIds`. Medals are kept per browser in `atelier.bench.<nodeId>`. `src/tests/benches.test.ts` checks every spec is well formed and winnable.

## Academic catalog

The catalog (`src/catalog/`) sits above the curriculum engine: Academy → Faculty → Department → Course. It is static data (`data/faculties.ts` and one file per faculty, written with the compact helpers in `define.ts`) and never stored, so it costs nothing in localStorage and can grow without migrations. A `CatalogCourse` has a stable slug id, kind (`core`, `pathway`, `ap`), depth levels (six pedagogical levels), an outline (units and topics), an `outlineSource` (`official`, `official-unverified`, `authored`, `pending`), optional framework/version metadata, and typed relations to other courses. `relationsOf` derives the reverse direction, so a relation is written once. `BRIDGES` lists concepts studied in several courses.

A catalog course becomes a curriculum only when it is a `Subject`: the five built-in subjects are linked by `subjectId`; any other course is copied by `addCatalogCourse` into an ordinary subject (`cat-<courseId>`) whose `catalog` placement records faculty, department, course and levels. After that it is edited with the normal tools. The learner’s own courses are subjects with a placement and no `courseId`, so they appear on their department page without a separate store.

`searchCatalog` builds its index lazily on first use and adds the live topics of subjects in My Academy. `validateCatalog` (enforced by `src/tests/catalog.test.ts`) checks ids, departments, relations, bridges, duplicate titles, and that pending AP courses carry no outline.

Structural migrations of saved data live in `src/data/seed/migrations.ts` and run first in `applySeedPack`. The AP Statistics move to the 2026–27 five-unit framework is the first: `apStatistics.ts` keeps the legacy nine-unit spec only as the source of topic records and regroups the same topic ids into the new units (`STATS_PLAN`).
