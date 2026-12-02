# The Atelier

A personal academic learning and experimental research environment: a place to study any subject in depth, explore it visually, experiment with it, and prove understanding through evidence rather than reading.

Visual identity: vintage scientific engraving (copperplate hatching, ruled plates, serif headings) in a burgundy, camel, paper and ink palette.

## Run it

```bash
npm install
npm run dev        # development server
npm test           # engine and seed-content tests (vitest)
npm run build      # type check + production build into dist/
npm run preview    # serve the production build
```

The build uses relative paths, so `dist/` can be opened from any static host.

## Open it on a phone or tablet

Every push to `main` is built and published by GitHub Actions (`.github/workflows/pages.yml`) to:

https://berilcakar2010-crypto.github.io/The-Atelier/

One-time setup: in the repository's **Settings → Pages**, set **Source** to **GitHub Actions**. Open the link in the tablet's browser and use *Add to Home screen* to get an app icon. Data is stored in that browser only, so use Settings → Export to move it between devices.

## What is in this first version

- **Overview**: today's recommended work, mastery distribution, due reviews, recent activity.
- **Academic Catalog**: eight faculties, their departments and 208 courses with depth levels, curricula, relations and search; add any course to My Academy to edit and study it.
- **AP Academy**: every AP course with its framework version and status.
- **My Academy**: create, edit, archive, import and export subjects; editable hierarchy Subject → Course → Unit → Chapter → Topic → Subtopic; outline-to-draft review queue.
- **Learning Paths**: interactive prerequisite graph per subject, coloured by mastery state.
- **Study Room**: a reusable lesson interface (Theory, Visual exploration, Guided practice, Independent practice) with a lesson editor. Every topic has at least a study note; five have full lessons.
- **Laboratory**: a topic bench (a short sorting, ordering, matching or slider game) for every Biology, Calculus, Statistics, Botanics and Philosophy topic, five hands-on practicals played step by step (catalase foam, potato osmosis, gel electrophoresis, bead sampling, filling flasks) and five explorers (enzyme kinetics, derivative, Riemann sums, CLT, confidence-interval coverage). All record to the notebook.
- **Assessment Center**: diagnostic, topic and mixed sessions with detailed feedback per answer.
- **Knowledge Library** and **Research Notebook**: references, definitions and your own notes, linked to topics.
- **Progress & Analytics**: mastery over time, accuracy by item type, weak spots.
- **Settings**: configurable mastery criteria, export / restore / reset.

Built-in subjects: AP Biology, AP Calculus BC, AP Statistics and **Botanics** (plant structure and anatomy, physiology, diversity and taxonomy, pharmacognosy, phytopharmacology, and medicinal and poisonous plants) and **Philosophy** (philosophers and their lives, schools and movements, all the main branches, logic, world traditions, a lexicon and a timeline). Nothing is hardcoded to them: any subject can be created.

Botanics lessons on drugs, pharmacology and toxicology open with a safety notice: the content is educational (identification, chemistry, mechanism, symptoms, history, safety), it is not medical advice, and it gives no preparation, extraction or dosing instructions.

See [ARCHITECTURE.md](ARCHITECTURE.md), [LIMITATIONS.md](LIMITATIONS.md) and [CHANGELOG.md](CHANGELOG.md).
