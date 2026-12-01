# Changelog

All notable changes to The Atelier. Dates are in Europe/Istanbul time.

## 0.3.0 — 2026-12-01

### Added
- Study notes for every remaining topic: 255 new lessons across AP Biology, AP Calculus BC and AP Statistics (core idea, key terms, formulas, a worked example or common mistake where useful, and a short quick check), plus 319 new assessment items. Every study topic now has a lesson.
- OpenStax references for each subject (Biology for AP Courses, Calculus Volumes 1–2, Introductory Statistics 2e).
- Markdown tables and numbered lists in lessons.
- Content pack 3, so saved data picks up the new notes on next load.
- 6 tests: notes target real topics without replacing a full lesson, every topic has a lesson, unique question ids with valid answers, answer positions are spread, all maths parses in KaTeX, and no table row is split by a pipe inside maths.

## 0.2.0 — 2026-12-01

### Added
- Hands-on practicals: step-by-step bench games where every action (pour to a line, hold a water bath in range, grind, drag, time, read an instrument, count) is played with touch or mouse, scored, and fed into the measured result.
- Five practicals: Catalase Foam Tower, Potato Osmosis, Gel Electrophoresis, Bead Jar Sampling, Filling the Flask. Each builds a data set across runs, with a chart, analysis and notebook export.
- Content packs: new built-in lessons, questions and lab links are merged into existing saved data on load without overwriting the learner's edits.
- 8 tests for the practical models and the content-pack merge.

## 0.1.0 — 2026-12-01

First implementation (spec section 17).

### Added
- Visual identity: palette tokens, Cormorant Garamond headings with IBM Plex Sans body, SVG engraving defs (hatch patterns, rough-line filter), emblems and figure plates per page.
- Ten-section navigation with hash routing.
- Domain model and local persistence in split `localStorage` slices (`atelier.v1.*`) with schema version, undo stack, full JSON export / restore and per-subject export / import.
- Curriculum engine: editable six-level hierarchy, prerequisites with cycle checks, move / reorder / archive, outline paste-in that becomes a draft for review.
- Seed structures for AP Biology, AP Calculus BC (with a prerequisite Unit 0 and an ε–δ extension) and AP Statistics: 260 study topics.
- Five full lessons (derivative definition, Riemann sums, enzyme catalysis, central limit theorem, confidence intervals) with guided activities, and 32 assessment items with per-answer feedback.
- Mastery engine: six states derived from recorded evidence (independent accuracy, transfer items, delayed retention, review lapse). Reading a lesson never produces mastery.
- Recommendation engine (due reviews, unblocked next topics, weak spots).
- Five laboratory simulations that record trials to the notebook.
- Assessment sessions (diagnostic, topic, mixed review) with numeric tolerance, multiple choice, multi-select and self-assessed explanations scored against a rubric.
- Analytics page and configurable mastery criteria in Settings.
- 27 engine tests (seed integrity, numeric answer correctness, grading, mastery, curriculum operations, import/export).
- README, ARCHITECTURE, LIMITATIONS.
