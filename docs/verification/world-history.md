# World History: verification report

Date: 2026-12-03. Scope: the 33 periods of the built-in World History course:
- the notes in `src/data/seed/notes/whA–whD.ts`;
- the per-topic references in `src/data/seed/notes/whRefs.ts`;
- the lab games in `src/bench/specs/wh1.ts` and `wh2.ts`;
- the three experiments in `src/practicals/experiments/wh.tsx`.

Every period is written in original words and organised under the same nine lenses: regional context, political systems, economic structures, social organisation, science and technology, culture and art, primary sources, historical debates and multiple perspectives. A test checks that all nine headings appear in every period.

## 1. Every date in a numeric answer was checked against a source

History has no code to run, so `docs/verification/world_history_check.py` works differently from the science checks.

1. `dump_wh_notes.ts` exports the note specs as JSON through `vite-node`, so the script sees exactly the text the app shows.
2. A `FACTS` table lists each date or figure that any numeric answer depends on (137 are used), with the page it was checked against and how it was read:
   - **V**: read in the page’s own text;
   - **S**: read in a model-made summary of the page, because the fetch cut the text short (see section 3).

   Values given inside a question as a supposition (“suppose…”, “if…”), a definition or a physical constant (the 5,730-year half-life) are marked **G** in the script’s labels. They are not historical claims.
3. `MANUAL` recomputes all 165 numeric answers (two guided steps and three numeric questions per period) from those facts. BCE years are negative and there is no year 0, so a span from *a* BCE to *b* CE is *a* + *b* − 1. Day counts (for example 28 June 1914 to 11 November 1918 = 1,597 days) use Python’s calendar.
4. Every lab-game dial is recomputed: the best setting on the dial’s grid must land within a quarter of the tolerance, and the start must not already be right. Each year dial’s target is checked against `FACTS` or a named page.
5. The experiments’ models are checked independently with NumPy:
   - **radiocarbon**: 20,000 Poisson counts per age give mean ages within a tenth of a sigma of the truth and an age spread within 5% of τ/√N (τ = 5,730 / ln 2 ≈ 8,267 years);
   - **source-survival**: binomial survival matches the closed form 5000·0.9ᶜ / (5000·0.9ᶜ + 9500·0.6ᶜ) to within 0.005;
   - **tree-rings**: a separate cross-dating simulation (its own climate series and noise, correlation by sliding window) confirms that success rises with sample length, below 60% at 10 rings and above 95% at 80 rings.
6. The script fails if any numeric answer is not covered, if a fact used is not marked V or S, or if it does not find exactly 33 periods.

**Result: 409 of 409 checks agree; 33 periods parsed; 165 numeric answers, 0 not covered.**

To rerun:

```
python3 docs/verification/world_history_check.py
```

It needs Node and Python 3.10+ with NumPy. Set `WH_QUIET=1` to print only failures.

### What the checks caught

These were found while the course was written, and fixed before this report:

- **1.3 (Neolithic).** The start of farming is now about 9000 BCE (the page checked gives 9000 BC, with emmer wheat at 9300 BCE); the guided step’s answer is 10,999 years.
- **2.2 (Egypt).** The New Kingdom’s end (1070 BCE in the draft) was not on the pages checked, which give 1077 BCE. The guided step now uses its verified start (1550 BCE) instead.
- **2.3 (Indus).** The end of the mature Harappan phase (1900 BCE) was not on the pages checked. The guided step now uses the verified abandonment by about 1700 BCE (900 years).
- **2.4 (early China).** The Warring States start (475 BCE) was not checked; the question now asks for Zhou to Qin (825 years).
- **3.4 and 4.6.** Figures that were not checked (an edict’s casualty counts, a pepper price ratio) are now framed as suppositions.
- **Lab games.** Order rounds no longer print each event’s date, which made them a sort of numbers.

The experiments are also tested in `src/tests/practicals3.test.ts`, the lab games in `src/tests/benches.test.ts`, and the course structure, lenses, content notes and references in `src/tests/worldhistory.test.ts`. A Playwright run opened all 33 lab games, the three experiments, a lesson and the course page with no page errors, and the phone layout had no horizontal scroll.

## 2. Sources for every period

- **OpenStax World History, Volume 1 (to 1500) and Volume 2 (from 1400)**, by A. Kordas, R. J. Lynch, B. Nelson and J. Tatlock. Their licence is CC BY-NC-SA 4.0, so they are cited by title only and no text is copied. Units 1–4 cite Volume 1 and units 5–8 cite Volume 2. Every period also cites the Chapter 1 sections “Primary Sources” and “Causation and Interpretation in History”, whose titles were read on the books’ pages on 2026-12-03.
- **The Wikipedia pages used to check dates** (cited by title, CC BY-SA 4.0, no text copied), 22 in all. In the first batch:
  - Human history, Human timeline, Timeline of prehistory;
  - Timeline of ancient history, Ancient history, Timeline of Middle Eastern history, Timeline of ancient Greece;
  - Timeline of the Middle Ages, Middle Ages, Early modern period.

  In the second batch:
  - Mali Empire, Timeline of Baghdad, Timeline of Chinese history, Timeline of historic inventions;
  - Atlantic slave trade, Age of Enlightenment, 19th century, Timeline of French history, Timeline of geopolitical changes (1500–1899);
  - Timeline of the 20th century, Key events of the 20th century, Timeline of the 21st century.

  Each period lists the two to four pages that cover its dates.

All wording, questions and games are original.

## 3. What was not verified

- **No expert review.** No historian has reviewed the notes. The interpretive parts (debates and perspectives) are summaries of well-known positions, written for the course.
- **OpenStax chapter and section titles.** The books’ table of contents beyond Chapter 1 could not be read from the build environment, so periods cite the volumes rather than particular chapters.
- **Dates checked through a summary (marked S).** For some long pages the fetch cut the text short, and the date was read in a model-made summary of the page. That covers:
  - the slave-trade totals (12,521,339 embarked, 10,702,652 disembarked; the page’s lead gives “about 12.75 million”, which conflicts);
  - the Haitian Revolution’s start (1791), the Stockton and Darlington Railway (1825), the First Opium War (1839–1842) and Adwa (1896);
  - 7 July 1937, Hiroshima and Nagasaki (6 and 9 August 1945) and the end of the war in 1945;
  - the Truman Doctrine (1947), NATO (1949), Korea (1950–1953), Indian independence (1947), the fall of Saigon (1975, which one timeline omits) and the Soviet Union’s dissolution (1991).
- **Dates and figures in the prose only, not checked against a page.** They are standard textbook dates but were not found on the pages fetched, so no numeric answer uses them:
  - Lucy (3.2 million years), the Oldowan (2.6 million years), the Rosetta Stone (196 BCE, deciphered 1822), the Long Count start (3114 BCE), the Aryabhatiya (499), Ezana’s conversion (330s);
  - the Warring States start (475 BCE), the New Kingdom’s end (1070 BCE), the mature Harappan end (about 1900 BCE), the Indus weight (0.871 g) and brick ratio;
  - the start of the Punic Wars (264 BCE), the content of individual laws in Hammurabi’s code, the Deir el-Medina strike, Alexander at the Indus (326 BCE), citizenship for free men (212 CE), Ashoka’s casualty figures;
  - Bi Sheng’s movable type (the pages disagree: 1041 or 1088), Angkor Wat, the Delhi Sultanate (1206), the Statute of Labourers (1351) and Peasants’ Revolt (1381), the Rhineland massacres (1096), Great Zimbabwe’s excavation, Dunhuang’s sealing, the Baghdad paper mill;
  - Galileo (1610), the Royal Society (1660), Suleiman, the fall of Tenochtitlan (1521), Kant’s essay (1784), Watt’s patent (1769), the Liverpool and Manchester Railway (1830), the Treaty of Nanking (1842), Olympe de Gouges (1791), Equiano’s autobiography (1789);
  - the People’s Republic of China (1949), the Universal Declaration of Human Rights (1948), the Bandung Conference, the Berlin Wall, the Cuban missile crisis, Ghana (1957), 1960 as the “Year of Africa”, apartheid’s dates, Mandela’s election (1994), the WTO (1995), the Paris Agreement and the 8-billion population milestone.
- **General knowledge in lab games.** Matching rounds use well-known associations, such as crops and their homelands, scholars and their fields, capitals and dynasties, and documents and revolutions. Pick rounds use broad historical judgements, such as civilian deaths exceeding military deaths in the Second World War. These were not checked against a page.
- **The experiments are models.** They simulate measurements with the browser’s seeded generator:
  - Radiocarbon ages are uncalibrated, and only counting error is modelled.
  - The tree-ring chronology and its years are invented for the exercise.
  - The writing and survival rates in the archive model are illustrative, not measured.
- **Content notes.** The topics on colonialism and the slave trade (5.4) and on the Second World War and the Holocaust (7.2) carry a content note. They describe atrocities factually and do not show graphic material.
