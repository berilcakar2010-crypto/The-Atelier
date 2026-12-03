import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';
import { py, r } from './progKit';

/**
 * Research Methodology Units 3–4: literature review; hypotheses and theory.
 * Every code block and numeric answer is executed or recomputed by
 * docs/verification/research_methodology_check.py.
 */
export const rmB: NoteSpec[] = [
  /* ---------------- Unit 3: Literature Review ---------------- */
  {
    id: 'rm-u3-3-1',
    title: 'Searching Databases',
    core: r`A literature search should be **systematic** (planned and recorded) so that you, or anyone else, could run it again and get the same results.

**Where to search.** Use subject databases first: PubMed/MEDLINE for medicine and biology, PsycINFO for psychology, ERIC for education, IEEE Xplore for engineering, plus multidisciplinary indexes such as Web of Science and Scopus. Google Scholar is broad and finds grey literature, but its results cannot be fully reproduced or exported, and it is a poor *sole* source for systematic searching (Gusenbauer and Haddaway, 2020).

**Building a search.**
1. Split the question into **concepts** (for PICO: population, intervention, outcome).
2. For each concept, list **synonyms**, spellings and related terms: *adolescent, teenager, youth*.
3. Combine synonyms with **OR** (widens), concepts with **AND** (narrows). Use **NOT** sparingly, because it can drop relevant records.
4. Use **truncation** (\`adolescen*\` finds adolescent, adolescents, adolescence), **phrase search** (\`"sleep quality"\`) and **field tags** (title/abstract only).
5. Add **controlled vocabulary** where the database has it, such as MeSH in PubMed, which indexes papers by concept whatever words the authors used.

\`(adolescen* OR teen* OR youth) AND ("social media" OR Instagram OR TikTok) AND (sleep*)\`

**Recall and precision.** A search is judged like a classifier. *Recall* (sensitivity) is the fraction of all relevant papers it finds; *precision* is the fraction of retrieved papers that are relevant. Systematic reviews favour recall and accept low precision, then screen by hand.

Boolean logic is set logic:

${py`
teen = {1, 2, 3, 4, 5, 6, 7, 8}        # records matching the population terms
social = {2, 3, 5, 8, 9, 10, 11}       # records matching social-media terms
sleep = {3, 5, 6, 8, 10, 12}           # records matching sleep terms
hits = (teen & social) & sleep         # AND = intersection
broad = teen | social                  # OR = union
print(sorted(hits), len(broad))

relevant = {3, 5, 8, 12}               # what a perfect search would return
recall = len(hits & relevant) / len(relevant)
precision = len(hits & relevant) / len(hits)
print(recall, precision)
# Output:
# [3, 5, 8] 11
# 0.75 1.0
`}

Record 12 is relevant but was missed: it matched the sleep terms but none of the population terms, perhaps because its authors wrote “young people”. Adding synonyms raises recall.

**Record the search.** Save the exact strings, database names, platforms, dates and numbers of hits. Searching several databases returns duplicates; remove them (by DOI, or title and year) before screening, and report how many were removed.`,
    terms: [
      ['Boolean operators', 'AND, OR and NOT, which combine search terms as set intersection, union and difference.'],
      ['Truncation', 'A wildcard (often *) that matches any ending of a word stem.'],
      ['Controlled vocabulary', 'A database’s fixed list of subject headings (such as MeSH) assigned to each record by indexers.'],
      ['Recall of a search', 'The fraction of all relevant records that the search retrieves.'],
      ['Precision of a search', 'The fraction of retrieved records that are relevant.'],
      ['Grey literature', 'Research not published in commercial journals: theses, reports, preprints, conference abstracts.'],
    ],
    math: [
      [r`\text{recall}=\frac{|R\cap S|}{|R|},\qquad \text{precision}=\frac{|R\cap S|}{|S|}`, 'For relevant set R and retrieved set S.'],
      [r`|A\cup B|=|A|+|B|-|A\cap B|`, 'Counting the union of two result sets, as when merging databases.'],
    ],
    example: {
      title: 'Planning a search',
      q: 'Question: “In older adults, does resistance training improve balance?” Write the concept blocks and a search string.',
      a: 'Concepts: older adults; resistance training; balance. Synonyms: (aged OR elderly OR "older adult*" OR senior*); ("resistance training" OR "strength training" OR "weight training"); (balance OR "postural control" OR falls). String: block 1 AND block 2 AND block 3, run in title/abstract fields, plus the MeSH headings "Aged", "Resistance Training" and "Postural Balance" in PubMed. Record the date and number of hits for each database.',
    },
    pitfall: ['If the first search returns 3,000 hits, add more AND terms until it returns 30.', 'Narrowing a search until it is convenient sacrifices recall: relevant studies that used other words are lost. For a systematic review, screen more rather than search less; for a quick background search, accept that you may miss things and say so.'],
    extension: ['Citation searching', 'Backward citation searching (reading the reference lists of key papers) and forward searching (finding later papers that cite them, in Web of Science, Scopus or Google Scholar) find studies that keyword searches miss, especially in fields with inconsistent terminology.'],
    checks: [
      { p: r`A search retrieves 200 records, of which 40 are relevant. There are 50 relevant records in total. What is its recall?`, hint: 'Relevant found ÷ relevant existing.', num: 0.8, tol: 0, why: '40/50 = 0.8; its precision is only 40/200 = 0.2.' },
      { p: r`What does this print?

${py`
pubmed = {'10.1/a', '10.1/b', '10.1/c', '10.1/d'}
scopus = {'10.1/c', '10.1/d', '10.1/e'}
print(len(pubmed) + len(scopus) - len(pubmed | scopus))
`}`, hint: 'How many records appear in both?', num: 2, tol: 0, why: 'Two DOIs appear in both databases, so 2 duplicates are removed: 7 records become 5.' },
    ],
    qs: [
      nq('application', r`Database A returns 340 records and database B 260; 110 are in both. How many unique records are there to screen?`, 490, 0, r`$340+260-110=490$.`, 'Removing duplicates'),
      nq('application', `What does this print?

${py`
a = set(range(0, 60))
b = set(range(40, 100))
c = set(range(50, 70))
print(len((a | b) & c))
`}`, 20, 0, '(A OR B) covers 0–99, and AND C keeps 50–69: 20 records.', 'Boolean logic'),
      nq('application', r`A search finds 30 of 120 relevant studies and returns 60 records. What is its precision?`, 0.5, 0, '30/60 = 0.5 (and its recall is only 0.25).', 'Precision of a search'),
      mc('concept', 'Which change most increases the recall of a search?', [
        ['Adding synonyms for each concept, joined with OR', 'Correct: OR widens each concept block.'],
        ['Adding another concept with AND', 'AND narrows the search and lowers recall.'],
        ['Restricting to the title field', 'That narrows the search.'],
        ['Adding NOT to exclude reviews', 'NOT removes records and can drop relevant ones.'],
      ], 'OR widens, AND narrows.', 'Recall', 1),
      mc('transfer', 'A student searches only Google Scholar and takes the first 20 results for a systematic review. What is the main problem?', [
        ['The search cannot be reproduced or shown to be comprehensive', 'Correct: the ranking is opaque and results change; systematic reviews need recorded searches of several databases.'],
        ['Google Scholar has no peer-reviewed papers', 'It indexes many peer-reviewed papers.'],
        ['Twenty papers is always too many', 'The number should follow from the search, not be fixed.'],
        ['Google Scholar cannot search titles', 'It can; that is not the issue.'],
      ], 'Systematic means planned, recorded and reproducible.', 'Choosing databases'),
      mc('interpretation', 'A review reports “we searched PubMed” with no dates, strings or numbers of hits. What can a reader conclude?', [
        ['The search cannot be checked or repeated, so its completeness is unknown', 'Correct: reporting standards such as PRISMA ask for the full strategy.'],
        ['The search was certainly comprehensive', 'Nothing in the report shows that.'],
        ['The review must be fraudulent', 'Poor reporting is common and not evidence of fraud.'],
        ['PubMed alone is always enough', 'It misses many journals outside biomedicine.'],
      ], 'Report the search so others can repeat it.', 'Reporting a search', 3),
    ],
  },
  {
    id: 'rm-u3-3-2',
    title: 'Reading Papers Efficiently',
    core: r`You cannot read every relevant paper closely, and you do not need to. Read in **passes**, deciding after each whether to continue (Keshav, 2007).

1. **First pass (5–10 minutes).** Title, abstract, introduction’s last paragraph, section headings, figures and their legends, conclusion, and a glance at the references. Decide: what kind of paper is it, is it relevant, are the main claims plausible?
2. **Second pass (about an hour).** Read the whole paper but skip proofs and details. Study figures and tables closely: axes, units, error bars, sample sizes. Note key references to follow up.
3. **Third pass (hours).** Rebuild the work in your head: could you reproduce the analysis? What assumptions are hidden? What would you have done differently? Needed only for papers central to your work, or to review.

**Critical appraisal questions** (after Greenhalgh, 1997):
- What was the research question, and was the design right for it?
- Who were the participants, how were they recruited, and to whom do results generalise?
- Was there a comparison group? Was assignment random and concealed? Were assessors blinded?
- Were outcomes defined in advance and measured validly?
- How large are the effects, and how precise (confidence intervals)? Are they practically important?
- Do the conclusions follow from the results, or go beyond them?
- Who funded the work, and are conflicts of interest declared?

**Turning reported results into useful numbers.** Papers often give relative effects; readers need absolute ones. If 10% of a control group and 8% of a treated group have a heart attack, the *relative risk reduction* is 20%, but the *absolute risk reduction* is 2 percentage points, and the *number needed to treat* is 1/0.02 = 50.

${py`
control_risk, treated_risk = 0.10, 0.08
rr = treated_risk / control_risk
arr = control_risk - treated_risk
print(f'RR {rr:.2f}  RRR {1 - rr:.0%}  ARR {arr:.3f}  NNT {1 / arr:.0f}')
# Output:
# RR 0.80  RRR 20%  ARR 0.020  NNT 50
`}

The same 20% relative reduction would mean an NNT of 5,000 if the baseline risk were 0.1%. Always ask: relative to what?

**Keep notes as you read.** For each paper record the question, design, sample, main result with its uncertainty, limitations and how it relates to your question. A synthesis matrix (topic 3.3) builds directly on these notes.`,
    terms: [
      ['Three-pass reading', 'Reading a paper in increasingly detailed passes, deciding after each whether to continue.'],
      ['Critical appraisal', 'Systematic judgement of a study’s validity, results and relevance.'],
      ['Relative risk (RR)', 'Risk in the treated group divided by risk in the control group.'],
      ['Absolute risk reduction (ARR)', 'Risk in the control group minus risk in the treated group.'],
      ['Number needed to treat (NNT)', 'How many people must be treated for one to benefit: 1/ARR.'],
      ['Conflict of interest', 'A financial or personal interest that could bias the conduct or reporting of research.'],
    ],
    math: [
      [r`\text{RR}=\frac{p_T}{p_C},\qquad \text{RRR}=1-\text{RR}`, 'Relative risk and relative risk reduction.'],
      [r`\text{ARR}=p_C-p_T,\qquad \text{NNT}=\frac{1}{\text{ARR}}`, 'Absolute risk reduction and number needed to treat.'],
    ],
    example: {
      title: 'A headline under appraisal',
      q: 'A press release says a supplement “halves the risk of a rare cancer”. The paper reports 4 cases in 10,000 people taking it and 8 in 10,000 on placebo. Appraise the claim.',
      a: 'RR = 0.5, so “halves” is accurate in relative terms. But ARR = 8/10,000 − 4/10,000 = 0.0004 and NNT = 2,500: 2,500 people take the supplement for one fewer case. With 12 events in total the estimate is also very imprecise (its confidence interval will be wide). The absolute numbers and the uncertainty belong in any honest summary.',
    },
    pitfall: ['Reading a paper means reading it from start to finish.', 'Most papers you meet only need a first pass. Reading every paper fully wastes time you need for the few that matter most; the art is deciding quickly which those are.'],
    extension: ['Reporting guidelines as reading checklists', 'Reporting guidelines (CONSORT for trials, STROBE for observational studies, PRISMA for reviews) list what a paper should report. Used in reverse, they are checklists for spotting what a paper leaves out.'],
    checks: [
      { p: r`Risk is 0.20 in the control group and 0.15 with treatment. What is the NNT?`, hint: '1 / (0.20 − 0.15).', num: 20, tol: 0, why: 'ARR = 0.05, so NNT = 20.' },
      { p: r`What does this print?

${py`
pc, pt = 0.004, 0.003
print(round(1 / (pc - pt)))
`}`, hint: 'ARR is 0.001.', num: 1000, tol: 0, why: 'A 25% relative reduction at low baseline risk gives an NNT of 1,000.' },
    ],
    qs: [
      nq('application', r`In a trial, 30 of 200 control patients and 18 of 200 treated patients have the outcome. What is the relative risk reduction (as a decimal)?`, 0.4, 0, r`Risks 0.15 and 0.09; RR = 0.6; RRR = 0.4.`, 'Relative risk reduction'),
      nq('application', `What does this print?

${py`
control_events, control_n = 30, 200
treated_events, treated_n = 18, 200
arr = control_events / control_n - treated_events / treated_n
print(round(1 / arr, 1))
`}`, 16.7, 0, 'ARR = 0.15 − 0.09 = 0.06, so NNT ≈ 16.7: treat about 17 people to prevent one outcome.', 'Number needed to treat'),
      nq('application', r`A paper takes 5 minutes for a first pass, 60 for a second and 240 for a third. You must triage 40 papers: all get a first pass, 10 a second pass and 2 a third. How many minutes does this take?`, 1280, 0, r`$40\times5+10\times60+2\times240=200+600+480=1280$ minutes, about 21 hours. Reading all 40 to the third pass would take 160 hours.`, 'Triage'),
      mc('concept', 'What is the main purpose of the first pass through a paper?', [
        ['To decide quickly whether the paper is relevant and worth reading further', 'Correct: the first pass is triage.'],
        ['To check every calculation', 'That is a third-pass activity.'],
        ['To memorise the methods', 'Unnecessary at this stage.'],
        ['To write the review', 'Writing comes after reading and synthesis.'],
      ], 'Pass one is for deciding.', 'Three-pass reading', 1),
      mc('transfer', 'A study of a new teaching app reports large gains, but only students whose teachers volunteered were included. Which appraisal question exposes the main issue?', [
        ['Who were the participants, and to whom do the results generalise?', 'Correct: volunteer teachers may differ systematically from others.'],
        ['Was the p-value below 0.05?', 'Significance does not address selection.'],
        ['Were the figures in colour?', 'Irrelevant to validity.'],
        ['Was the paper long enough?', 'Length says nothing about validity.'],
      ], 'Selection of participants limits generalisation.', 'Appraisal'),
      mc('interpretation', 'A drug reduces a risk from 2% to 1%. Which summary is most informative?', [
        ['Risk halves (from 2 in 100 to 1 in 100); about 100 people must be treated to prevent one case', 'Correct: relative and absolute effects together.'],
        ['The drug halves the risk', 'True but incomplete: it hides the small absolute benefit.'],
        ['The drug prevents 1% of cases', 'Ambiguous: 1 percentage point, not 1% of cases.'],
        ['The drug has no meaningful effect', 'A halving can matter; the absolute numbers let readers judge.'],
      ], 'Report both relative and absolute effects.', 'Absolute versus relative', 3),
    ],
  },
  {
    id: 'rm-u3-3-3',
    title: 'Synthesising Literature',
    core: r`A literature review is not a list of summaries (“Smith found…; Jones found…”). It **synthesises**: it groups studies by idea, compares their findings and methods, explains disagreements and identifies the gap your study fills.

**A synthesis matrix** organises notes by theme rather than by paper: rows are studies, columns are themes or variables (design, sample, measure, finding, limitation). Reading down a column shows what the literature says about one theme, and where it disagrees.

**Kinds of review** (Grant and Booth, 2009, list fourteen):
- *Narrative review*: an expert overview, flexible but open to selective citation.
- *Systematic review*: a predefined question, protocol, comprehensive search, explicit inclusion criteria, risk-of-bias assessment and transparent synthesis, reported following PRISMA 2020 (Page et al., 2021).
- *Meta-analysis*: the statistical combination of results from several studies, usually inside a systematic review.
- *Scoping review*: maps the extent and kind of evidence on a broad topic.

**Meta-analysis: the idea.** Each study gives an effect estimate $y_i$ with standard error $s_i$. The **fixed-effect** estimate weights each study by its precision $w_i=1/s_i^2$. **Heterogeneity** asks whether studies disagree more than chance allows: Cochran’s Q compares each study to the pooled estimate, and $I^2=\max(0,(Q-\text{df})/Q)$ is the share of variation due to real differences (Higgins and Thompson, 2002). A **random-effects** model (DerSimonian and Laird, 1986) adds a between-study variance $\tau^2$ to every weight.

${py`
import numpy as np

y = np.array([0.30, 0.10, 0.45, 0.20, 0.05])    # standardised mean differences
se = np.array([0.10, 0.15, 0.12, 0.08, 0.20])
w = 1 / se**2
fixed = np.sum(w * y) / np.sum(w)
Q = np.sum(w * (y - fixed) ** 2)
df = len(y) - 1
I2 = max(0.0, (Q - df) / Q)
tau2 = max(0.0, (Q - df) / (np.sum(w) - np.sum(w**2) / np.sum(w)))
w_re = 1 / (se**2 + tau2)
random = np.sum(w_re * y) / np.sum(w_re)
print(round(fixed, 3), round(Q, 2), round(I2, 2), round(random, 3))
# Output:
# 0.249 5.42 0.26 0.248
`}

**Publication bias.** If small studies with null results go unpublished, the surviving small studies show inflated effects. A funnel plot (effect against precision) then looks lopsided; Egger’s regression test (Egger et al., 1997) checks the asymmetry formally. Asymmetry can have other causes, so it is a warning, not proof.

**Certainty.** Finally, judge how much the body of evidence can be trusted, for example with GRADE (topic 1.3): a pooled estimate from biased studies is a precise estimate of a biased quantity.`,
    terms: [
      ['Synthesis', 'Combining findings across studies by theme, comparing and explaining them, rather than summarising one by one.'],
      ['Systematic review', 'A review with a predefined protocol, comprehensive search, explicit criteria and transparent synthesis.'],
      ['Meta-analysis', 'The statistical pooling of effect estimates from several studies.'],
      ['Heterogeneity', 'Variation between study results beyond what chance would produce.'],
      ['I² statistic', 'The percentage of variation across studies due to heterogeneity rather than chance.'],
      ['Funnel plot', 'A scatter of study effects against their precision, used to look for small-study effects such as publication bias.'],
    ],
    math: [
      [r`\hat\theta_{FE}=\frac{\sum w_i y_i}{\sum w_i},\quad w_i=\frac1{s_i^2},\quad \operatorname{SE}(\hat\theta_{FE})=\frac{1}{\sqrt{\sum w_i}}`, 'Fixed-effect (inverse-variance) pooled estimate and its standard error.'],
      [r`Q=\sum w_i(y_i-\hat\theta_{FE})^2,\qquad I^2=\max\!\left(0,\frac{Q-(k-1)}{Q}\right)`, 'Cochran’s Q and I² for k studies.'],
    ],
    example: {
      title: 'From summaries to synthesis',
      q: 'Five studies examine homework and achievement. Three find positive associations in secondary schools; two find none in primary schools. Write one synthesising sentence.',
      a: '“Studies of secondary-school students consistently report a positive association between homework time and achievement (studies A, B, C), whereas the two studies of primary-school students find none (D, E), suggesting that the relationship depends on age; no study has tested this difference directly, which the present study does.” It groups by idea, explains the disagreement, and names the gap.',
    },
    pitfall: ['A meta-analysis of many studies is always strong evidence.', 'Pooling flawed or heterogeneous studies gives a precise-looking number that may mean little (“garbage in, garbage out”). Check the risk of bias of the studies, the heterogeneity, and signs of publication bias before trusting the pooled effect.'],
    extension: ['Living reviews', 'In fast-moving fields a living systematic review is updated continually as new studies appear, rather than once. During the COVID-19 pandemic, living reviews tracked treatments month by month.'],
    checks: [
      { p: r`Two studies estimate 0.4 (SE 0.1) and 0.1 (SE 0.2). What is the fixed-effect pooled estimate?`, hint: 'Weights 100 and 25.', num: 0.34, tol: 0.001, why: r`$(100\cdot0.4+25\cdot0.1)/125=42.5/125=0.34$.` },
      { p: r`What does this print?

${py`
Q, k = 20.0, 6
print(round(max(0, (Q - (k - 1)) / Q), 2))
`}`, hint: 'df = k − 1 = 5.', num: 0.75, tol: 0, why: '(20 − 5)/20 = 0.75: three quarters of the variation reflects real differences between studies.' },
    ],
    qs: [
      nq('application', r`Three studies have standard errors 0.1, 0.1 and 0.2. What is the standard error of the fixed-effect pooled estimate? (Three decimals.)`, 0.067, 0.0005, r`Weights 100, 100, 25; sum 225; SE $=1/\sqrt{225}=0.0667$.`, 'Precision of a pooled estimate'),
      nq('application', `What does this print?

${py`
import numpy as np
y = np.array([0.2, 0.2, 0.2, 0.2])
se = np.array([0.1, 0.2, 0.1, 0.3])
w = 1 / se**2
pooled = np.sum(w * y) / np.sum(w)
print(round(float(np.sum(w * (y - pooled) ** 2)), 3))
`}`, 0.0, 0, 'All studies agree exactly, so Q = 0 and I² = 0.', 'No heterogeneity'),
      nq('application', r`A meta-analysis of 11 studies gives Q = 10. What is I²?`, 0, 0, r`df = 10, and $Q-\text{df}=0$, so $I^2=0$: no more variation than chance predicts.`, 'I²'),
      mc('concept', 'What does a random-effects meta-analysis assume that a fixed-effect one does not?', [
        ['That true effects differ between studies, around an average', 'Correct: it adds the between-study variance τ².'],
        ['That all studies estimate exactly the same effect', 'That is the fixed-effect assumption.'],
        ['That studies are randomised trials', 'The term refers to effects, not designs.'],
        ['That larger studies get more weight', 'Both weight by precision; random effects evens weights out.'],
      ], 'Random effects: a distribution of true effects.', 'Fixed and random effects', 1),
      mc('transfer', 'A review finds that small studies of a supplement show large benefits and large studies show almost none. What should the authors consider?', [
        ['Small-study effects such as publication bias, checked with a funnel plot', 'Correct: missing small null studies would produce this pattern.'],
        ['That the large studies must be wrong', 'Large studies are usually more trustworthy.'],
        ['That the effect is larger in small groups of people', 'Study size is not group size in the population.'],
        ['Nothing; this pattern is expected', 'Without bias, effects should scatter evenly at every size.'],
      ], 'Asymmetry by study size is a warning sign.', 'Publication bias'),
      mc('interpretation', 'A meta-analysis reports a pooled effect of 0.25 (95% CI 0.15 to 0.35) with I² = 85%. What is the best reading?', [
        ['On average there is an effect, but true effects vary a lot between settings, so the average may not apply to any one setting', 'Correct: high I² means heterogeneity that should be explored.'],
        ['Every study found an effect of 0.25', 'I² = 85% shows they differ considerably.'],
        ['The result is unreliable and should be ignored', 'It is informative; heterogeneity is part of the finding.'],
        ['85% of studies were significant', 'I² is not a count of significant studies.'],
      ], 'Look for moderators that explain heterogeneity.', 'Heterogeneity', 3),
    ],
  },
  {
    id: 'rm-u3-3-4',
    title: 'Source Management',
    core: r`Over a project you will read hundreds of sources. Managing them well saves time and prevents two serious mistakes: losing track of where an idea came from, and citing something you never checked.

**Use a reference manager** (Zotero, Mendeley, EndNote, JabRef, or BibTeX files). It stores metadata, PDFs and notes; imports records from databases by DOI; and formats citations in any style (topic 9.3). Choose one at the start of a project, not at the end.

**Persistent identifiers.** A **DOI** (digital object identifier) points permanently to a publication: \`https://doi.org/10.1371/journal.pmed.0020124\` will resolve even if the publisher’s website changes. Researchers have **ORCID** identifiers, so works are linked to the right person despite name changes and common names.

**Good habits.**
- Record the full reference *when you first read* a source, with the page number of any quotation.
- Keep your notes in your own words, and mark direct quotations clearly with quotation marks and page numbers. Most accidental plagiarism starts with copied sentences in notes that later look like one’s own.
- Tag sources by theme to build a synthesis matrix.
- Cite the source you actually read. If you only saw a claim reported in a review, cite the review (“Smith, 1990, as cited in Jones, 2020”), or read the original.
- Check retractions: a retracted paper can still be cited unknowingly. Reference managers and databases can flag them.

**How fast does the literature grow?** Bornmann and Mutz (2015) traced the growth of science through cited references and found sustained exponential growth. At a constant annual growth rate g, the literature doubles every $\ln 2/\ln(1+g)$ years:

${py`
import math
for g in (0.03, 0.04, 0.08):
    print(g, round(math.log(2) / math.log(1 + g), 1))
# Output:
# 0.03 23.4
# 0.04 17.7
# 0.08 9.0
`}

No one can read everything; a disciplined system for finding, filtering and recording sources is the only defence.

**Snowballing.** Starting from a few key papers, follow their references (backward) and the papers that cite them (forward). Keep a log of which sources led to which, so the path can be described in the methods.`,
    terms: [
      ['Reference manager', 'Software that stores references, PDFs and notes, and formats citations.'],
      ['DOI', 'Digital object identifier: a permanent identifier that resolves to a publication.'],
      ['ORCID', 'A persistent identifier for a researcher.'],
      ['Secondary citation', 'Citing a source as reported in another work, without reading the original.'],
      ['Retraction', 'Formal withdrawal of a published paper because its findings are unreliable or it involved misconduct.'],
      ['Snowballing', 'Finding sources by following references backwards and citations forwards from key papers.'],
    ],
    math: [
      [r`T_2=\frac{\ln 2}{\ln(1+g)}\approx\frac{0.693}{g}`, 'Doubling time for annual growth rate g (the approximation holds for small g).'],
      [r`N(t)=N_0(1+g)^t`, 'Exponential growth of a body of literature.'],
    ],
    example: {
      title: 'Tracing a “fact” to its source',
      q: 'Your notes say “80% of startups fail (Brown, 2019)”. Brown’s review cites Green (2010), which cites a magazine article with no data. What should you do?',
      a: 'Do not cite the figure as established. Either find primary data (for example national business-survival statistics), or report the chain honestly. Repeated citation can turn an unsupported claim into an apparent fact; checking the original source is part of research, not an optional extra.',
    },
    pitfall: ['I will add the references at the end of the project.', 'Reconstructing references later is slow and error-prone, and it is how ideas become detached from their sources. Record each source as you read it.'],
    extension: ['Citation networks', 'Because papers cite each other, the literature forms a network. Tools that map citation networks show clusters of related work and the most connected papers, which helps find the core of an unfamiliar field quickly.'],
    checks: [
      { p: r`At 5% annual growth, roughly how many years does the literature take to double? Use the rule 0.693/g and round to a whole number.`, hint: '0.693/0.05.', num: 14, tol: 0, why: '0.693/0.05 = 13.9, about 14 years.' },
      { p: r`What does this print?

${py`
refs = ['10.1/a', '10.1/B', '10.1/b', '10.1/c', '10.1/a']
print(len({d.lower() for d in refs}))
`}`, hint: 'DOIs are case-insensitive.', num: 3, tol: 0, why: 'Lowercased, the DOIs are a, b, b, c, a: 3 unique sources. DOIs are case-insensitive, so normalise before deduplicating.' },
    ],
    qs: [
      nq('application', r`A field publishes 10,000 papers a year and grows 4% a year. About how many papers will it publish per year in 20 years? (Round to the nearest hundred.)`, 21900, 100, r`$10000\times1.04^{20}=21{,}911$.`, 'Exponential growth'),
      nq('application', `What does this print?

${py`
import math
print(round(math.log(2) / math.log(1.10), 1))
`}`, 7.3, 0, 'At 10% a year the literature doubles in about 7.3 years.', 'Doubling time'),
      nq('application', r`You read 3 papers a day. How many days would it take to read the 2,400 papers a search returned?`, 800, 0, r`$2400/3=800$ days: screening and triage are essential.`, 'Scale of the literature'),
      mc('concept', 'Why cite a source by its DOI?', [
        ['A DOI resolves permanently to the publication even if web addresses change', 'Correct.'],
        ['A DOI proves the paper is correct', 'It identifies the paper, not its quality.'],
        ['A DOI replaces the need for author and title', 'Full references still need them.'],
        ['Only peer-reviewed papers have DOIs', 'Preprints, datasets and reports have DOIs too.'],
      ], 'DOIs are persistent identifiers.', 'Persistent identifiers', 1),
      mc('transfer', 'You find a perfect quotation in a 2021 review, attributed to a 1950 book you cannot obtain. How should you cite it?', [
        ['Cite it as the 1950 work “as cited in” the 2021 review, and list the review in your references', 'Correct: be honest about what you read.'],
        ['Cite the 1950 book directly', 'You did not read it; any error in the review would become yours.'],
        ['Use the quotation without citation', 'That is plagiarism.'],
        ['Rephrase it so no citation is needed', 'Ideas need citation as well as words.'],
      ], 'Cite what you actually read.', 'Secondary citation'),
      mc('interpretation', 'Your reference manager flags that a paper you cite heavily was retracted last year for data fabrication. What should you do?', [
        ['Remove reliance on it, and if you mention it, state that it was retracted', 'Correct: retracted findings should not support your argument.'],
        ['Keep citing it; it was peer-reviewed', 'Retraction overrides earlier peer review.'],
        ['Cite it but hide the retraction', 'That misleads readers.'],
        ['Delete your whole literature review', 'Only the parts depending on that paper need revising.'],
      ], 'Check for retractions before submitting.', 'Retractions', 3),
    ],
  },

  /* ---------------- Unit 4: Hypotheses and Theory ---------------- */
  {
    id: 'rm-u4-4-1',
    title: 'Hypotheses and Predictions',
    core: r`A **hypothesis** is a tentative explanation or claim that can be tested. A **prediction** is what you should observe, in a specific study, if the hypothesis is true. Keeping them apart helps: one hypothesis can generate many predictions, and a failed prediction may reflect the hypothesis or the way it was tested.

*Hypothesis:* sleep consolidates newly learned motor skills. *Prediction:* participants who sleep after practising a finger-tapping task will improve more by the next session than participants who stay awake for the same interval.

**Properties of a useful hypothesis.** It is *testable* (it implies observable differences), *falsifiable* (some result would count against it), *specific* (direction and, ideally, size), and *grounded* in theory or previous findings.

**Statistical hypotheses.** For analysis, the prediction is translated into a **null hypothesis** $H_0$ (no effect, no difference) and an **alternative** $H_1$.
- *Two-sided*: $H_1:\ \mu_1\neq\mu_2$. Use it unless the opposite direction is genuinely uninteresting or impossible.
- *One-sided*: $H_1:\ \mu_1>\mu_2$. More power in the predicted direction, but a result in the other direction cannot be claimed.

**Errors.** A **Type I error** rejects a true $H_0$ (a false positive), with probability α. A **Type II error** fails to reject a false $H_0$ (a false negative), with probability β; **power** is $1-\beta$. Simulation shows that α really is the false-positive rate when there is no effect:

${py`
import numpy as np
from scipy import stats

rng = np.random.default_rng(42)
p_values = []
for _ in range(4000):
    a = rng.normal(0, 1, 30)
    b = rng.normal(0, 1, 30)            # no true difference
    p_values.append(stats.ttest_ind(a, b).pvalue)
p_values = np.array(p_values)
print(round((p_values < 0.05).mean(), 3))
# Output:
# 0.047
`}

About 5% of studies of a non-existent effect come out “significant”. A single significant result is therefore not proof, and a non-significant result is not proof of no effect (Altman and Bland, 1995): absence of evidence is not evidence of absence.

**Exploratory versus confirmatory.** A hypothesis stated before seeing the data can be *tested*. A pattern noticed in the data *generates* a hypothesis, which must be tested on new data.`,
    terms: [
      ['Hypothesis', 'A testable, tentative explanation or claim.'],
      ['Prediction', 'A specific observable outcome expected in a study if the hypothesis is true.'],
      ['Null hypothesis', 'The statistical hypothesis of no effect or no difference, which a test tries to reject.'],
      ['Type I error', 'Rejecting a true null hypothesis: a false positive.'],
      ['Type II error', 'Failing to reject a false null hypothesis: a false negative.'],
      ['Statistical power', 'The probability that a test rejects the null hypothesis when a specified effect is real.'],
    ],
    math: [
      [r`\alpha=P(\text{reject }H_0\mid H_0\text{ true}),\qquad \beta=P(\text{retain }H_0\mid H_1\text{ true})`, 'The two error rates of a test.'],
      [r`z_{1-\alpha/2}=1.96\ (\alpha=0.05,\ \text{two-sided}),\qquad z_{1-\alpha}=1.645\ (\text{one-sided})`, 'Critical values of the standard normal distribution.'],
    ],
    example: {
      title: 'From idea to testable prediction',
      q: 'Idea: “Plants grow better with music.” Make it a hypothesis, a prediction and a pair of statistical hypotheses.',
      a: 'Hypothesis: sound vibration at 100–500 Hz increases the growth rate of cress seedlings. Prediction: seedlings exposed to a 300 Hz tone for 4 hours a day for 10 days will be taller on day 10 than seedlings in identical but silent chambers. H₀: mean height is the same in both conditions. H₁ (two-sided): the means differ. Tray position, light and watering are kept the same, and trays are assigned to conditions at random.',
    },
    pitfall: ['A non-significant result shows that the hypothesis is false.', 'It may mean the effect is absent, small, or that the study had too little power to detect it. Report the estimate and its confidence interval: a wide interval including both zero and important effects means the study is inconclusive.'],
    extension: ['Equivalence testing', 'To show that an effect is negligibly small, test whether it lies inside a pre-set range of practically unimportant effects (two one-sided tests, TOST). This turns “no evidence of an effect” into positive evidence of no important effect.'],
    checks: [
      { p: r`A lab runs 200 studies of effects that do not exist, each at α = 0.05. How many significant results should it expect?`, hint: '200 × 0.05.', num: 10, tol: 0, why: 'About 10 false positives, by chance alone.' },
      { p: r`What does this print?

${py`
from scipy import stats
print(round(stats.norm.ppf(0.975), 2))
`}`, hint: 'The two-sided 5% critical value.', num: 1.96, tol: 0, why: 'z = 1.96 cuts off 2.5% in each tail.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
from scipy import stats
print(round(stats.norm.ppf(0.95), 3))
`}`, 1.645, 0, 'The one-sided 5% critical value is 1.645.', 'One-sided critical value'),
      nq('application', r`A study has power 0.8 for the true effect. What is β?`, 0.2, 0, 'β = 1 − power = 0.2.', 'Type II error'),
      nq('application', `What does this print?

${py`
import numpy as np
from scipy import stats
rng = np.random.default_rng(7)
hits = 0
for _ in range(2000):
    a = rng.normal(0.5, 1, 64)
    b = rng.normal(0.0, 1, 64)
    hits += stats.ttest_ind(a, b).pvalue < 0.05
print(round(hits / 2000, 2))
`}`, 0.81, 0.02, 'With a true difference of half a standard deviation and 64 per group, about 80% of studies reach significance: the power is about 0.8.', 'Power by simulation'),
      mc('concept', 'What is the difference between a hypothesis and a prediction?', [
        ['A hypothesis is a general claim; a prediction is the specific result expected in a particular study if it is true', 'Correct.'],
        ['They are the same thing', 'Separating them shows how a test bears on the claim.'],
        ['A prediction is always statistical; a hypothesis never is', 'Both can be stated in words or statistically.'],
        ['A hypothesis is what you found; a prediction is what you expected', 'Both come before the data.'],
      ], 'Hypotheses generate predictions.', 'Hypothesis versus prediction', 1),
      mc('transfer', 'A researcher predicts a new drug will lower blood pressure, but would also want to know if it raised it. Which test is appropriate?', [
        ['A two-sided test', 'Correct: an effect in either direction matters.'],
        ['A one-sided test for lowering', 'That cannot detect harm in the other direction.'],
        ['No test; just look at the means', 'Chance variation needs to be assessed.'],
        ['A one-sided test chosen after seeing the data', 'Choosing the direction after the data inflates false positives.'],
      ], 'Two-sided unless the other direction truly does not matter.', 'One- and two-sided tests'),
      mc('interpretation', 'A small pilot finds p = 0.30 for a promising treatment, with a 95% CI for the effect from −2 to +8 units, where 5 units would be important. What should be concluded?', [
        ['The study is inconclusive: the data are compatible with no effect and with an important one', 'Correct: the interval is too wide to decide.'],
        ['The treatment does not work', 'The CI includes important benefits.'],
        ['The treatment works', 'The CI also includes zero and harm.'],
        ['The p-value proves the null hypothesis', 'p-values cannot prove the null.'],
      ], 'Absence of evidence is not evidence of absence.', 'Interpreting non-significance', 3),
    ],
  },
  {
    id: 'rm-u4-4-2',
    title: 'Variables and Operationalisation',
    core: r`A **variable** is a characteristic that varies between units or over time. Research questions are about **constructs** (intelligence, stress, soil fertility); studies measure **variables** that stand for them. Turning a construct into a measurement procedure is **operationalisation**.

**Roles of variables.**
- **Independent variable (IV)**: what the researcher manipulates, or the presumed cause (in observational work, the *exposure* or *predictor*).
- **Dependent variable (DV)**: the outcome measured.
- **Control variables**: kept constant or measured and adjusted for.
- **Confounder**: a variable that affects both the IV and the DV, creating a spurious association or hiding a real one.
- **Mediator**: a variable on the causal path, through which the IV affects the DV (exercise → fitness → mood).
- **Moderator**: a variable that changes the strength or direction of the IV–DV relationship (the effect of a drug may differ by age).

**Operational definitions.** “Stress” might be operationalised as the score on the 10-item Perceived Stress Scale, as salivary cortisol at 8 a.m., or as the number of stressful life events in the past year. Each captures a different aspect; none is the construct itself. A good operational definition is precise enough that another researcher could reproduce it, and *valid*: it measures the construct it claims to (topic 5.4).

**Mediation in numbers.** In the simplest linear model, the IV X affects the mediator M with slope a, M affects the DV Y with slope b (controlling for X), and X has a direct effect c′. The total effect is $c = c' + ab$:

${py`
import numpy as np

rng = np.random.default_rng(3)
n = 5000
x = rng.normal(size=n)                       # hours of exercise (standardised)
m = 0.6 * x + rng.normal(size=n)             # fitness
y = 0.5 * m + 0.2 * x + rng.normal(size=n)   # mood

a = np.polyfit(x, m, 1)[0]
X = np.column_stack([np.ones(n), x, m])
coef = np.linalg.lstsq(X, y, rcond=None)[0]
c_direct, b = coef[1], coef[2]
c_total = np.polyfit(x, y, 1)[0]
print(round(a, 2), round(b, 2), round(c_direct, 2), round(c_total, 2))
# Output:
# 0.61 0.52 0.18 0.5
`}

The total effect of about 0.5 splits into about 0.3 through fitness (0.6 × 0.5) and about 0.2 direct. Mediation analysis of this kind is causal only if there is no unmeasured confounding of each path, which observational data rarely guarantee.

**Moderation** is tested with an interaction term: $Y=\beta_0+\beta_1X+\beta_2Z+\beta_3XZ$. A non-zero $\beta_3$ means the effect of X depends on Z.`,
    terms: [
      ['Construct', 'An abstract concept a study is about, such as anxiety or soil fertility.'],
      ['Operational definition', 'A precise description of how a construct is measured or manipulated in a study.'],
      ['Independent variable', 'The variable manipulated by the researcher, or the presumed cause.'],
      ['Dependent variable', 'The outcome variable measured.'],
      ['Mediator', 'A variable through which an independent variable affects a dependent variable.'],
      ['Moderator', 'A variable that changes the strength or direction of the relationship between two others.'],
    ],
    math: [
      [r`c=c'+ab`, 'Linear mediation: total effect = direct effect + indirect effect (a × b).'],
      [r`\frac{\partial Y}{\partial X}=\beta_1+\beta_3 Z`, 'With an interaction, the effect of X depends on the moderator Z.'],
    ],
    example: {
      title: 'Operationalising “physical activity”',
      q: 'Give two operational definitions of “physical activity” for a study of teenagers, with one strength and one weakness each.',
      a: '(1) Self-reported minutes of moderate-to-vigorous activity in the past 7 days on a standard questionnaire: cheap and quick, but prone to recall error and over-reporting. (2) Mean daily minutes above a counts threshold on a wrist accelerometer worn for 7 days: objective, but misses cycling and swimming, and wearing it may change behaviour. Reporting which was used lets readers judge what “activity” means in the results.',
    },
    pitfall: ['A variable that is associated with both X and Y should always be controlled for.', 'Adjusting for a mediator removes part of the real effect, and adjusting for a common *effect* of X and Y (a collider) can create a spurious association. Decide what to adjust for from a causal model of the variables, not from correlations alone.'],
    extension: ['Causal diagrams', 'Directed acyclic graphs (DAGs) draw variables as nodes and causal effects as arrows. Simple rules on the graph tell you which variables to adjust for to estimate an effect without bias, and which adjustments would introduce bias.'],
    checks: [
      { p: r`X affects M with slope 0.4, and M affects Y with slope 0.5. The direct effect of X on Y is 0.1. What is the total effect?`, hint: 'c = c′ + ab.', num: 0.3, tol: 0.0001, why: r`$0.1+0.4\times0.5=0.3$.` },
      { p: r`What does this print?

${py`
b1, b3 = 2.0, -0.5
z = 4
print(b1 + b3 * z)
`}`, hint: 'The slope of X at this Z.', num: 0, tol: 0, why: 'At Z = 0 the effect of X is 2; at Z = 4 it is 2 − 2 = 0. The moderator removes the effect at high Z.' },
    ],
    qs: [
      nq('application', r`A study finds a total effect of 0.8, with a = 0.5 and b = 1.0. What is the direct effect?`, 0.3, 0.0001, r`$c'=c-ab=0.8-0.5=0.3$.`, 'Direct effect'),
      nq('application', `What does this print?

${py`
import numpy as np
rng = np.random.default_rng(11)
n = 20000
z = rng.normal(size=n)                  # confounder
x = z + rng.normal(size=n)
y = 2 * z + rng.normal(size=n)          # x has NO effect on y
naive = np.polyfit(x, y, 1)[0]
X = np.column_stack([np.ones(n), x, z])
adjusted = np.linalg.lstsq(X, y, rcond=None)[0][1]
print(round(naive - adjusted, 1))
`}`, 1.0, 0, 'The naive slope is about Cov(x, y)/Var(x) = 2/2 = 1.0, entirely due to the confounder; adjusting for z gives about 0, the true effect. The bias printed is the difference, 1.0.', 'Confounding'),
      nq('application', r`In $Y=1+0.5X+2Z+1.5XZ$, what is the effect of a one-unit increase in X when Z = 2?`, 3.5, 0.0001, r`$0.5+1.5\times2=3.5$.`, 'Interaction'),
      mc('concept', 'In a study of whether a revision app raises exam scores, which is the dependent variable?', [
        ['Exam score', 'Correct: the outcome measured.'],
        ['Use of the app', 'That is the independent variable.'],
        ['Prior attainment', 'That is a likely confounder or control variable.'],
        ['The school', 'That is a setting or cluster.'],
      ], 'The DV is the outcome.', 'Roles of variables', 1),
      mc('transfer', 'Coffee drinkers have more lung cancer, but smokers drink more coffee. What is smoking in this relationship?', [
        ['A confounder', 'Correct: it affects both coffee drinking and cancer risk.'],
        ['A mediator', 'Coffee does not cause smoking on the way to cancer.'],
        ['A moderator', 'The issue is a third cause, not a changed effect.'],
        ['The dependent variable', 'Lung cancer is the outcome.'],
      ], 'A common cause of exposure and outcome is a confounder.', 'Confounding'),
      mc('interpretation', 'A training programme improves job performance in new staff but not in experienced staff. What does experience do here?', [
        ['It moderates the effect of the programme', 'Correct: the size of the effect depends on experience.'],
        ['It mediates the effect of the programme', 'Experience is not the path by which training works.'],
        ['It confounds the effect', 'It changes the effect rather than creating a false one.'],
        ['It is the dependent variable', 'Performance is the outcome.'],
      ], 'Moderators change the effect; mediators carry it.', 'Moderation', 3),
    ],
  },
  {
    id: 'rm-u4-4-3',
    title: 'Models and Theory',
    core: r`A **theory** is a well-substantiated, coherent explanation of a range of phenomena that has survived repeated testing: the theory of evolution by natural selection, plate tectonics, cognitive dissonance theory. In everyday speech “just a theory” means a guess; in science, a theory is the strongest kind of explanation available.

**Models** are simplified representations used to reason, predict or test: a diagram of causal arrows, a set of equations, a computer simulation, a mouse model of a disease. “All models are wrong, but some are useful”, in George Box’s phrase (Box, 1976): a model leaves things out on purpose, and its value lies in what it lets you predict and understand.

**How theory guides research.**
1. A theory states mechanisms and relationships.
2. From it, derive **hypotheses** about new situations.
3. From each hypothesis, derive **predictions** for a specific study.
4. Results that match predictions *corroborate* the theory (they do not prove it); results that conflict count against it, or against one of the auxiliary assumptions used in the test.

Conversely, *grounded theory* in qualitative research builds theory upwards from data, through repeated comparison of cases.

**Choosing between models.** Prefer the model that predicts best *on new data*, not the one that fits the existing data most closely; extra parameters always improve fit. Information criteria such as AIC penalise complexity. A theory that makes *risky*, precise predictions is more testable, and so more valuable when it survives, than one compatible with anything.

**A model makes a prediction you can check.** Two models of a growing population, exponential and logistic, fit early data almost equally well but disagree sharply later:

${py`
import numpy as np

r, K, N0 = 0.5, 1000, 10
t = np.array([0, 2, 4, 6, 12])
exponential = N0 * np.exp(r * t)
logistic = K / (1 + (K / N0 - 1) * np.exp(-r * t))
for ti, e, l in zip(t, exponential, logistic):
    print(ti, round(e), round(l))
# Output:
# 0 10 10
# 2 27 27
# 4 74 69
# 6 201 169
# 12 4034 803
`}

Early on, both say “about 27 at t = 2”. At t = 12 one says 4,000 and the other under 1,000. The time to test the models is where their predictions diverge.`,
    terms: [
      ['Theory', 'A well-tested, coherent explanation of a broad range of phenomena.'],
      ['Model', 'A deliberate simplification of a system used to reason, predict or test.'],
      ['Corroboration', 'Support for a theory from a prediction that could have failed but did not.'],
      ['Auxiliary assumption', 'An additional assumption (about instruments, conditions) needed to derive a prediction from a theory.'],
      ['Grounded theory', 'A qualitative approach that builds theory from data by constant comparison.'],
      ['Parsimony', 'Preferring the simpler of two models that explain the data equally well.'],
    ],
    math: [
      [r`\text{AIC}=2k-2\ln\hat L`, 'Akaike information criterion: k parameters, maximised likelihood L; lower is better.'],
      [r`N(t)=\frac{K}{1+\left(\frac{K}{N_0}-1\right)e^{-rt}}`, 'Logistic growth with carrying capacity K.'],
    ],
    example: {
      title: 'Deriving a prediction from theory',
      q: 'Cognitive dissonance theory says people feel discomfort when their behaviour conflicts with their beliefs, and reduce it by changing beliefs. Derive a testable prediction.',
      a: 'People paid very little to argue for a view they disagree with have no external justification, so they should shift their private opinion towards that view more than people paid a lot. Prediction: in an experiment where participants write an essay against their stated opinion for either a small or a large payment (randomly assigned), later private attitudes will move further towards the essay’s position in the small-payment group. The prediction is risky: the opposite (larger payment, larger change) is plausible on other grounds.',
    },
    pitfall: ['A theory that explains every possible outcome is a strong theory.', 'A theory compatible with any result forbids nothing and cannot be tested. Strength comes from making precise predictions that could fail.'],
    extension: ['Underdetermination', 'Several theories can fit the same evidence. When a prediction fails, logic alone does not say whether the theory or an auxiliary assumption is wrong (the Duhem–Quine problem). Research programmes are judged over time by whether their adjustments lead to new successful predictions.'],
    checks: [
      { p: r`Model A has 3 parameters and log-likelihood −100; model B has 5 parameters and log-likelihood −99. What is AIC(B) − AIC(A)?`, hint: 'AIC = 2k − 2 ln L.', num: 2, tol: 0, why: 'AIC(A) = 6 + 200 = 206; AIC(B) = 10 + 198 = 208. B fits slightly better but not enough to justify two extra parameters.' },
      { p: r`What does this print?

${py`
import numpy as np
K, N0, r = 500, 5, 1.0
t = 50
print(round(K / (1 + (K / N0 - 1) * np.exp(-r * t))))
`}`, hint: 'Long after the start.', num: 500, tol: 0, why: 'After a long time logistic growth levels off at the carrying capacity, 500.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import numpy as np
print(round(10 * np.exp(0.3 * 10)))
`}`, 201, 0, 'Exponential growth from 10 at rate 0.3 reaches about 201 after 10 time units.', 'Exponential model'),
      nq('application', r`Two models have AIC 310 and 302. What is the difference in AIC, as a positive number?`, 8, 0, 'A difference of 8 is usually taken as strong support for the lower-AIC model.', 'Comparing models'),
      nq('application', `What does this print?

${py`
import numpy as np
K, N0, r = 1000, 10, 0.5
t_half = np.log(K / N0 - 1) / r      # time when N reaches K/2
print(round(t_half, 1))
`}`, 9.2, 0, 'Logistic growth reaches half its carrying capacity at t = ln(K/N₀ − 1)/r = ln 99/0.5 ≈ 9.2.', 'Logistic model'),
      mc('concept', 'What does it mean in science to call evolution a theory?', [
        ['It is a well-substantiated explanation supported by many independent lines of evidence', 'Correct.'],
        ['It is a guess that has not been tested', 'That is the everyday meaning, not the scientific one.'],
        ['It will become a law once proved', 'Theories and laws do different jobs; theories explain, laws describe regularities.'],
        ['It cannot be tested', 'It has been tested and corroborated many times.'],
      ], 'Theories are the strongest explanations science has.', 'What a theory is', 1),
      mc('transfer', 'Two models of disease spread fit last month’s case counts equally well but predict very different numbers next month. What is the best research strategy?', [
        ['Collect data where their predictions diverge, and compare the forecasts', 'Correct: discriminating data test the models.'],
        ['Choose the model with more parameters', 'More parameters do not make a model more correct.'],
        ['Average them and stop', 'Averaging can help forecasting, but it does not show which mechanism is right.'],
        ['Reject both models', 'Both fit; the question is which predicts.'],
      ], 'Test models where they disagree.', 'Discriminating between models'),
      mc('interpretation', 'An experiment fails to find an effect a theory predicted, but the measuring instrument was later found to be poorly calibrated. What follows?', [
        ['The test is inconclusive, because an auxiliary assumption (a valid instrument) failed', 'Correct: the failure cannot be blamed on the theory alone.'],
        ['The theory is refuted', 'The test did not fairly test it.'],
        ['The theory is confirmed', 'A failed test confirms nothing.'],
        ['Theories cannot be tested', 'They can, with sound auxiliary assumptions.'],
      ], 'A prediction tests a theory together with its auxiliary assumptions.', 'Auxiliary assumptions', 3),
    ],
  },
];
