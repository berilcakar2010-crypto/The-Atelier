# Changelog

All notable changes to The Atelier. Dates are in Europe/Istanbul time.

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
