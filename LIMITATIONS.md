# Limitations and pending work

An honest list of what this version does, partly does, and does not do.

## Implemented
- Ten navigation sections, all functional (see README).
- Any-subject curriculum management with a six-level hierarchy and prerequisites.
- Evidence-based mastery with configurable criteria.
- Thirty hands-on practicals, five explorer simulations and a topic bench game for every topic in all four subjects, assessment sessions with feedback, notebook, library, analytics.
- Local persistence, full backup / restore, per-subject export / import, undo.

## Partial
- **Lesson content.** Five topics have full lessons with figures and guided activities (derivative definition, Riemann sums, enzyme catalysis, CLT, confidence intervals). Every other topic has a shorter study note (core idea, key terms, a quick check). These notes are a starting point, not a replacement for a textbook, and they have no figures.
- **Question bank and benches.** Every topic in AP Biology, AP Calculus BC, AP Statistics, Botanics and Philosophy has a topic bench and at least four questions with a transfer or interpretation item, so every topic can reach Mastered. Statistics questions avoid p-values from t and χ² tables, which need software; they ask for test statistics, degrees of freedom and z-based probabilities instead. New subjects you create start with whatever questions you add.
- **Explanation grading.** Free-text explanations are self-assessed against a rubric; there is no automatic evaluation.
- **Mobile layout.** Usable, but the learning-path graph is best on a wide screen.
- **Bundle size.** One JavaScript chunk (~3.2 MB, ~1.1 MB gzipped), mostly lesson content; not yet code-split.

## Planned
- More laboratories: Hardy–Weinberg drift, photosynthesis leaf-disk floating, slope fields / Euler's method, Taylor polynomial explorer, sampling distributions of proportions, regression residuals, hypothesis-test power.
- Spaced-repetition scheduling beyond the single review interval.
- Rich lesson blocks (embedded simulations inside theory, image uploads).
- Data migrations when the schema version changes.

- **Practical models are idealised.** Each practical lists its model in “About this experiment”. Numbers are plausible teaching values, not measurements of real potatoes, catalase, gels, yeast, flies or plants. Survey figures in the trolley laboratory are rounded approximations. The ruler-drop reaction time includes your device’s touch latency. Runs in progress live in this browser only.

## Academic catalog (V2.0 Milestone 1)
- The catalog has 208 courses, but only the five original subjects, Linear Algebra, Multivariable Calculus, Differential Equations, Classical Mechanics, Quantum Mechanics, Neuroscience, Computational Neuroscience, Programming Fundamentals, Scientific Computing, Machine Learning, Research Methodology, World History, History of Philosophy, Probability Theory, Foundations of Mathematics, Abstract Algebra, Number Theory, Topology, Differential Geometry, Real Analysis and Complex Analysis have lessons, questions and labs. Other courses have structure (units, and topics for the priority courses) and become editable when added to My Academy; their lessons are future work.
- If you added *Linear Algebra* to My Academy from the catalog before content pack 10, you now have your own copy and the built-in course side by side. Your copy is kept untouched; delete it yourself if you no longer need it.
- The Linear Algebra notes are authored for The Atelier, recomputed and checked against cited textbook sections (docs/verification/linear-algebra.md), but not reviewed by an independent mathematician.
- The same holds for Multivariable Calculus (docs/verification/multivariable-calculus.md). If you added *Multivariable Calculus* to My Academy before content pack 11, your copy is kept next to the built-in course.
- The same holds for Differential Equations (docs/verification/differential-equations.md). If you added *Differential Equations* to My Academy before content pack 12, your copy is kept next to the built-in course.
- The same holds for Classical Mechanics (docs/verification/classical-mechanics.md). If you added *Classical Mechanics* to My Academy before content pack 13, your copy is kept next to the built-in course. Its lab games show idealised pictures (point masses, no air resistance unless stated), and the Laboratory lists Physics as a new discipline with two planned labs that are not built yet.
- The same holds for Quantum Mechanics (docs/verification/quantum-mechanics.md). If you added *Quantum Mechanics* to My Academy before content pack 14, your copy is kept next to the built-in course. Its lab games and experiments use idealised models (ideal polarisers and detectors, an illustrative work function, small-angle diffraction geometry), stated under each experiment. The interpretations topic describes each view as its proponents would; it does not take sides.
- The same holds for Neuroscience (docs/verification/neuroscience.md). If you added *Neuroscience* to My Academy before content pack 15, your copy is kept next to the built-in course. Several numbers are typical textbook values that vary between sources and people, and some lab games and experiments use simple teaching models (stated where used). Topics on drugs and disease explain mechanisms only and are not medical advice.
- The same holds for Computational Neuroscience (docs/verification/computational_neuroscience.md). If you added *Computational Neuroscience* to My Academy before content pack 16, your copy is kept next to the built-in course. Problems use illustrative parameters, model conventions (for example the Tsodyks–Markram update order) are stated where they matter, and the disease models in unit 17 are teaching versions that cannot predict anyone’s illness. Its Laboratory experiments generate simulated data from stated models.
- The same holds for Programming Fundamentals (docs/verification/programming-fundamentals.md). If you added *Programming Fundamentals (Python)* to My Academy before content pack 17, your copy is kept next to the built-in course. Code was run with Python 3.13 on Linux; it targets Python 3.10 or later but was not run on every version or on Windows. The Laboratory does not run your own Python code yet (a browser sandbox is listed as planned).
- The same holds for Scientific Computing (docs/verification/scientific-computing.md). Its code was run with Python 3.13, NumPy 2.5, SciPy 1.18 and pandas 3.0 on Linux; seeded random results depend on NumPy’s generator streams, and HDF5, netCDF and Parquet examples are shown but not run (those libraries were not installed). Its three experiments use the browser’s own seeded generator, so individual numbers differ from a Python run with the same seed; the statistics agree.
- The same holds for Machine Learning (docs/verification/machine-learning.md). Its code was run with Python 3.13 and scikit-learn 1.9.1 on Linux; seeded results depend on library versions. Some papers named in the notes have no checked DOI and are listed in the report. Its fairness and privacy topics are not legal advice, and its three experiments use the browser’s own seeded generator and simulated scores.
- The same holds for Research Methodology (docs/verification/research-methodology.md). Its code was run with Python 3.13 and statsmodels 0.15.0 on Linux. Some works named in the notes (Popper, Kuhn, the Belmont Report, APA 7 and others) have no checked DOI, and some figures quoted from verified papers were not re-read in full; both are listed in the report. Its ethics topics are educational, not a substitute for an ethics committee, and its three experiments simulate studies with the browser’s seeded generator.
- World History (docs/verification/world-history.md) has not been reviewed by a historian. Every date in a numeric answer was checked against a named page, but some were read from a summary of a page whose text was cut short, and some dates in the prose were not checked; both are listed in the report. OpenStax is cited by volume, because the books’ chapter list could not be read. Its experiments are models with invented or illustrative data.
- History of Philosophy (docs/verification/history-of-philosophy.md) has not been reviewed by a philosopher. Every date in a numeric answer or lab game was checked against a named page; the twentieth-century dates were read from a summary of a page whose text was cut short, ancient dates are traditional or approximate, and some dates and details in the prose were not checked. All of these are listed in the report. SEP entries are cited by confirmed title and address, but their content was not compared with the notes.
- Probability Theory (docs/verification/probability-theory.md) has not been reviewed by a probabilist. Every number was recomputed independently, but sources are matched by chapter title, and conceptual statements were written from the cited chapters without a numeric check.
- Foundations of Mathematics (docs/verification/foundations-of-mathematics.md) has not been reviewed by a mathematician. Every number was recomputed independently, but sources are matched by chapter title, and the Euclid experiment credits Heilbronn and Dixon in general terms without citing the original papers.
- Abstract Algebra (docs/verification/abstract-algebra.md) has not been reviewed by an algebraist. Every number was recomputed independently, but the major theorems (Sylow, classification of finite abelian groups, the Galois correspondence) are stated from the cited chapters and only checked in specific cases.
- Number Theory (docs/verification/number-theory.md) has not been reviewed by a number theorist. Every number was recomputed independently, but theorems such as the prime number theorem, quadratic reciprocity and the existence of primitive roots are stated from the cited chapters and only checked in specific cases. The RSA material is a textbook toy, not a secure implementation.
- Topology (docs/verification/topology.md) has not been reviewed by a topologist. Every number was recomputed independently, but fundamental groups, the classification of surfaces and theorems such as Heine–Borel and Brouwer are stated from standard knowledge and the cited chapters, not computed.
- Differential Geometry (docs/verification/differential-geometry.md) has not been reviewed by a geometer. Every number was recomputed independently, but theorems such as Gauss–Bonnet, Poincaré–Hopf and Fáry–Milnor and the general-relativity remarks are stated from standard knowledge and the cited sections, not computed.
- Real Analysis (docs/verification/real-analysis.md) has not been reviewed by an analyst. Every number was recomputed independently, but theorems such as Bolzano–Weierstrass, Heine–Cantor, Lebesgue’s criterion and Weierstrass approximation are stated from standard knowledge and the cited sections, and several lab-game sorts are decided by numerical sampling rather than proof.
- Complex Analysis (docs/verification/complex-analysis.md) has not been reviewed by an analyst. Every number was recomputed independently (contour integrals by direct quadrature), but its sources are cited by chapter only, and theorems such as Picard’s, Jordan’s lemma and the Nyquist criterion are stated from standard knowledge.
- The nine mathematics experiments (docs/verification/math-practicals.md) run real computations on teaching models. The SIR experiment is a textbook model for learning ODEs, not a forecast or health advice. Single runs use the browser’s seeded generator, so they differ from Python runs; the statistics and formulas agree.
- Progress made between content pack 17 and pack 18 may not have been saved (see the changelog for 2.0.0-m10); it cannot be recovered from the browser.
- 18 AP courses have no units yet: their current College Board CEDs were not retrieved, and no older framework is imported in their place.
- AP Statistics uses the five unit titles and weightings from the brief and published summaries of the 2026–27 CED; the CED itself was not readable from the build environment. Topic numbers inside units are The Atelier’s. Two-way-table topics are placed under Regression Analysis pending a check.
- AP Chemistry and AP Physics C units are the official titles given in the brief; topic structure waits for the CEDs. AP Biology keeps “Cell Structure and Function” for Unit 2 until the newest CED is checked.
- Outlines labelled “Outline written for The Atelier” are authored from standard syllabi, not copied from a particular university.
- Concept bridges are a small seed of the knowledge graph planned for Phase 6.
- See `docs/V2-AUDIT-AND-PLAN.md` for everything not yet implemented.

## Philosophy: scope and sources
- Philosophy is not tied to an exam framework. Its scope follows the Stanford Encyclopedia of Philosophy, the Internet Encyclopedia of Philosophy and standard introductions (Warburton, Kenny, Blackburn’s dictionary, Adamson). Lessons carry the same "Authored · not independently verified" label as the rest.
- Lesson links to the SEP and IEP go to each encyclopedia’s own search for the entry title, so they keep working if an entry moves; they were not fetched from this build environment.
- The canon is weighted toward Western philosophy, as most curricula are. Unit 3 covers philosophy in the Islamic world and Unit 8 Chinese and Indian philosophy, but African, Latin American and many other traditions are not yet covered.
- Dates for ancient philosophers are approximate and some (Laozi, Pythagoras) are traditional.

## Botanics: scope and safety
- Botanics is not tied to an exam framework. Its scope follows standard university botany and pharmacognosy texts (OpenStax *Biology 2e*; Evert & Eichhorn, *Raven Biology of Plants*; Evans, *Trease and Evans Pharmacognosy*; Heinrich et al., *Fundamentals of Pharmacognosy and Phytotherapy*; Dewick, *Medicinal Natural Products*; Nelson, Shih & Balick, *Handbook of Poisonous and Injurious Plants*). The sequence is original and the lessons carry the same "Authored · not independently verified" label as the rest.
- Lessons in Units 5–7 (pharmacognosy, phytopharmacology, medicinal and poisonous plants) open with a safety block saying the content is educational and not medical advice, and naming emergency numbers (112; UZEM 114 in Türkiye). `src/tests/botanics.test.ts` checks the block is first on every one of those lessons.
- Toxic-plant content covers identification, mechanism, symptoms, history and safety only. It deliberately gives no instructions for preparing, extracting, concentrating or dosing any plant, and no human lethal doses. A test checks for how-to phrasing.
- Evidence summaries for herbal medicines (Unit 7.1) are a fair reading of EMA monographs and published reviews as of writing; they are not kept up to date automatically and should be rechecked before relying on them.
- The plant portraits (foxglove, willow, deadly nightshade, poppy capsule) are schematic teaching plates, not identification keys. Never identify a plant from them.

## Content provenance
- Curriculum structures follow the College Board AP course frameworks for **scope only**. Unit and topic titles were reconstructed from memory of those frameworks and have not been checked against the current official documents. Verify before relying on them.
- Seed lessons and questions are labelled "Authored · not independently verified". Numeric answers are checked by the test suite; prose has not been reviewed by a subject expert.
- The eighteen botanical plates in `src/components/illustrations/PlantFigures.tsx` and the twelve philosophy plates in `PhilFigures.tsx` are original SVG, drawn from the structures and ideas they depict.
- The two reference images shared during design (an atom sketch and ink lab glassware) were used only as stylistic inspiration. They are not included in the repository, and all illustrations are original SVG.

## External integrations (not connected)
- **AI:** none. `src/ai/provider.ts` defines the boundary; its `available` flag is `false` and AI buttons are visibly disabled. Any future output must pass the review queue and be labelled unverified.
- **Cloud sync / accounts:** none. Data lives in this browser's `localStorage` only. Clearing site data loses it unless exported.

- **Edited lessons are not enriched.** A built-in lesson you have edited keeps your version when a content pack adds terms, examples or guided steps to it; you still get the new questions.
