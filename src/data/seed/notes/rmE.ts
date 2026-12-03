import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';
import { py, r } from './progKit';

/**
 * Research Methodology Units 9–10: communicating research; research
 * integrity. Every code block and numeric answer is executed or recomputed
 * by docs/verification/research_methodology_check.py.
 */
export const rmE: NoteSpec[] = [
  /* ---------------- Unit 9: Communicating Research ---------------- */
  {
    id: 'rm-u9-9-1',
    title: 'Writing the Paper',
    core: r`Most empirical papers follow **IMRaD**: Introduction, Methods, Results and Discussion, framed by a title and abstract and followed by references and supplementary material.

- **Introduction** (why?): from the broad problem to the specific gap, ending with the research question or hypotheses. A funnel: general → specific.
- **Methods** (how?): enough detail for someone else to repeat the study: design, participants or materials, procedures, measures, sample size justification, analysis plan, ethics approval, preregistration. Reporting guidelines (CONSORT, STROBE, PRISMA, ARRIVE, SRQR) list what to include.
- **Results** (what?): findings in the order of the questions (topic 8.1).
- **Discussion** (so what?): interpretation, comparison, limitations, implications. An inverted funnel: specific → general.

**Title and abstract** are read far more than anything else. The title states the topic and, ideally, the main finding or design (“Practice testing improves one-week recall more than re-reading: a randomised experiment”). A structured abstract (Background, Methods, Results, Conclusions) gives the key numbers, not just “results are discussed”.

**Writing clearly.** Mensh and Kording (2017) recommend building the paper around one central contribution, which the title states, and giving every paragraph and section one point that serves it. At sentence level, readers expect the subject and its verb close together, familiar information at the start of a sentence and new, emphasised information at the end. Prefer:
- concrete words over abstract ones, and verbs over nominalisations (“we measured” rather than “measurement was performed”);
- the active voice where it is clearer;
- one term per concept, used consistently (do not alternate “participants”, “subjects” and “volunteers”);
- short sentences for complex ideas.

**Readable numbers.** Simple text statistics catch the worst problems, such as very long sentences:

${py`
import re

abstract = ('We tested whether practice testing improves recall. One hundred and twenty '
            'students were randomly assigned to practice testing or re-reading. After one week, '
            'the practice-testing group recalled more. The difference was 6.1 points '
            '(95% CI 3.2 to 9.0). Practice testing is a simple way to improve learning.')
sentences = [s for s in re.split(r'(?<=[.!?])\s+(?=[A-Z])', abstract) if s]
words = abstract.split()
print(len(sentences), len(words), round(len(words) / len(sentences), 1))
# Output:
# 5 47 9.4
`}

**Revise.** First drafts are for thinking; later drafts are for readers. Ask a colleague outside your subfield to read the abstract and introduction: if they cannot say what you did and found, revise.`,
    terms: [
      ['IMRaD', 'Introduction, Methods, Results and Discussion: the standard structure of empirical papers.'],
      ['Structured abstract', 'An abstract with labelled parts, such as Background, Methods, Results and Conclusions.'],
      ['Reporting guideline', 'A checklist of what a report of a given study design should include.'],
      ['Nominalisation', 'A noun made from a verb (“measurement” from “measure”), which often makes prose heavier.'],
      ['Topic sentence', 'The sentence that states a paragraph’s main point, usually first.'],
      ['Central contribution', 'The one main message a paper is built around.'],
    ],
    math: [
      [r`\text{mean sentence length}=\frac{\text{words}}{\text{sentences}}`, 'A rough indicator of readability; long averages signal hard reading.'],
      [r`\text{words per section}=\text{word limit}\times\text{share}`, 'Budgeting a word limit across sections.'],
    ],
    example: {
      title: 'Rewriting a heavy sentence',
      q: 'Rewrite: “An investigation of the effect of temperature on enzyme activity was carried out, and a reduction in activity at higher temperatures was observed.”',
      a: '“We measured enzyme activity at five temperatures; activity fell above 40 °C.” The rewrite names the actors, uses verbs instead of nominalisations (“investigation”, “reduction”), and adds the specific finding.',
    },
    pitfall: ['A methods section can be brief, because readers trust the authors.', 'The methods are what let readers judge and repeat the work. Missing details (randomisation, exclusions, software versions, analysis choices) are among the most common reasons research cannot be reproduced or evaluated.'],
    extension: ['Preprints', 'Posting a preprint on a server such as arXiv, bioRxiv, medRxiv or PsyArXiv makes work public before peer review, establishes priority and invites comments. Readers should remember that preprints have not been peer-reviewed.'],
    checks: [
      { p: r`A 250-word abstract is split as Background 15%, Methods 30%, Results 35%, Conclusions 20%. How many words go to Results?`, hint: '0.35 × 250.', num: 87.5, tol: 0.5, why: 'About 87–88 words.' },
      { p: r`What does this print?

${py`
text = 'We measured activity. It fell above forty degrees in all three replicates.'
print(len(text.split()))
`}`, hint: 'Count the words.', num: 12, tol: 0, why: '12 words in two sentences.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
sentence = ('The measurement of the concentration of the compound was performed by '
            'the research team using a method of spectrophotometric analysis.')
print(len(sentence.split()))
`}`, 20, 0, '21 words to say “We measured the concentration spectrophotometrically” (5 words).', 'Concision'),
      nq('application', r`A journal allows 4,000 words. Introduction 15%, Methods 30%, Results 25%, Discussion 30%. How many words for the Discussion?`, 1200, 0, r`$0.30\times4000=1200$.`, 'Word budget'),
      nq('application', r`An abstract has 220 words in 8 sentences. What is the mean sentence length?`, 27.5, 0, '220/8 = 27.5 words, on the long side; aim for about 15–25.', 'Sentence length'),
      mc('concept', 'Which section should contain the sample-size justification?', [
        ['Methods', 'Correct: it is part of the design.'],
        ['Results', 'Results report what happened, not the plan.'],
        ['Discussion', 'It may be discussed, but it belongs in Methods.'],
        ['Abstract only', 'The abstract is too short for it.'],
      ], 'Plans and procedures go in Methods.', 'IMRaD', 1),
      mc('transfer', 'Which title is most informative for a randomised trial?', [
        ['Daily vitamin D did not reduce winter colds in schoolchildren: a randomised controlled trial', 'Correct: topic, population, finding and design.'],
        ['Vitamin D and colds', 'Says nothing about population, design or finding.'],
        ['A study of some aspects of vitamin D', 'Vague.'],
        ['Vitamin D: the miracle that failed?', 'Catchy but uninformative and sensational.'],
      ], 'Titles should inform.', 'Titles'),
      mc('interpretation', 'A methods section says only “data were analysed with appropriate statistical tests”. What can a reader conclude?', [
        ['The analysis cannot be evaluated or repeated', 'Correct: the tests, software and choices must be named.'],
        ['The analysis was appropriate', 'Nothing shows that.'],
        ['The data were fabricated', 'Vagueness is not evidence of fraud.'],
        ['Statistics were not needed', 'They were used but not described.'],
      ], 'Name the analysis.', 'Reporting methods', 3),
    ],
  },
  {
    id: 'rm-u9-9-2',
    title: 'Figures and Tables',
    core: r`Figures show patterns; tables give exact values. Use a **figure** when the message is a shape, trend, comparison or distribution; use a **table** when readers need precise numbers or many variables; use **text** for one or two numbers.

**Every figure and table should stand alone.** A reader skimming the paper should understand it from its title and legend:
- what was measured, in whom, and how many (n);
- what each symbol, colour and line means;
- what error bars or shading show (SD, SE or CI, topic 7.4);
- which statistical test produced any marked comparisons.

**Tables.**
- Put the thing being compared in columns, so numbers to compare sit in a column and align on the decimal point.
- Give units in column headers, not in every cell.
- Round sensibly: report two or three **significant figures** for most estimates, consistent within a column; more digits suggest a precision the data do not have.
- Use horizontal rules sparingly (top, below the header, bottom); avoid vertical lines.
- A “Table 1” of participant characteristics by group is standard in comparative studies.

${py`
from math import floor, log10

def sig(x, digits=2):
    return round(x, -int(floor(log10(abs(x)))) + digits - 1)

values = [0.0123456, 18.7342, 2471.9, 0.95021]
print([sig(v, 3) for v in values])
# Output:
# [0.0123, 18.7, 2470.0, 0.95]
`}

**Figures.** Choose the encoding from the question (topic 7.4): dot plots for groups, scatter plots for relationships, lines for change over time. Use the same scale for panels that are compared. Make text legible at the printed size (roughly the size of the body text). Export as vector graphics (PDF, SVG) for line art and high-resolution raster (≥ 300 dpi) for images.

**Ethics of images.** Journals screen images for manipulation. Bik et al. (2016) found inappropriately duplicated images in about 4% of over 20,000 papers examined. Adjust brightness and contrast over the whole image only, keep originals, and never splice lanes or copy regions.`,
    terms: [
      ['Legend (caption)', 'The text below a figure or above a table that explains it fully.'],
      ['Significant figures', 'The digits of a number that carry meaningful precision.'],
      ['Table 1', 'Conventional first table describing the characteristics of the study sample, by group.'],
      ['Vector graphics', 'Images stored as shapes, which scale without loss (PDF, SVG).'],
      ['Raster graphics', 'Images stored as pixels (PNG, TIFF), whose quality depends on resolution.'],
      ['Image manipulation', 'Altering image data in ways that misrepresent the original results.'],
    ],
    math: [
      [r`\text{pixels}=\text{width (in)}\times\text{dpi}`, 'Raster size needed for a figure printed at a given width and resolution.'],
      [r`x\approx\operatorname{round}\!\left(x,\ d-1-\lfloor\log_{10}|x|\rfloor\right)`, 'Rounding x to d significant figures.'],
    ],
    example: {
      title: 'A legend that stands alone',
      q: 'Improve the legend “Figure 2. Results.”',
      a: '“Figure 2. Recall scores one week after study, by study technique. Each point is one student (practice testing n = 60, re-reading n = 60); horizontal lines show group means and vertical bars their 95% confidence intervals. Students who used practice testing scored 6.1 points higher on average (95% CI 3.2 to 9.0; two-sample t-test).”',
    },
    pitfall: ['More decimal places look more precise and scientific.', 'Digits beyond the precision of the data are noise and make tables hard to read. A mean of 23.4718 from 20 people with an SD of 6 is better reported as 23.5 (or 23).'],
    extension: ['Reproducible figures', 'Generate every figure from the raw data with a script (Python, R) kept under version control, rather than by hand in a drawing program. Then a corrected data point updates every figure, and reviewers can see exactly how each was made.'],
    checks: [
      { p: r`A figure will print 3.5 inches wide at 300 dpi. How many pixels wide must it be?`, hint: 'Width × dpi.', num: 1050, tol: 0, why: r`$3.5\times300=1050$ pixels.` },
      { p: r`What does this print?

${py`
print(round(0.004567, 4))
`}`, hint: 'Rounding to 4 decimal places keeps 2 significant figures here.', num: 0.0046, tol: 0, why: '0.0046: four decimal places are only two significant figures for this number.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
from math import floor, log10
x = 123456
print(round(x, -int(floor(log10(abs(x)))) + 1))
`}`, 120000, 0, 'Two significant figures of 123,456 give 120,000.', 'Significant figures'),
      nq('application', r`A two-panel figure must fit a 7-inch-wide page at 600 dpi (line art). How many pixels wide is the whole figure?`, 4200, 0, r`$7\times600=4200$.`, 'Resolution'),
      nq('application', r`Bik et al. found problematic duplication in about 4% of 20,000 papers. Roughly how many papers is that?`, 800, 0, r`$0.04\times20000=800$.`, 'Image integrity'),
      mc('concept', 'When is a table better than a figure?', [
        ['When readers need exact values of many quantities', 'Correct.'],
        ['When the main message is a trend over time', 'A line figure shows trends better.'],
        ['When there is only one number to report', 'Put a single number in the text.'],
        ['Whenever the data are numerical', 'Many numerical results are clearer as figures.'],
      ], 'Tables for exact values, figures for patterns.', 'Figure or table', 1),
      mc('transfer', 'A Western blot band is faint. Which adjustment is acceptable?', [
        ['Adjusting brightness and contrast of the whole image, and stating it in the methods', 'Correct.'],
        ['Brightening only the faint band', 'Selective adjustment misrepresents the data.'],
        ['Copying a stronger band from another blot', 'That is fabrication.'],
        ['Removing a band that looks odd', 'Removing data is falsification.'],
      ], 'Adjust whole images only, and declare it.', 'Image ethics'),
      mc('interpretation', 'A table reports a mean of 3.14159265 kg from 12 measurements on a scale reading to 0.1 kg. What does this suggest?', [
        ['The author reported more digits than the measurement supports', 'Correct: about 3.1 kg is appropriate.'],
        ['The scale was very precise', 'It reads to 0.1 kg.'],
        ['The mean is exactly π', 'A coincidence of digits is not meaningful.'],
        ['The data are fabricated', 'More likely careless rounding.'],
      ], 'Report precision you have.', 'Precision in tables', 3),
    ],
  },
  {
    id: 'rm-u9-9-3',
    title: 'Citations and Referencing',
    core: r`**Citations** in the text point to **references** in a list at the end. Together they credit others’ work, let readers check claims, and show where your contribution begins.

**What needs a citation.** Others’ ideas, findings, data, methods, figures and words, whether quoted or paraphrased. Common knowledge in the field (water boils at 100 °C at sea level) does not. When in doubt, cite.

**Styles.** Two families:
- **Author–date** (APA, Harvard, Chicago author–date): “(Cronbach, 1951)”, list alphabetical by author.
- **Numbered** (Vancouver, IEEE, Nature): “[3]” or a superscript, list in order of first citation.
Disciplines and journals choose a style; a reference manager (topic 3.4) formats it. In APA 7th edition, a work by one or two authors is cited with all names (“Wild and Pfannkuch, 1999”), and three or more as the first author plus “et al.”

**Quoting, paraphrasing, summarising.**
- *Quote* exact words in quotation marks with a page number, sparingly, when the wording itself matters.
- *Paraphrase* in genuinely your own words and sentence structure, with a citation. Changing a few words of someone else’s sentence is still plagiarism (“patchwriting”).
- *Summarise* the main point of a longer passage, with a citation.

**Plagiarism** is presenting others’ work as your own. It includes copying text without quotation marks, paraphrasing too closely, reusing figures without credit, and **self-plagiarism**: republishing your own earlier text or data as new without disclosure. Similarity-checking software flags overlap; it does not decide plagiarism, which requires judgement.

**Citing accurately.** Cite the source that actually supports the claim (topic 3.4), check that it says what you say it says, and prefer primary sources to reviews for specific findings. Citation errors are common: a cited paper may not contain the claim at all.

${py`
def cite_apa(authors, year):
    surnames = [a.split(',')[0] for a in authors]
    if len(surnames) == 1:
        names = surnames[0]
    elif len(surnames) == 2:
        names = f'{surnames[0]} & {surnames[1]}'
    else:
        names = f'{surnames[0]} et al.'
    return f'({names}, {year})'

print(cite_apa(['Cronbach, L. J.'], 1951))
print(cite_apa(['Wild, C. J.', 'Pfannkuch, M.'], 1999))
print(cite_apa(['Munafò, M. R.', 'Nosek, B. A.', 'Bishop, D. V. M.'], 2017))
# Output:
# (Cronbach, 1951)
# (Wild & Pfannkuch, 1999)
# (Munafò et al., 2017)
`}

(APA uses “&” inside parentheses and “and” in running text.)`,
    terms: [
      ['Citation', 'A brief in-text pointer to a source.'],
      ['Reference list', 'The full details of every cited source, in a set style.'],
      ['Author–date style', 'A referencing style that cites by author surname and year.'],
      ['Numbered style', 'A referencing style that cites by number in order of first appearance.'],
      ['Paraphrase', 'Restating a source’s idea in one’s own words and structure, with citation.'],
      ['Self-plagiarism', 'Reusing one’s own published text or data as new without disclosure.'],
    ],
    math: [
      [r`\text{similarity}=\frac{\text{matched words}}{\text{total words}}`, 'What similarity software reports; a number to investigate, not a verdict.'],
      [r`\text{reference number}=\text{order of first citation}`, 'How numbered styles assign numbers.'],
    ],
    example: {
      title: 'Patchwriting versus paraphrase',
      q: 'Source: “Low statistical power undermines the purpose of scientific research; it reduces the chance of detecting a true effect.” Student version: “Low statistical power undermines the aim of research; it lowers the chance of finding a true effect (Button et al., 2013).” Is this acceptable?',
      a: 'No: it keeps the source’s structure and most of its words, changing only a few (patchwriting), even though it is cited. A real paraphrase: “Button et al. (2013) argue that small studies are doubly harmful: they often miss real effects, and the effects they do report are less likely to be true.” Or quote the original sentence in quotation marks with a page number.',
    },
    pitfall: ['If I cite the source, I can copy its sentences.', 'Citation credits the idea; copied wording still needs quotation marks. Without them, copied text is plagiarism even with a citation.'],
    extension: ['Citation practices and metrics', 'Citation counts feed metrics such as the h-index and journal impact factors. These are poor measures of the quality of individual papers or people; initiatives such as the San Francisco Declaration on Research Assessment (DORA) urge evaluators to read the work instead.'],
    checks: [
      { p: r`In a numbered style, sources are first cited in the order Smith, Lee, Smith, Khan. What number does Khan get?`, hint: 'Repeated sources keep their first number.', num: 3, tol: 0, why: 'Smith [1], Lee [2], Smith again [1], Khan [3].' },
      { p: r`What does this print?

${py`
order = []
for source in ['Smith', 'Lee', 'Smith', 'Khan', 'Lee', 'Ortiz']:
    if source not in order:
        order.append(source)
print(order.index('Ortiz') + 1)
`}`, hint: 'Number sources by first appearance.', num: 4, tol: 0, why: 'Ortiz is the fourth new source, so it is reference [4].' },
    ],
    qs: [
      nq('application', r`A 3,000-word essay shows 12% similarity, of which 9 percentage points are properly quoted and referenced material. How many words of unexplained overlap remain to check?`, 90, 0, r`3% of 3,000 = 90 words.`, 'Similarity reports'),
      nq('application', `What does this print?

${py`
authors = ['Open Science Collaboration']
print(len(authors))
`}`, 1, 0, 'A group author counts as one author and is cited by its name: (Open Science Collaboration, 2015).', 'Group authors'),
      nq('application', r`In APA 7th edition, from how many authors onwards is a work cited in text as “First author et al.”? Give the number.`, 3, 0, 'Three or more authors: first author plus et al.; one or two authors: all names.', 'Citation style'),
      mc('concept', 'Which needs a citation?', [
        ['A specific statistic you read in a report', 'Correct: it is someone else’s finding.'],
        ['That the Earth orbits the Sun', 'Common knowledge.'],
        ['Your own new result in this paper', 'It is reported in your Results.'],
        ['The fact that the year has twelve months', 'Common knowledge.'],
      ], 'Cite others’ specific findings and ideas.', 'What to cite', 1),
      mc('transfer', 'You want to reuse a figure from a published paper in your thesis. What should you do?', [
        ['Check the licence or request permission, and credit the source in the legend', 'Correct.'],
        ['Copy it without comment, since it is published', 'Published does not mean free to reuse.'],
        ['Redraw it slightly differently and present it as yours', 'Still the other authors’ work.'],
        ['Cite it only in the reference list', 'The legend must make the source clear.'],
      ], 'Figures need credit and, often, permission.', 'Reusing figures'),
      mc('interpretation', 'A paper cites a study for the claim that “exercise halves depression risk”, but the cited study found a 15% reduction in an observational sample. What has happened?', [
        ['A citation error that misrepresents the source', 'Correct: always check that sources say what is claimed.'],
        ['A legitimate paraphrase', 'It changes the finding.'],
        ['Self-plagiarism', 'Not relevant.'],
        ['A typographical error in the reference list', 'The claim itself is wrong.'],
      ], 'Check what sources actually say.', 'Citation accuracy', 3),
    ],
  },
  {
    id: 'rm-u9-9-4',
    title: 'Presentations and Posters',
    core: r`A talk or poster is not a paper read aloud. It has less time and less attention, so it carries **one main message**, chosen for the audience.

**Talks** (after Bourne, 2007):
- Know the audience: specialists, a mixed department, or the public? Define terms accordingly.
- Plan about one slide per minute, fewer if slides are complex. A 12-minute talk has roughly 10–12 slides, including title and conclusion.
- Structure: the question and why it matters; what you did; what you found (the key figure or two); what it means; one take-home message.
- Slides support speech: few words, large readable figures (redrawn for slides, not pasted from the paper), one idea per slide.
- Rehearse with a timer; finish early rather than late. Prepare for questions, including “what are the limitations?”.

**Posters** (after Erren and Bourne, 2007):
- A poster is read standing, at a distance, in a few minutes. Lead with a title that states the finding.
- Layout in columns, read top to bottom and left to right, with generous white space.
- Mostly figures; short text blocks; conclusions prominent.
- Text must be readable from a distance: titles readable from several metres, body text from about 1–2 m.
- Be ready with a 30-second and a 2-minute spoken summary.

**Readable sizes.** A common rule of thumb for signage is about 1 inch (2.5 cm) of letter height for every 10 feet (3 m) of reading distance. In typographic points (1 pt = 1/72 inch, and a font’s point size is roughly 1.4 times its capital height), this gives:

${py`
def font_points(distance_m, inches_per_10ft=1.0):
    letter_height_in = distance_m / 3.048 * inches_per_10ft
    return round(letter_height_in * 72 * 1.4)

for d in (1.5, 3.0, 6.0):
    print(d, font_points(d))
# Output:
# 1.5 50
# 3.0 99
# 6.0 198
`}

These signage rules are generous. Posters are read up close, so body text of 24–32 pt (about right for 1 m by the same rule) and titles of 72 pt or more (several metres) are usual.

**Accessibility.** Use high contrast, sans-serif fonts, colour-blind-safe palettes and labels in addition to colour. In talks, describe figures aloud for those who cannot see them well.`,
    terms: [
      ['Take-home message', 'The single main point the audience should remember.'],
      ['Audience analysis', 'Deciding what the listeners already know and need, before preparing.'],
      ['Elevator pitch', 'A 30-second spoken summary of the work.'],
      ['Point (typography)', 'A unit of font size, 1/72 of an inch.'],
      ['White space', 'Empty space that separates and organises content.'],
      ['Visual hierarchy', 'Ordering elements by size and position so readers see the most important first.'],
    ],
    math: [
      [r`n_{\text{slides}}\approx t_{\text{min}}`, 'About one slide per minute of speaking time.'],
      [r`h_{\text{letter}}\approx\frac{d}{10\ \text{ft}}\times1\ \text{in}`, 'Rule of thumb for letter height at reading distance d.'],
    ],
    example: {
      title: 'Cutting a talk to fit',
      q: 'You have a 10-minute conference slot and a 30-slide talk from your thesis defence. What do you do?',
      a: 'Choose one message: the main finding and why it matters. Keep about 10 slides: title; the problem (1); the question (1); methods in one diagram (1–2); the key result figure (2–3); what it means (1); take-home message and acknowledgements (1). Move details to backup slides for questions. Rehearse to 9 minutes.',
    },
    pitfall: ['Putting the full text on the slides helps the audience follow.', 'People cannot read and listen at the same time. Dense slides compete with the speaker; keep slides visual and let the speech carry the explanation.'],
    extension: ['Better posters', 'Some poster formats put the main finding in plain language in large type in the centre, with details at the sides, so passers-by get the message in seconds. Whatever the format, test it: ask someone to look for 10 seconds and say what the finding was.'],
    checks: [
      { p: r`How many slides would you plan for a 15-minute talk at one per minute?`, hint: 'About one per minute.', num: 15, tol: 0, why: 'About 15 slides, fewer if some are complex.' },
      { p: r`What does this print?

${py`
print(round(30 / 72 * 2.54, 2))
`}`, hint: 'Convert 30 pt to cm: 1 pt = 1/72 inch, 1 inch = 2.54 cm.', num: 1.06, tol: 0, why: '30 pt is about 1.06 cm of font size.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
talk_minutes, minutes_per_slide = 20, 1.5
print(round(talk_minutes / minutes_per_slide))
`}`, 13, 0, '20 / 1.5 ≈ 13 slides for a talk with some complex slides.', 'Planning slides'),
      nq('application', r`A poster is 84 cm wide with 3 columns, 3 cm margins at both edges and 2 cm gaps between columns. How wide is each column, in cm (two decimals)?`, 24.67, 0.005, r`$(84-2\times3-2\times2)/3=74/3=24.67$ cm.`, 'Poster layout'),
      nq('application', r`At about 1 inch of letter height per 10 feet, what letter height in inches suits a title to be read from 20 feet?`, 2, 0, '20/10 × 1 inch = 2 inches.', 'Readable sizes'),
      mc('concept', 'What should a short conference talk focus on?', [
        ['One main message, with just enough method to trust it', 'Correct.'],
        ['Every analysis performed', 'Too much for the time.'],
        ['The full literature review', 'Only the context needed for the message.'],
        ['Reading the abstract aloud', 'A talk is not a reading.'],
      ], 'One message per talk.', 'Talks', 1),
      mc('transfer', 'Your poster uses red and green to distinguish two groups. What change improves accessibility most?', [
        ['Use a colour-blind-safe palette and add direct labels or different marker shapes', 'Correct.'],
        ['Make the red brighter', 'Red–green confusion remains.'],
        ['Add more colours', 'More colours make it harder.'],
        ['Remove the legend', 'That removes information.'],
      ], 'Do not rely on colour alone.', 'Accessible design'),
      mc('interpretation', 'After your talk, a listener asks a question you cannot answer. What is the best response?', [
        ['Say you do not know, suggest how it could be tested, and offer to follow up', 'Correct: honest and constructive.'],
        ['Invent a plausible answer', 'That misleads.'],
        ['Dismiss the question', 'Unhelpful and discourteous.'],
        ['Repeat your conclusion', 'It avoids the question.'],
      ], 'Honesty about the limits of your knowledge builds trust.', 'Questions', 3),
    ],
  },

  /* ---------------- Unit 10: Research Integrity ---------------- */
  {
    id: 'rm-u10-10-1',
    title: 'Ethics Approval and Consent',
    core: r`Research with people, animals or personal data needs ethical review *before* it starts. Ethics committees (research ethics committees, institutional review boards) weigh risks against benefits and check consent, confidentiality and fairness. Teacher or supervisor approval is not ethics approval.

**Principles.** The Belmont Report (1979) set out three:
- **Respect for persons**: treat people as autonomous; protect those with reduced autonomy. In practice: informed consent.
- **Beneficence**: do no harm; maximise benefits and minimise risks.
- **Justice**: distribute the burdens and benefits of research fairly; do not recruit vulnerable groups just because they are convenient.
The Declaration of Helsinki (World Medical Association, 2013) applies these to medical research, including the rule that the wellbeing of participants takes precedence over the interests of science.

**Informed consent** must be:
- *informed*: purpose, procedures, duration, risks, benefits, alternatives, confidentiality, how data will be used and shared;
- *understood*: in plain language, at a suitable reading level, with time for questions;
- *voluntary*: free of pressure (care with students, employees, patients of the researcher);
- *ongoing*: participants may withdraw at any time without penalty.
Children give *assent* alongside parental consent; adults who lack capacity need special safeguards.

**Deception** (withholding the true aim) is acceptable only when necessary, low-risk and followed by **debriefing**. **Confidentiality** and data protection (topic 6.3) are part of ethics, not paperwork.

**Animal research** follows the **3Rs**: *Replace* animals where possible, *Reduce* numbers (with proper power analysis), *Refine* procedures to minimise suffering; and is reported following ARRIVE 2.0 (Percie du Sert et al., 2020).

**Rare risks add up.** A procedure with a small risk per participant can still be likely to harm someone across a study, which the risk assessment must recognise:

${py`
p_harm = 1 / 2000          # risk of a serious reaction per participant
for n in (100, 500, 2000):
    print(n, round(1 - (1 - p_harm) ** n, 3))
# Output:
# 100 0.049
# 500 0.221
# 2000 0.632
`}`,
    terms: [
      ['Ethics committee', 'An independent body that reviews research proposals for ethical acceptability.'],
      ['Informed consent', 'Voluntary agreement to take part, given with understanding of what participation involves.'],
      ['Assent', 'Agreement from a child or person who cannot legally consent, alongside consent from a guardian.'],
      ['Debriefing', 'Explaining the true purpose of a study to participants afterwards, especially after deception.'],
      ['Vulnerable participants', 'People at greater risk of harm or coercion, needing extra safeguards.'],
      ['The 3Rs', 'Replacement, Reduction and Refinement in animal research.'],
    ],
    math: [
      [r`P(\geq 1\ \text{event})=1-(1-p)^n`, 'Probability that a risk p affects at least one of n participants.'],
      [r`E[\text{events}]=np`, 'Expected number of adverse events.'],
    ],
    example: {
      title: 'Spotting ethical problems',
      q: 'A lecturer plans to survey her own students about cheating, during class, with names on the forms, to be published. What should change?',
      a: 'Power relationship: students may feel unable to refuse; recruitment should be by a third party, outside class, with clear statement that participation does not affect grades. Sensitive topic: responses about cheating could harm students, so the survey should be anonymous (no names), data stored securely, and results reported only in aggregate. Ethics approval is required before starting, with an information sheet and consent process explaining the right to withdraw.',
    },
    pitfall: ['Anonymous online surveys do not need ethical review.', 'They may still involve sensitive topics, vulnerable participants, re-identifiable data or psychological risk. Most institutions require review or at least a formal exemption decision; the researcher cannot decide alone.'],
    extension: ['Community engagement', 'In research with communities (for example indigenous groups or patient groups), ethics increasingly includes partnership: involving the community in setting questions, interpreting results and sharing benefits, and respecting collective as well as individual consent.'],
    checks: [
      { p: r`A side effect occurs in 1 in 500 participants. How many are expected among 1,500 participants?`, hint: 'n × p.', num: 3, tol: 0, why: r`$1500/500=3$.` },
      { p: r`What does this print?

${py`
p, n = 0.001, 1000
print(round(1 - (1 - p) ** n, 2))
`}`, hint: 'At least one event.', num: 0.63, tol: 0, why: 'With n = 1/p, the probability of at least one event is about 1 − 1/e ≈ 0.63.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import math
p = 1 / 300
n = math.ceil(math.log(0.05) / math.log(1 - p))
print(n)
`}`, 898, 0, 'To have a 95% chance of observing at least one event with risk 1 in 300, about 898 participants are needed (close to the “rule of three”: 3 × 300 = 900).', 'Detecting rare harms'),
      nq('application', r`A trial observes 0 serious events in 600 participants. By the “rule of three”, what is the approximate upper 95% limit of the event rate? Give it as 1 in N; what is N?`, 200, 0, r`Upper limit ≈ 3/600 = 1/200.`, 'Rule of three'),
      nq('application', r`An animal study planned 20 mice per group by habit, but a power analysis shows 12 suffice. With 4 groups, how many mice does following the power analysis save?`, 32, 0, r`$(20-12)\times4=32$ mice: the “Reduce” principle.`, 'Reduction'),
      mc('concept', 'Which Belmont principle does informed consent mainly serve?', [
        ['Respect for persons', 'Correct: it respects autonomy.'],
        ['Beneficence', 'That concerns risks and benefits.'],
        ['Justice', 'That concerns fair selection and distribution.'],
        ['Reproducibility', 'Not an ethical principle in Belmont.'],
      ], 'Consent expresses respect for autonomy.', 'Ethical principles', 1),
      mc('transfer', 'A study must briefly mislead participants about its aim to avoid biasing their behaviour. What is required?', [
        ['Ethics approval for the deception, minimal risk, and a full debriefing afterwards with the option to withdraw data', 'Correct.'],
        ['Nothing, if the deception is harmless', 'It still needs approval and debriefing.'],
        ['The study cannot be done', 'Justified, approved deception is allowed.'],
        ['Telling participants after publication', 'Debriefing must be prompt.'],
      ], 'Deception needs justification and debriefing.', 'Deception'),
      mc('interpretation', 'A participant asks to withdraw halfway through a study. What should happen?', [
        ['They may withdraw without penalty, and their data are handled as the consent form stated', 'Correct.'],
        ['They must finish because they consented', 'Consent is ongoing and can be withdrawn.'],
        ['They lose any payment already earned', 'Penalising withdrawal undermines voluntariness.'],
        ['Their data must be published anyway', 'Use of data follows the agreed terms.'],
      ], 'Withdrawal is always possible.', 'Voluntariness', 3),
    ],
  },
  {
    id: 'rm-u10-10-2',
    title: 'Reproducibility',
    core: r`Terms vary between fields; a common usage:
- **Computational reproducibility**: the same data and the same code give the same results.
- **Replicability**: a new study, with new data, following the same methods, finds a consistent result.
- **Robustness / generalisability**: the result holds under different reasonable analyses, methods or populations.

**The replication crisis.** In the 2010s, large projects found that many published findings did not replicate. The Open Science Collaboration (2015) repeated 100 psychology experiments: 97% of the originals had significant results, but only 36% of the replications did, and replication effects were on average about half as large. Similar efforts in cancer biology, economics and other fields found related problems. In a survey of 1,576 researchers, more than 70% said they had tried and failed to reproduce another scientist’s experiment (Baker, 2016).

**Causes** (Munafò et al., 2017):
- low statistical power (Button et al., 2013);
- flexible analysis and selective reporting (p-hacking, HARKing; Simmons et al., 2011; Head et al., 2015);
- publication bias against null results (Rosenthal, 1979, called it the “file drawer problem”);
- incentives that reward novel, positive results over careful ones, which can select for poor methods over time (Smaldino and McElreath, 2016);
- insufficient detail in methods, and unavailable data and code.

**Why low power makes replication fail.** If an original study had low power, its significant estimate is inflated; a replication of the same size has the same low power, and finds a smaller effect:

${py`
import numpy as np
from scipy import stats

rng = np.random.default_rng(2)
true_d, n = 0.3, 25
orig_effects, replicated = [], 0
for _ in range(4000):
    a = rng.normal(true_d, 1, n); b = rng.normal(0, 1, n)
    if stats.ttest_ind(a, b).pvalue < 0.05 and a.mean() > b.mean():
        orig_effects.append(a.mean() - b.mean())
        a2 = rng.normal(true_d, 1, n); b2 = rng.normal(0, 1, n)
        replicated += stats.ttest_ind(a2, b2).pvalue < 0.05
print(round(np.mean(orig_effects), 2), round(replicated / len(orig_effects), 2))
# Output:
# 0.69 0.17
`}

The published (significant) originals overstate the true effect of 0.3 more than twofold, and only a small fraction of exact replications succeed, without any misconduct.

**What helps.** Adequate power; preregistration; sharing data, code and materials; detailed methods; reporting all outcomes; replication studies valued and published; scripted analyses under version control (Sandve et al., 2013).`,
    terms: [
      ['Computational reproducibility', 'Obtaining the same results from the same data and code.'],
      ['Replicability', 'Obtaining consistent results in a new study that collects new data with the same methods.'],
      ['Replication crisis', 'The finding, across several fields, that many published results do not replicate.'],
      ['Publication bias', 'The tendency for studies with significant or positive results to be published more often.'],
      ['File drawer problem', 'Unpublished null results hidden away, distorting the literature.'],
      ['Direct replication', 'A replication that follows the original methods as closely as possible.'],
    ],
    math: [
      [r`P(\text{replication significant})\approx 1-\beta_{\text{rep}}`, 'If the effect is real, a replication succeeds with probability equal to its power for the true effect.'],
      [r`E[\hat d\mid\text{significant}]>d\ \text{when power is low}`, 'Selection on significance inflates estimates (the winner’s curse).'],
    ],
    example: {
      title: 'Planning a replication',
      q: 'An original study (n = 20 per group) reported d = 0.8. How should a replication be sized?',
      a: 'Not for d = 0.8: the original estimate is probably inflated. Plan for a smaller, plausible effect (for example d = 0.4, or the lower end of the original CI), or use a larger sample so that even a much smaller effect could be detected and estimated precisely. At d = 0.4, 80% power needs about 100 per group. Preregister the protocol and analysis, and ideally consult the original authors on methods.',
    },
    pitfall: ['A failed replication shows the original authors made mistakes or cheated.', 'Both studies are subject to chance; with modest power, a true effect will often fail to replicate, and a false positive will usually fail. Replications are evidence to combine, not verdicts on people.'],
    extension: ['Multi-lab replications', 'Many Labs and Registered Replication Reports run the same preregistered protocol in dozens of laboratories, giving precise estimates and showing how much effects vary between sites. They have confirmed some classic findings and failed to confirm others.'],
    checks: [
      { p: r`If 100 original studies had 36 successful replications, what percentage replicated?`, hint: 'A direct proportion.', num: 36, tol: 0, why: '36 of 100 = 36%.' },
      { p: r`What does this print?

${py`
from statsmodels.stats.power import TTestIndPower
print(round(TTestIndPower().power(effect_size=0.3, nobs1=25, alpha=0.05), 2))
`}`, hint: 'The power of each study in the simulation.', num: 0.18, tol: 0, why: 'About 0.18: such studies detect a true d = 0.3 less than one time in five.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import math
from statsmodels.stats.power import TTestIndPower
print(math.ceil(TTestIndPower().solve_power(effect_size=0.4, alpha=0.05, power=0.8)))
`}`, 100, 0, 'About 100 per group to detect d = 0.4 with 80% power.', 'Sizing a replication'),
      nq('application', r`A field’s studies have 35% power for true effects. If all tested effects are real, what fraction of exact replications of significant studies is expected to succeed?`, 0.35, 0, 'Each replication has the same 35% power, so about 35% succeed even though every effect is real.', 'Power and replication'),
      nq('application', r`Of 60 studies run in a lab, 15 gave significant results and were published; the rest stayed in the file drawer. What fraction of the lab’s studies was published?`, 0.25, 0, '15/60 = 0.25: three quarters of the evidence is invisible.', 'File drawer'),
      mc('concept', 'What is the difference between reproducibility and replicability as used here?', [
        ['Reproducibility reuses the same data and code; replicability collects new data', 'Correct.'],
        ['They are identical', 'They are distinguished in this usage.'],
        ['Reproducibility needs a new sample', 'That is replicability.'],
        ['Replicability concerns only computer code', 'It concerns new studies.'],
      ], 'Same data versus new data.', 'Terms', 1),
      mc('transfer', 'You cannot reproduce the figures of your own paper from two years ago. What practice would have prevented this?', [
        ['Scripted analysis from raw data, under version control, with recorded software versions', 'Correct.'],
        ['Saving the final figures as PNG', 'That keeps outputs, not how they were made.'],
        ['Doing the analysis by hand in a spreadsheet', 'Hard to trace and repeat.'],
        ['Deleting intermediate files', 'That makes it harder.'],
      ], 'Scripts and versions make results reproducible.', 'Computational reproducibility'),
      mc('interpretation', 'A large replication finds d = 0.1 (95% CI 0.02 to 0.18) where the original found d = 0.6. What is the best reading?', [
        ['The effect is probably real but much smaller than originally reported', 'Correct: the CI excludes 0 and excludes large effects.'],
        ['The original finding is completely false', 'The replication suggests a small real effect.'],
        ['The replication failed because it was too large', 'Large samples give precise estimates.'],
        ['Both studies agree', 'The estimates differ markedly.'],
      ], 'Compare effect sizes and intervals.', 'Interpreting replications', 3),
    ],
  },
  {
    id: 'rm-u10-10-3',
    title: 'Open Science',
    core: r`**Open science** makes the process and products of research available for scrutiny and reuse. Its practices address the causes of irreproducibility directly (topic 10.2).

**Preregistration.** Before collecting or analysing data, record the hypotheses, design, sample size, exclusion rules and analysis plan in a time-stamped, public registry (OSF Registries, AsPredicted, ClinicalTrials.gov for trials). It separates confirmatory from exploratory analyses: deviations are allowed but visible (Nosek et al., 2018). In **registered reports**, peer review happens before data collection and publication is agreed in advance.

**Why fixed plans matter.** Peeking at the data and stopping as soon as p < 0.05 (“optional stopping”) inflates the false-positive rate far above α:

${py`
import numpy as np
from scipy import stats

rng = np.random.default_rng(5)
false_pos = 0
for _ in range(2000):
    a = rng.normal(size=100); b = rng.normal(size=100)    # no true effect
    for n in range(10, 101, 10):                          # test after every 10 per group
        if stats.ttest_ind(a[:n], b[:n]).pvalue < 0.05:
            false_pos += 1
            break
print(round(false_pos / 2000, 2))
# Output:
# 0.18
`}

Ten looks turn a nominal 5% error rate into roughly 20%. A preregistered stopping rule (or a sequential design with adjusted thresholds) prevents this.

**Open data, code and materials.** Share them in repositories with DOIs and licences (topic 6.3), FAIR where open sharing is not possible. Shared code lets others find errors (including your own) and build on your work.

**Open access.** Publications free to read: *gold* (published open by the journal, sometimes with a fee), *green* (an accepted manuscript deposited in a repository), *diamond* (free for readers and authors). Piwowar et al. (2018) estimated that at least 28% of the scholarly literature was open access, rising for recent articles. Preprints (topic 9.1) are another route.

**Standards and incentives.** The TOP guidelines (Nosek et al., 2015) define levels of transparency journals can require for citation, data, code, materials, design and analysis, preregistration and replication. Open practices are associated with more citations, media coverage and collaboration (McKiernan et al., 2016), though causation is hard to establish.

**Limits.** Openness is balanced against privacy (personal data), safety (dual-use research), Indigenous data sovereignty and commercial confidentiality. “As open as possible, as closed as necessary.”`,
    terms: [
      ['Preregistration', 'A time-stamped public record of a study’s hypotheses, design and analysis plan made before the data are analysed.'],
      ['Registered report', 'A publication format in which protocols are peer-reviewed and accepted before data collection.'],
      ['Optional stopping', 'Repeatedly testing as data accumulate and stopping when significant, which inflates false positives.'],
      ['Open access', 'Free online access to research publications.'],
      ['Open data', 'Research data made available for anyone to access and reuse, with a licence.'],
      ['TOP guidelines', 'Transparency and Openness Promotion guidelines: levels of open practice journals can adopt.'],
    ],
    math: [
      [r`P(\text{false positive with }k\text{ independent tests})=1-(1-\alpha)^k`, 'An upper reference for repeated looks (interim looks are correlated, so the real inflation is lower).'],
      [r`\alpha_{\text{per look}}<\alpha_{\text{overall}}`, 'Sequential designs spend the overall α across looks.'],
    ],
    example: {
      title: 'What goes in a preregistration',
      q: 'List the core elements of a preregistration for a study of whether background music affects reading comprehension.',
      a: 'Hypothesis (comprehension will be lower with lyrical music than silence; two-sided test); design (within-subjects, three conditions: silence, instrumental, lyrical, counterbalanced); participants and sample size (n = 90, 80% power for d = 0.3 within-subjects), eligibility and exclusion rules (e.g. failing an attention check); measures (a named 20-item test, parallel forms); primary analysis (repeated-measures model, planned contrast lyrical vs silence); handling of missing data; what will be treated as exploratory.',
    },
    pitfall: ['Preregistration forbids exploratory analysis.', 'It only requires that exploratory analyses be labelled as such. Unexpected findings can be reported and are often valuable; they are presented as hypotheses for future tests rather than as confirmed.'],
    extension: ['Open peer review', 'Some journals publish reviewers’ reports, authors’ responses and sometimes reviewers’ names alongside articles. This makes the review process accountable and gives credit for reviewing, though it may discourage some junior reviewers from criticising senior authors.'],
    checks: [
      { p: r`With 5 independent tests at α = 0.05, what is the chance of at least one false positive? (Two decimals.)`, hint: '1 − 0.95⁵.', num: 0.23, tol: 0.005, why: r`$1-0.95^5=0.226$; correlated interim looks inflate less, but still substantially.` },
      { p: r`What does this print?

${py`
alpha, looks = 0.05, 5
print(round(alpha / looks, 3))
`}`, hint: 'A simple (Bonferroni-style) per-look threshold.', num: 0.01, tol: 0, why: 'Testing at 0.01 at each of 5 looks keeps the overall false-positive rate at or below 0.05.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import numpy as np
from scipy import stats
rng = np.random.default_rng(9)
hits = 0
for _ in range(2000):
    a = rng.normal(size=50); b = rng.normal(size=50)
    hits += stats.ttest_ind(a, b).pvalue < 0.05
print(round(hits / 2000, 2))
`}`, 0.05, 0, 'With a single preregistered test at the final sample, the false-positive rate is about 0.05, as designed.', 'A single planned test'),
      nq('application', r`A survey estimates that 28% of 70 million articles are open access. How many million is that?`, 19.6, 0.05, r`$0.28\times70=19.6$ million.`, 'Open access'),
      nq('application', r`A researcher plans to look at the data after every 20 participants up to 100. How many looks is that?`, 5, 0, '20, 40, 60, 80, 100: five looks, each needing an adjusted threshold.', 'Interim looks'),
      mc('concept', 'What is the main purpose of preregistration?', [
        ['To make clear which analyses were planned before seeing the data', 'Correct: it distinguishes confirmation from exploration.'],
        ['To guarantee significant results', 'It does the opposite of encouraging that.'],
        ['To replace ethics approval', 'They are separate.'],
        ['To keep the study secret', 'Registrations are usually public, sometimes after an embargo.'],
      ], 'Preregistration time-stamps the plan.', 'Preregistration', 1),
      mc('transfer', 'Your data contain health records that cannot be shared publicly. How can you still practise open science?', [
        ['Share code, materials and metadata openly, and the data under controlled access or as a synthetic version', 'Correct.'],
        ['Share the raw health records anyway', 'That breaches privacy and consent.'],
        ['Share nothing', 'Much can still be shared.'],
        ['Delete the data after publication', 'That prevents verification.'],
      ], 'As open as possible, as closed as necessary.', 'Limits of openness'),
      mc('interpretation', 'A preregistered study reports its planned primary outcome as null, and a significant result for an outcome not in the plan, labelled exploratory. How should readers treat the exploratory result?', [
        ['As a hypothesis worth testing in a new study', 'Correct.'],
        ['As confirmed evidence', 'It was not planned, so it is not a confirmatory test.'],
        ['As misconduct', 'Labelled exploratory analysis is good practice.'],
        ['As proof that the study failed', 'A null primary result is still a result.'],
      ], 'Exploratory results generate hypotheses.', 'Confirmatory versus exploratory', 3),
    ],
  },
  {
    id: 'rm-u10-10-4',
    title: 'Reflection on the Research Process',
    core: r`Research skill grows by reflecting on what happened, not just by doing more projects. Reflection also belongs in the integrity of research: recognising pressures and mistakes is how they are corrected.

**Structured reflection.** Reflective cycles (such as Gibbs’s) move through: *description* (what happened?), *feelings*, *evaluation* (what went well and badly?), *analysis* (why?), *conclusion* (what else could have been done?) and *action plan* (what will I do next time?). A project “post-mortem” or “retrospective” does the same for a team.

**Questions worth asking at the end of a project.**
- Did the question stay the same? If it changed, why, and was the change documented?
- Which design decisions limited the conclusions most?
- Where did time go, compared with the plan (topic 1.2)?
- Which deviations from the protocol happened, and were they reported?
- What would a sceptical reader challenge first?
- What did I learn about the topic, and about doing research?

**Integrity: the spectrum of conduct.**
- **Research misconduct** is usually defined as **fabrication** (making up data), **falsification** (manipulating data, materials or processes) and **plagiarism** (FFP).
- **Questionable research practices** (QRPs) are less clear-cut but more common: not reporting all outcomes or conditions, stopping data collection when significant, excluding data after seeing results, rounding p-values down, HARKing.

In a meta-analysis of surveys, about 2% of scientists admitted having fabricated or falsified data at least once, and up to about 34% admitted questionable practices; reports of colleagues’ behaviour were higher (Fanelli, 2009). Steneck (2006) argued that integrity depends far more on reducing the common QRPs than on catching rare fraud.

**Survey percentages need intervals too.** A self-report proportion from a sample has uncertainty, and social desirability pushes admitted rates down:

${py`
import math
admitted, n = 21, 1000
p = admitted / n
se = math.sqrt(p * (1 - p) / n)
print(round(p, 3), round(p - 1.96 * se, 3), round(p + 1.96 * se, 3))
# Output:
# 0.021 0.012 0.03
`}

**Authorship and credit.** Authors are those who made substantial contributions and take responsibility for the work; contributor-role taxonomies such as CRediT (Allen et al., 2014) record who did what (conceptualisation, data curation, analysis, writing and so on). Agree authorship early and revisit it as roles change.

**Keep a research log.** A dated log of decisions, problems and lessons makes reflection possible and protects against memory’s tendency to tidy the story.`,
    terms: [
      ['Reflective practice', 'Systematically reviewing one’s own work to learn and improve.'],
      ['Fabrication', 'Making up data or results.'],
      ['Falsification', 'Manipulating research materials, processes or data so the record is inaccurate.'],
      ['Questionable research practices', 'Practices short of misconduct that bias results, such as selective reporting.'],
      ['CRediT', 'Contributor Roles Taxonomy: a standard list of roles for recording contributions to research.'],
      ['Research log', 'A dated record of a project’s decisions, problems and lessons.'],
    ],
    math: [
      [r`\hat p\pm1.96\sqrt{\frac{\hat p(1-\hat p)}{n}}`, 'Approximate 95% CI for a survey proportion (use exact or Wilson intervals for small counts).'],
      [r`\text{plan overrun}=\frac{t_{\text{actual}}-t_{\text{planned}}}{t_{\text{planned}}}`, 'How far a stage exceeded its plan, for the project post-mortem.'],
    ],
    example: {
      title: 'A useful reflection',
      q: 'Turn “The project was stressful and the results were disappointing” into a useful reflection.',
      a: '“Recruitment took 14 weeks instead of 6 because only 20% of approached schools replied (I had assumed 50%). This left too little time for the planned interviews, so the qualitative strand was reduced to 6 interviews, below the planned 15. The primary outcome was null with a wide CI, so the study was inconclusive rather than negative. Next time I will pilot recruitment, plan for a lower response rate and set a decision date for scaling back the design.”',
    },
    pitfall: ['Reflection is just writing down how you felt.', 'Feelings are one step, but useful reflection analyses causes and ends with concrete changes to practice.'],
    extension: ['Research culture', 'Integrity is shaped by environment: supervision, workload, incentives, how errors are treated. Labs that make it safe to admit and correct mistakes, and that reward careful work, are more likely to produce reliable research than those that only punish misconduct.'],
    checks: [
      { p: r`A stage was planned for 8 weeks and took 14. What was the overrun as a fraction of the plan?`, hint: '(14 − 8)/8.', num: 0.75, tol: 0, why: '6/8 = 0.75, a 75% overrun.' },
      { p: r`What does this print?

${py`
import math
p, n = 0.34, 400
print(round(1.96 * math.sqrt(p * (1 - p) / n), 3))
`}`, hint: 'Margin of error of a proportion.', num: 0.046, tol: 0, why: 'About ±0.046 around 0.34.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import math
p, n = 0.02, 2500
print(round(p + 1.96 * math.sqrt(p * (1 - p) / n), 3))
`}`, 0.025, 0, 'The upper 95% limit is about 0.025 for 2% admitting fabrication among 2,500 respondents.', 'Uncertainty in survey estimates'),
      nq('application', r`A project budgeted 40 weeks and took 52. By what percentage did it overrun?`, 30, 0, r`$(52-40)/40=0.30$, i.e. 30%.`, 'Plan overrun'),
      nq('application', r`A paper lists 6 authors, and CRediT records show 2 of them contributed only by providing funding. How many authors contributed to conceptualisation, investigation, analysis or writing?`, 4, 0, '6 − 2 = 4. Funding acquisition alone usually does not meet authorship criteria, which is exactly what contributor records make visible.', 'Authorship'),
      mc('concept', 'Which is research misconduct rather than a questionable practice?', [
        ['Inventing data points for participants who did not exist', 'Correct: fabrication.'],
        ['Not reporting a non-significant secondary outcome', 'A questionable practice.'],
        ['Deciding to collect more data after a near-significant result', 'A questionable practice (optional stopping).'],
        ['Presenting an exploratory finding as if predicted', 'HARKing, a questionable practice.'],
      ], 'FFP: fabrication, falsification, plagiarism.', 'Misconduct', 1),
      mc('transfer', 'A team member suggests dropping three participants whose data “look odd” after seeing they weaken the result. What is the best response?', [
        ['Apply only exclusion rules fixed in advance; report any additional exclusion as a sensitivity analysis', 'Correct.'],
        ['Drop them quietly', 'Results-driven exclusion is a questionable practice.'],
        ['Drop them and report only the new result', 'This hides the decision.'],
        ['Replace them with average values', 'That is falsification.'],
      ], 'Exclusions follow pre-set rules.', 'Data exclusion'),
      mc('interpretation', 'Surveys find about 2% of researchers admit fabrication but about 14% say they know a colleague who did. What best explains the gap?', [
        ['Self-reports underestimate sensitive behaviour, and several people may know of the same case', 'Correct: both social desirability and double counting.'],
        ['The surveys were fraudulent', 'No reason to think so.'],
        ['Misconduct is increasing', 'The difference is in how it is reported, not when.'],
        ['The 2% figure is an overestimate', 'Self-reports more likely underestimate.'],
      ], 'Interpret self-reports of sensitive behaviour with care.', 'Survey evidence on misconduct', 3),
    ],
  },
];
