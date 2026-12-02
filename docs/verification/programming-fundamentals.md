# Programming Fundamentals (Python): verification report

Date: 2026-12-02. Scope: the 33 topics of the built-in Programming Fundamentals course. That covers:
- the notes in `src/data/seed/notes/progA–progD.ts`;
- the per-topic references in `src/data/seed/notes/progRefs.ts`;
- the lab games in `src/bench/specs/prog1.ts` and `prog2.ts`;
- the three experiments in `src/practicals/experiments/prog.tsx`.

## 1. Every piece of code was run

A programming course can be checked more directly than a science course: its claims are about what code does. `docs/verification/programming_fundamentals_check.py` does not trust any answer in the notes. It runs the code.

1. `dump_prog_notes.ts` exports the note specs as JSON (through `vite-node`), so the script sees exactly the text the app shows.
2. Every fenced Python block, in the core text, worked examples, pitfalls, extensions, guided steps and questions, is executed in a fresh namespace inside a scratch folder (so file, CSV, JSON and module examples really write and import files). Then:
   - a block that ends with `# Output:` must print exactly the lines shown;
   - a block in a guided step or numeric question must print the step’s or question’s answer as its last line (or, for “how many lines” questions, that many lines);
   - a block marked `# raises SomeError` must raise that error;
   - test functions in blocks marked `# pytest` are called.
3. Every Git session is replayed with `bash -e` in a scratch repository (Git 2.43), and its output is compared.
4. The few numeric answers that have no code (for example “at most how many guesses for 1000 values?”) are recomputed by separate code in the script.
5. Every lab-game target and every practical model is recomputed in Python, including the floating-point drift (Python’s own `repr` of the sums), binary-search comparison counts and the Euler error.
6. The script fails if any numeric answer is not covered, or if it does not find exactly 33 topics.

**Result: 260 of 260 checks agree; 33 topics parsed; 0 numeric answers uncovered.** One block (a notebook run out of order, topic 1.2) is shown but not executed, because running it top to bottom is the very mistake it illustrates; its answer is checked by simulating the stated cell order. To rerun:

```
python3 docs/verification/programming_fundamentals_check.py
```

It needs Node, Python 3.10+ with NumPy, Matplotlib and pytest, and Git. It was run with Python 3.13 and NumPy 2.

**What the checks caught.** While the course was written, these wrong answers and outputs were found (most by running the code, a few by re-deriving them by hand) and fixed before this report:
- 4.1: `"mitochondria".find("ch")` is 4, not 3, so the guided answer is 13, not 12.
- 4.4: a grade-book question gave 480; Ada has 3 grades, Alan and Grace 1 each, so the answer is 580.
- 3.1: a question applied `len` twice, which raises `TypeError`; it was rewritten.
- 2.2: a leap-year count over 1890–1910 is 4, not 5.
- 7.2: the Euler logistic run with rΔt = 3.5 first goes negative at step 12, not step 1 (it overshoots, oscillates chaotically and only then dips below zero).
- 7.3: `split()` finds 6 words in the docstring, not 5, because “=” counts as a word (answer 8, not 7); and one comment line was too short to break the 79-character rule as intended.
- 8.1: a broadcasting question gives 95, not 101.
- 8.2: the spread question gives 14, not 12.
- 8.3: the logistic simulation prints `995.6 20.1`, not `995.9 14.2`; the text and the worked example now use the computed error (about 20, halving with Δt).
- 1.1 and 1.2: two “how many lines” questions were scored on the last printed value; the checker now counts lines.

The experiments are tested in `src/tests/practicals3.test.ts`: the browser’s sums of 0.1 equal CPython’s printed values bit for bit (0.9999999999999999 and 99.9999999999986), binary search on a million items needs 20 comparisons in the worst case, and error ÷ Δt for Euler’s method settles near 200. `src/tests/programming.test.ts` checks the topic count, the references, and that code blocks render verbatim (backslashes and blank lines kept).

## 2. The app now renders code

Lessons, questions and guided steps support fenced code blocks (```` ``` ````), rendered as `<pre><code>` with the text kept verbatim and no HTML injection (`src/components/Markdown.tsx`). Notes are written with the `py` and `sh` helpers in `progKit.ts`, which keep backslashes exactly as typed.

## 3. Sources for every topic

Each topic lists, as its references:

- **The Python Tutorial** (Python 3.12 documentation). Each topic cites the tutorial sections it covers by number and title, from the table of contents fetched on 2026-12-02 (chapters 1–10). The documentation is under the Python Software Foundation License 2, with examples under the Zero-Clause BSD licence. No text or examples were copied; all code in the course is original.
- **A. B. Downey, *Think Python*, 3rd edition** (free online; CC BY-NC-SA 4.0, confirmed on the book’s site). **Only chapter titles are cited.**
- **PEP 8** section headings (fetched 2026-12-02) where style is discussed.
- **Software Carpentry** lessons (CC BY 4.0) for version control and for the scientific-programming unit. These URLs were taken from search results and not fetched page by page.
- **Original papers, 27 in all**, each checked against Crossref on 2026-12-02 (author, title, journal, volume, pages and year all match): Turing (1936/37), Knuth (1984), Pérez and Granger (2007), Kluyver et al. (2016), Rule et al. (2019), Goldberg (1991), the IEEE 754-2019 standard, Dijkstra (1968), McCarthy (1960), Hoare (1961, Quicksort), Wickham (2014, tidy data), Broman and Woo (2018), Matsumoto and Nishimura (1998), Wilson et al. (2014 and 2017), Hoare (1969), Lee (2018), Taschuk and Wilson (2017), Ram (2013), Perez-Riverol et al. (2016), Harris et al. (2020), van der Walt et al. (2011), Hunter (2007), Weissgerber et al. (2015), Rougier et al. (2014), May (1976), Virtanen et al. (2020) and Sandve et al. (2013).

Turing’s paper is dated 1936 in the notes (when it was read) and 1937 in the reference (its Crossref publication year). The IEEE standard’s Crossref record has no issue year; the reference gives its approval year, 2019.

## 4. What was not verified

- **No expert review.** The notes were written for The Atelier and checked by running them. No programming instructor has reviewed them.
- **Python versions.** The code was run with Python 3.13. Everything targets Python 3.10 or later (`match` needs 3.10), but it was not run on each version. Output of `repr` for floats and the order of dictionaries are stable across these versions.
- **Platform details.** File-path examples were run on Linux. Windows paths, line endings and default encodings were not tested; the notes advise `encoding="utf-8"` and `newline=""` for that reason.
- **Two library outputs depend on versions.** The Matplotlib examples were run with the installed Matplotlib; histogram bin counts and image sizes are stable, but appearance may vary. The seeded NumPy simulation in 8.3 (about 30% extinction) depends on NumPy’s `default_rng` stream, which NumPy keeps stable but does not guarantee forever.
- **Claims cited but not recomputed.** Historical statements (Boole 1854, Shannon 1938, Simula 1967, Zeller’s *Why Programs Fail*), the size of CPython’s list over-allocation (“about 12%”), and the statement that the Collatz conjecture has been checked by computer beyond 10²⁰ are cited from general knowledge and were not checked against a source here.
- **Section-level mapping, not page-level.** References cite tutorial sections and book chapters; the notes were not compared line by line with them.
- **Practicals.** The three experiments run real computations, but the first step of each (how you print, which targets, which reference) changes the result through a stated rule, listed under “About this experiment”.
