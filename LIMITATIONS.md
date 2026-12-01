# Limitations and pending work

An honest list of what this version does, partly does, and does not do.

## Implemented
- Ten navigation sections, all functional (see README).
- Any-subject curriculum management with a six-level hierarchy and prerequisites.
- Evidence-based mastery with configurable criteria.
- Five hands-on practicals, five explorer simulations and a topic bench game for every topic in all three subjects, assessment sessions with feedback, notebook, library, analytics.
- Local persistence, full backup / restore, per-subject export / import, undo.

## Partial
- **Lesson content.** Five topics have full lessons with figures and guided activities (derivative definition, Riemann sums, enzyme catalysis, CLT, confidence intervals). Every other topic has a shorter study note (core idea, key terms, a quick check). These notes are a starting point, not a replacement for a textbook, and they have no figures.
- **Question bank and benches.** Every topic in AP Biology, AP Calculus BC and AP Statistics has a topic bench and at least four questions with a transfer or interpretation item, so every topic can reach Mastered. Statistics questions avoid p-values from t and χ² tables, which need software; they ask for test statistics, degrees of freedom and z-based probabilities instead. New subjects you create start with whatever questions you add.
- **Explanation grading.** Free-text explanations are self-assessed against a rubric; there is no automatic evaluation.
- **Mobile layout.** Usable, but the learning-path graph is best on a wide screen.
- **Bundle size.** One JavaScript chunk (~740 KB); not yet code-split.

## Planned
- More laboratories: Hardy–Weinberg drift, photosynthesis leaf-disk floating, slope fields / Euler's method, Taylor polynomial explorer, sampling distributions of proportions, regression residuals, hypothesis-test power.
- Spaced-repetition scheduling beyond the single review interval.
- Rich lesson blocks (embedded simulations inside theory, image uploads).
- Data migrations when the schema version changes.

- **Practical models are idealised.** Each practical lists its model in “About this experiment”. Numbers are plausible teaching values, not measurements of real potatoes, catalase or gels. Runs in progress live in this browser only.

## Content provenance
- Curriculum structures follow the College Board AP course frameworks for **scope only**. Unit and topic titles were reconstructed from memory of those frameworks and have not been checked against the current official documents. Verify before relying on them.
- Seed lessons and questions are labelled "Authored · not independently verified". Numeric answers are checked by the test suite; prose has not been reviewed by a subject expert.
- The two reference images shared during design (an atom sketch and ink lab glassware) were used only as stylistic inspiration. They are not included in the repository, and all illustrations are original SVG.

## External integrations (not connected)
- **AI:** none. `src/ai/provider.ts` defines the boundary; its `available` flag is `false` and AI buttons are visibly disabled. Any future output must pass the review queue and be labelled unverified.
- **Cloud sync / accounts:** none. Data lives in this browser's `localStorage` only. Clearing site data loses it unless exported.
