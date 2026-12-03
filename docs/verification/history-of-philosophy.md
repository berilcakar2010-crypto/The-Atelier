# History of Philosophy: verification report

Date: 2026-12-03. Scope: the 51 topics of the built-in History of Philosophy course:
- the notes in `src/data/seed/notes/hpA–hpF.ts`;
- the per-topic references in `src/data/seed/notes/hpRefs.ts`;
- the lab games in `src/bench/specs/hp1.ts` and `hp2.ts`;
- the three experiments in `src/practicals/experiments/hp.tsx`.

The course has twelve units: Greek, Indian, Chinese, Islamic and medieval philosophy; early modern philosophy; the Enlightenment; German idealism; existentialism; phenomenology; analytic philosophy; and contemporary philosophy. Every topic is written in original words under the same seven headings: context, central question, key ideas, an argument, primary texts, objections and debates, and connections. A test checks that all seven headings appear in every topic.

## 1. Every date in a numeric answer was checked against a source

Philosophy has no code to run, so `docs/verification/history_of_philosophy_check.py` works like the World History check.

1. `dump_hp_notes.ts` exports the note specs and the lab-game data as JSON through `vite-node`, so the script sees exactly what the app shows.
2. `PEOPLE` (68 philosophers) and `EVENTS` (14 dated events) list every date that a numeric answer or a lab game uses. Each has the page it was checked against and how it was read:
   - **V**: read in the page’s own text;
   - **S**: read in a model-made summary of the page, because the fetch cut the text short (see section 3).

   Values given inside a question are marked **G** in the script’s labels. These include suppositions (“suppose…”), definitions, and counts taken from the text being studied (37 + 44 chapters of the *Daodejing*, Cook Ding’s nineteen years, thirty spokes). They are not historical claims.
3. `MANUAL` recomputes all 255 numeric answers (two guided steps and three numeric questions per topic). BCE years are negative and there is no year 0. Most answers are lifespans and spans between dated lives; the rest are logic and probability, such as:
   - truth-table rows and truth functions;
   - syllogistic moods;
   - Laplace’s rule of succession;
   - Bayes’ rule;
   - the jury theorem;
   - prisoner’s dilemma payoffs;
   - the rate of surplus value;
   - QALYs.
4. The lab games are built from a single year table (`HP_YEARS`), and the script checks it entry by entry against `PEOPLE`. It also checks:
   - **Chronology rounds** (41 of them): each must follow strictly increasing birth years. The same rule is enforced when the app loads, so a wrong order throws an error.
   - **Year dials** (34 of them): each must land on its checked date, be reachable on its grid, and not start on the answer.
   - **The other 14 dials**: each is recomputed from its formula.
5. The experiments are checked independently with NumPy:
   - **validity-table**: 20,000 random two-premise forms per size agree with (7/8)^(2ⁿ) to within 0.01. Brute force confirms that modus ponens is valid and affirming the consequent is not.
   - **iterated-dilemma**: a separately written round-robin of the same five strategies confirms two results. Always defect beats tit for tat in one-shot matches, and tit for tat wins all five 100-round tournaments.
   - **condorcet-jury**: 50,000 binomial juries per size agree with the exact sum to within 0.01.
6. The script fails in any of these cases:
   - a numeric answer is not covered;
   - a date used is not marked V or S;
   - the lab games’ year table disagrees with the checked dates;
   - it does not find exactly 51 topics.

**Result: 518 of 518 checks agree; 51 topics parsed; 255 numeric answers, 0 not covered; 82 dated people and events used.**

To rerun:

```
python3 docs/verification/history_of_philosophy_check.py
```

It needs Node and Python 3.10+ with NumPy. Set `HP_QUIET=1` to print only failures.

### What the checks caught

These were found while the course was written, and fixed before this report:

- **Aquinas’s birth.** The page checked gives 1221, not the usual 1225. So no answer or game uses his birth year; only his death (1274) is used.
- **Han Fei.** Only his death (233 BCE) was found, so his birth is not used.
- **The Black Death.** Its start (1347) was not among the checked dates. The Ockham question now uses its end (1350).
- **al-Kindī and al-Fārābī.** Their birth years differ between the two pages (805 or 801, and 873 or 870). Only their deaths and the order of their births are used, and both pages agree on those.

The experiments are also tested in `src/tests/practicals3.test.ts`, the lab games in `src/tests/benches.test.ts`, and the course structure, headings, sources, questions and chronologies in `src/tests/historyofphilosophy.test.ts`. A Playwright run with no page errors opened:
- all 51 lab games;
- the three experiments;
- a lesson;
- the course page.

The phone layout had no horizontal scroll, and saving stays well within the browser’s storage.

## 2. Sources for every topic

- **Stanford Encyclopedia of Philosophy (SEP).** Every topic cites the SEP entries that cover it, by entry title and address, with no text copied. 111 distinct entries are cited. Each entry’s title and address were confirmed on 2026-12-03 in one of two ways:
  - in the SEP table of contents;
  - in search results that showed the entry’s own page title.

  Where only an archived edition surfaced (Epicurus, Stoicism, Hobbes’s moral and political philosophy, Schopenhauer, Jaina philosophy, Wollstonecraft, Sartre, Merleau-Ponty, Nietzsche’s life and works, feminist epistemology), that edition is linked. Some topics with no entry of their own cite the nearest confirmed entries:
  - Ibn Khaldūn cites *Medieval Political Philosophy*;
  - Rāmānuja and Madhva cite *Concepts of God* and *Mysticism*;
  - Nyāya cites *Epistemology in Classical Indian Philosophy*;
  - applied ethics cites *Original Position* and *International Distributive Justice*.
- **The pages used to check dates** (cited by title, CC BY-SA 4.0, no text copied):
  - Timeline of Western philosophers;
  - Timeline of Eastern philosophers;
  - Islamic philosophy;
  - the chronology of the SEP entry *Classical Indian Philosophy of Language*.

  Eight pages that were already checked for World History supply event dates:
  - Age of Enlightenment;
  - Timeline of French history;
  - Middle Ages;
  - Timeline of the Middle Ages;
  - Early modern period;
  - Timeline of ancient history;
  - 19th century;
  - Key events of the 20th century.

All wording, questions and games are original.

## 3. What was not verified

- **No expert review.** No philosopher has reviewed the notes. Summaries of arguments, objections and debates are written for the course in standard textbook form. Quotations are well-known short phrases (for example “I think, therefore I am”), not checked against a particular translation.
- **SEP entries were confirmed by title, not read.** The entries are cited as further reading on each topic. Their content was not compared with the notes.
- **Dates read through a summary (marked S).** For the Western timeline’s twentieth-century section the fetch cut the text short, and the dates were read in a model-made summary of the page. That covers:
  - Heidegger, Sartre, Beauvoir and Camus;
  - Merleau-Ponty and Wittgenstein;
  - Carnap, Ayer, Quine, Austin and Ryle;
  - Fanon.

  It also covers the *Muqaddimah*’s first draft (1377) and, as in World History, the end of the Second World War (1945).
- **Ancient dates are traditional or approximate.** Dates such as Thales 624–546 BCE, Confucius 551–479 BCE and Mahāvīra 599–527 BCE are the ones the pages give. Scholars dispute many of them, and the notes say “c.” or “traditionally”. Akshapada Gautama is dated to the 2nd century BCE on one page and the 2nd century CE in the SEP chronology, so no answer uses him.
- **Dates and details in the prose only, not checked against a page.** No numeric answer uses them:
  - **Ancient:** the Buddha’s dates; Laozi’s and Zhuangzi’s centuries (given only as centuries); Aristotle’s 158 constitutions; Milo the wrestler; Gārgī in the Upanishads; Umāsvāti; Gaṅgeśa in the 14th century; Hunayn ibn Isḥāq; al-Ghazālī’s three condemned theses; Ibn Rushd’s service at the Almohad court; Ibn Khaldūn meeting Timur.
  - **Medieval and early modern:** Anselm as archbishop; Ockham at Avignon and in Munich; Spinoza and Leibniz meeting in 1676; the Lisbon earthquake and Voltaire; Elisabeth of Bohemia’s letters; Molyneux’s problem.
  - **Modern:** Kant’s Königsberg life; Burke and the *Rights of Men* (1790); Fichte’s atheism dispute; Nietzsche’s Basel chair at 24 and collapse in 1889; Heidegger’s Nazi party membership in 1933; Husserl’s exclusion; Ryle’s *The Concept of Mind* (1949).
  - **Twentieth century and after:** the Vienna Circle’s years; Peter Singer’s birth year (1946); Zera Yacob, Du Bois, Wiredu, Hountondji, Crenshaw, Fricker, Gilligan, Butler, Young, Pateman and Mills; the publication years of all the works named.
- **General knowledge in lab games.** Matching and sorting rounds use standard associations: thinkers and their ideas, schools and their sayings, and the classification of arguments, judgements and theories. Pick rounds use standard readings, for example of al-Ghazālī on causation or Singer’s argument. These were not checked against a page.
- **Applied ethics.** The QALY, trolley and charity examples are teaching cases with supposed numbers, not data. Debates are presented with their main positions; the course does not take sides.
- **The experiments are models.** They run real computations in the browser with a seeded generator:
  - The argument forms are random truth tables, not arguments from texts.
  - The tournament uses five fixed strategies.
  - The juries are idealised: independent voters with equal competence.

  The limits are stated under each experiment.
