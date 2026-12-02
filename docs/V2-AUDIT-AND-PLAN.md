# The Atelier V2.0: audit, plan and Milestone 1 report

Written 2026-12-02 for the V2.0 brief (“The Encyclopedic Academy”). Section numbers refer to that brief.

## 1. Audit of the existing application (Section 1)

**Stack.** Vite 5 + React 18 + TypeScript, KaTeX, vitest. Client-only single-page app with hash routing (`src/lib/router.ts`), deployed to GitHub Pages from `main`. No backend, no AI service (`src/ai/provider.ts` is an explicit, disconnected boundary).

**State and storage.** One React context store (`src/store/store.tsx`) with `mutate(fn)` on a cloned state, an undo stack that never undoes evidence, and toasts. Persistence (`src/store/persistence.ts`) writes five independent localStorage slices under `atelier.v1.*` (`curriculum`, `content`, `progressData`, `notes`, `settings`), a schema version, JSON full backup/restore and per-subject export/import. Built-in content is versioned by `CONTENT_PACK`; `applySeedPack` merges new built-in content into saved data without overwriting the learner’s edits.

**Data model** (`src/domain/types.ts`). Subject → Course → Unit → Chapter → Topic → Subtopic (`CurriculumNode`), with objectives, terminology, prerequisites (any node, any subject), optional/advanced flags, lessons (closed union of blocks), guided activities, questions (MCQ, numeric, explain + rubric), attempts, per-node progress, notebook, library, goals and drafts. Mastery is derived from evidence, never stored. Every piece of content carries a provenance label.

**Content before V2.** AP Biology (65 topics), AP Calculus BC (116), AP Statistics (80, nine-unit CED), Botany (38), Philosophy (46). Every topic has a lesson, key terms, worked example, misconception, extension, guided steps, at least six questions including a transfer item, and a topic bench game. 30 hands-on practicals and 5 explorer simulations. 776 tests.

**Pages, all functional.** Overview, My Academy (curriculum editor: add, delete, edit, reorder, move, duplicate, prerequisites, outline-to-draft review queue), Learning Paths (dependency graph), Study Room, Laboratory, Assessment Center, Knowledge Library, Research Notebook, Analytics, Settings. Nothing is a visual mock-up; the AI controls are disabled with an explanation.

**Visual identity.** The fixed seven-colour palette, Cormorant Garamond headings with IBM Plex body text, paper texture, and hand-drawn SVG engravings with a “rough” ink filter and hatch patterns (`components/illustrations`).

**Deployment limits.** Static hosting only: no server, no accounts, no sync between devices, no code execution server, no model API. Data lives in one browser; export is the backup. localStorage is limited to roughly 5–10 MB per origin. The build environment’s network proxy blocks some sites (for example the College Board CED PDFs and plato.stanford.edu).

## 2. Plan

The brief asks for eight phases and says to build infrastructure first. The plan keeps the existing architecture (a subject-agnostic curriculum engine over local slices) and adds an **academic catalog layer** above it instead of a second curriculum system:

| Brief entity | Where it lives |
|---|---|
| Academy, Faculty, Department | `src/catalog/data/faculties.ts` (static data) |
| Course (catalog entry), levels, framework/version metadata, relations | `src/catalog/data/<faculty>.ts` |
| CourseVersion | `CatalogCourse.framework` (name, version, URL, weightings, notes) |
| Unit, Chapter, Topic, Subtopic, LearningObjective, Prerequisite | existing `CurriculumNode` once a course is in My Academy |
| Lesson, Question, Assessment, MasteryRecord | existing content and progress slices |
| Concept (shared identity across courses) | `src/catalog/bridges.ts` (seed of the Phase 6 knowledge graph) |
| Learner’s own courses | an ordinary `Subject` with a `catalog` placement (faculty, department, levels) |

A catalog course becomes an editable curriculum by being copied into My Academy (one click), where every Section 5 editing operation already exists. The five existing subjects are linked to their catalog courses by id, so nothing is duplicated.

Phases after Milestone 1, in order: learning-path engine (adaptive prerequisite checks, skip-by-demonstration, path visualisation across courses), learning engine (the twelve-stage topic flow), laboratory system by discipline, Research Studio and Knowledge Graph, analytics, QA. Each gets its own PR.

## 3. Milestone 1 report (Section 15)

### Implemented
1. **Eight-faculty architecture** as data: 8 faculties, 34 departments, each with its own engraved motif (four new emblems: neural lattice, gear, balance, quill).
2. **Complete catalog**: 208 courses: every course and advanced pathway named in the brief, plus the 22 AP Academy courses (24 AP in all, with AP Physics 1 and 2), and Botany and the Philosophy survey that already existed. Stable slug ids; one identity per course (Information Theory is shared by two departments rather than duplicated).
3. **Curriculum structures**: 1,225 units and 1,106 topics. Priority courses have topic-level outlines: Linear Algebra, Multivariable Calculus, Differential Equations, Classical Mechanics, Quantum Mechanics, Neuroscience, Computational Neuroscience (all 20 modules), Programming Fundamentals (Python), Scientific Computing (Python), Machine Learning, Research Methodology, World History (all 33 periods, each with the nine required lenses as objectives) and History of Philosophy (12 traditions). Courses whose content the brief specifies (Real and Complex Analysis, Probability, Numerical Analysis, Electromagnetism, Thermodynamics, Statistical Mechanics, Relativity, Cosmology, Art History, Visual Arts, Music, languages) follow that content. Every other course has a unit outline.
4. **Editable curriculum**: “Add to My Academy” copies any course into an ordinary subject with the full existing editor. Department pages let you create your own course in that department.
5. **Six depth levels** (Foundation … Research Level) on every course, with filters and a browse-by-level page, labelled as pedagogical depth, not degree equivalence.
6. **AP Academy**: a page listing all 24 AP courses with framework version and status. AP courses also live in their faculties.
7. **Cross-disciplinary relations**: prerequisite, counterpart (linked, not merged), extends, applied-in / draws-on and related, shown in both directions; five concept bridges (neural dynamics, entropy, optimisation, consciousness, membrane transport) with one page each.
8. **Search**: every faculty, department, course, unit, topic and concept, plus the live topics of subjects in My Academy, with a depth filter. The index is built lazily on first search.
9. **Faculty, department, course, concept and level pages.**
10. **Preservation**: all ten existing sections, all lessons, questions, practicals, benches and tests unchanged; 796 tests pass.

### Data migrated
- **AP Statistics → five-unit 2026–27 framework** (content pack 9). All 80 topics keep their ids, so lessons, questions, attempts, notes and mastery stay attached. Old units with their own topics become chapters inside the new units; the two old units that only held chapters (4 and 5) are removed once empty. Sampling distributions are split between Unit 3 (proportions) and Unit 4 (means); chi-square tests for two-way tables join Unit 3; two-variable data join Regression Analysis. Topics removed from the exam (geometric distribution, combining random variables, chi-square goodness of fit, departures from linearity, inference for slopes) are kept as **optional** extensions. Renamed units, notes and anything you added are kept; a field is only rewritten if it still has the old built-in value. The migration is idempotent and tested on a simulated nine-unit save.
- No other stored data changes. Subjects gain an optional `catalog` placement field; old saves without it keep working.

### Not done yet (honestly)
- **AP frameworks not yet retrieved** for 18 AP courses (Physics 1 and 2, Environmental Science, CS A, CS Principles, Psychology, Micro, Macro, World History: Modern, European History, Art History, English Language, English Literature, German, Japanese, Music Theory, Seminar, Research). They are listed with “Framework not yet retrieved” and intentionally have no units, as the brief asks. The CED PDFs could not be read from this build environment.
- **AP Statistics unit titles and weightings** come from your brief and published summaries of the 2026–27 CED, not the CED itself. Topic numbering inside the units is The Atelier’s own. Where the two-way-table topics belong is not certain from the summaries; they sit under Regression Analysis for now.
- **AP Biology Unit 2**: your brief says “Cells”; the course keeps “Cell Structure and Function” until the newest CED is checked.
- **AP Chemistry and AP Physics C** have official unit titles only; topic-level structure waits for the CEDs.
- **Lessons for new courses**: catalog courses have structure (units, topics, objectives for World History) but no lessons, questions or labs yet. Only the five existing subjects are study-complete.
- **Not in this milestone** (Phases 3–8): the twelve-stage learning flow, adaptive prerequisite checks across courses, specialised laboratories (physics, chemistry, neuroscience, coding studio, ML lab, engineering studio, language lab), Research Studio, full knowledge graph, assessment types beyond MCQ/numeric/explain, revision history, analytics by faculty.

### Needs external integrations
- AI-assisted curriculum and lesson generation (a model API; the boundary exists and stays disconnected).
- Running Python in the browser (Pyodide, ~10 MB) for the Coding Studio and computational exercises: feasible client-side but not yet added.
- Cross-device sync, accounts or shared editing (a backend).
- Automatic retrieval of College Board CEDs.

### Known limitations
- The JavaScript bundle is one ~3.2 MB chunk (≈1.1 MB gzipped), mostly lesson content; the catalog adds about 100 KB. Code-splitting by section is planned.
- Unit outlines marked “Outline written for The Atelier” are authored from standard syllabi, not taken from a specific university; review them before relying on them.
