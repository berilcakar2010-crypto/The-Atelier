import type { CourseSpec } from '../build';

/**
 * Research Methodology: the whole research workflow, from a question worth
 * asking to a finished paper and an honest record of what was done.
 * Brought to the full standard (lesson, guided steps, six questions and a lab
 * game per topic).
 *
 * Scope follows the catalog outline; content draws on the reporting
 * guidelines (CONSORT, STROBE, PRISMA, ARRIVE, SRQR) and original papers on
 * method, statistics and research integrity. Wording and code are original.
 * Quantitative examples are Python (NumPy, SciPy, statsmodels) and are run
 * by docs/verification/research_methodology_check.py.
 * Verification: docs/verification/research-methodology.md.
 */
export const researchMethodology: CourseSpec = {
  subject: {
    id: 'rm',
    name: 'Research Methodology',
    shortName: 'Research Methods',
    description: 'The research workflow in any empirical field: kinds of research, research questions, literature reviews, hypotheses, designs, sampling and power, measurement, data management, analysis, interpretation, writing and research integrity.',
    level: 'University (upper division)',
    category: 'Interdisciplinary',
    objectives: [
      'Turn a topic into a focused, answerable research question and say what kind of study can answer it.',
      'Search, read, appraise and synthesise the literature, and manage sources.',
      'State hypotheses and predictions, and operationalise variables.',
      'Choose a design, a sample and a sample size, and judge validity and reliability.',
      'Plan measurement, protocols and data management before collecting data.',
      'Choose an analysis that matches the question and the data, and report effect sizes with uncertainty.',
      'Separate results from interpretation, state limitations and draw proportionate conclusions.',
      'Write, cite and present research, and work ethically, reproducibly and openly.',
    ],
    scope: 'Ten units: what research is; research questions; literature review; hypotheses and theory; methodology and design; data collection; data analysis; interpretation; communicating research; research integrity.',
    priorKnowledge: 'Introductory statistics (AP Statistics or equivalent). Python with NumPy and SciPy helps for the quantitative examples but is not required for the rest.',
    targetProficiency: 'Ready to plan, carry out and write up an independent research project, and to read published research critically.',
    weeklyHours: 5,
    emblem: 'quill',
    provenance: 'scope-reference',
    catalog: { facultyId: 'lang', departmentId: 'lang-res', courseId: 'research-methodology', levels: ['undergraduate', 'advanced-undergraduate', 'graduate', 'research'] },
    references: [
      { id: 'rm-ref-equator', title: 'EQUATOR Network: reporting guidelines library', author: 'EQUATOR Network', url: 'https://www.equator-network.org/reporting-guidelines/', note: 'CONSORT, STROBE, PRISMA, ARRIVE and SRQR are cited by their journal articles.' },
      { id: 'rm-ref-statsmodels', title: 'statsmodels documentation', author: 'statsmodels developers', url: 'https://www.statsmodels.org/stable/index.html' },
    ],
  },
  courseId: 'rm-c',
  courseTitle: 'Research Methodology',
  courseSummary: 'Ten units on doing research well, from the question to the published paper.',
  units: [
    {
      id: 'rm-u1', code: '1', title: 'What Research Is',
      summary: 'Kinds of research, the research cycle, and paradigms and evidence.',
      rationale: 'Knowing what kind of claim a study can support decides everything that follows.',
      objectives: ['Classify a study as descriptive, correlational, experimental or qualitative, and basic or applied.', 'Describe the research cycle and where studies most often fail.', 'Compare positivist, interpretivist and pragmatist paradigms, and rank kinds of evidence.'],
      terms: ['empirical research', 'basic and applied research', 'research cycle', 'paradigm', 'falsifiability', 'hierarchy of evidence'],
      topics: [
        { t: '1.1|Kinds of Research', minutes: 40 },
        { t: '1.2|The Research Cycle', minutes: 40 },
        { t: '1.3|Paradigms and Evidence', minutes: 45 },
      ],
    },
    {
      id: 'rm-u2', code: '2', title: 'Research Questions', prereqs: ['rm-u1'],
      summary: 'Narrowing a topic to a question, making it answerable, and investigative questions in statistics.',
      rationale: 'A vague question cannot fail, and a question that cannot fail cannot teach anything.',
      objectives: ['Narrow a topic to a question with a population, variables and a setting.', 'Make a question answerable with PICO and FINER, and judge feasibility.', 'Write statistical investigative questions and match them to the data that answer them.'],
      terms: ['research question', 'PICO', 'FINER criteria', 'feasibility', 'investigative question', 'unit of analysis'],
      topics: [
        { t: '2.1|From Topic to Question', minutes: 40 },
        { t: '2.2|Making Questions Answerable', minutes: 45 },
        { t: '2.3|Investigative Questions in Statistics', minutes: 45 },
      ],
    },
    {
      id: 'rm-u3', code: '3', title: 'Literature Review', prereqs: ['rm-u2'],
      summary: 'Searching databases, reading papers efficiently, synthesising literature and managing sources.',
      rationale: 'Research joins a conversation; you need to know what has been said.',
      objectives: ['Build a search with Boolean operators and synonyms, and record it so it can be repeated.', 'Read a paper in passes and appraise it.', 'Synthesise studies by theme and, where suitable, by meta-analysis.', 'Manage sources with a reference manager and avoid plagiarism.'],
      terms: ['Boolean search', 'recall and precision of a search', 'three-pass reading', 'critical appraisal', 'meta-analysis', 'reference manager'],
      topics: [
        { t: '3.1|Searching Databases', minutes: 45 },
        { t: '3.2|Reading Papers Efficiently', minutes: 40 },
        { t: '3.3|Synthesising Literature', minutes: 50 },
        { t: '3.4|Source Management', minutes: 35 },
      ],
    },
    {
      id: 'rm-u4', code: '4', title: 'Hypotheses and Theory', prereqs: ['rm-u3'],
      summary: 'Hypotheses and predictions, variables and operationalisation, and models and theory.',
      rationale: 'A hypothesis says what the world would look like if an idea were wrong.',
      objectives: ['Write a hypothesis and the prediction that would test it, and the null and alternative.', 'Name independent, dependent, confounding and mediating variables, and operationalise each.', 'Explain how theories and models generate hypotheses and how evidence bears on them.'],
      terms: ['hypothesis', 'prediction', 'operational definition', 'confounder', 'mediator and moderator', 'theory'],
      topics: [
        { t: '4.1|Hypotheses and Predictions', minutes: 45 },
        { t: '4.2|Variables and Operationalisation', minutes: 45 },
        { t: '4.3|Models and Theory', minutes: 45 },
      ],
    },
    {
      id: 'rm-u5', code: '5', title: 'Methodology and Design', prereqs: ['rm-u4'],
      summary: 'Experimental designs, observational and qualitative designs, sampling and power, and validity and reliability.',
      rationale: 'The design decides which explanations a study can rule out.',
      objectives: ['Design a randomised experiment with controls, blinding and allocation concealment.', 'Choose between cohort, case–control, cross-sectional and qualitative designs.', 'Choose a sampling method and compute a sample size for a stated power.', 'Judge internal, external, construct and statistical-conclusion validity, and measure reliability.'],
      terms: ['randomisation', 'blinding', 'cohort study', 'case–control study', 'statistical power', 'validity and reliability'],
      topics: [
        { t: '5.1|Experimental Designs', minutes: 55 },
        { t: '5.2|Observational and Qualitative Designs', minutes: 50 },
        { t: '5.3|Sampling and Power', minutes: 55 },
        { t: '5.4|Validity and Reliability', minutes: 50 },
      ],
    },
    {
      id: 'rm-u6', code: '6', title: 'Data Collection', prereqs: ['rm-u5'],
      summary: 'Measurement and instruments, protocols and lab notebooks, and data management plans.',
      rationale: 'Data that were not recorded properly cannot be analysed properly.',
      objectives: ['Choose levels of measurement and design questionnaire items without bias.', 'Write a protocol and keep a lab notebook that someone else could follow.', 'Write a data management plan that makes data findable, accessible, interoperable and reusable.'],
      terms: ['level of measurement', 'Likert item', 'protocol', 'lab notebook', 'data management plan', 'FAIR principles'],
      topics: [
        { t: '6.1|Measurement and Instruments', minutes: 50 },
        { t: '6.2|Protocols and Lab Notebooks', minutes: 40 },
        { t: '6.3|Data Management Plans', minutes: 40 },
      ],
    },
    {
      id: 'rm-u7', code: '7', title: 'Data Analysis', prereqs: ['rm-u6'],
      summary: 'Choosing an analysis, statistical inference in research, qualitative analysis and visualising results.',
      rationale: 'The analysis must answer the question that was asked, with honest uncertainty.',
      objectives: ['Match an analysis to the question, the design and the variables.', 'Report estimates, confidence intervals and effect sizes, and correct for multiple tests.', 'Code qualitative data and develop themes systematically.', 'Show the data and their uncertainty in figures.'],
      terms: ['effect size', 'confidence interval', 'p-value', 'multiple comparisons', 'thematic analysis', 'error bar'],
      topics: [
        { t: '7.1|Choosing an Analysis', minutes: 50 },
        { t: '7.2|Statistical Inference in Research', minutes: 55 },
        { t: '7.3|Qualitative Analysis', minutes: 45 },
        { t: '7.4|Visualising Results', minutes: 45 },
      ],
    },
    {
      id: 'rm-u8', code: '8', title: 'Interpretation', prereqs: ['rm-u7'],
      summary: 'Results versus discussion, limitations, and drawing conclusions.',
      rationale: 'Most errors in research are errors of interpretation, not of arithmetic.',
      objectives: ['Separate what was found from what it means.', 'State limitations specifically, with their likely direction and size.', 'Draw conclusions proportionate to the design, including causal claims and generalisation.'],
      terms: ['results', 'discussion', 'limitation', 'confounding', 'generalisability', 'causal inference'],
      topics: [
        { t: '8.1|Results versus Discussion', minutes: 40 },
        { t: '8.2|Limitations', minutes: 40 },
        { t: '8.3|Drawing Conclusions', minutes: 45 },
      ],
    },
    {
      id: 'rm-u9', code: '9', title: 'Communicating Research', prereqs: ['rm-u8'],
      summary: 'Writing the paper, figures and tables, citations and referencing, and presentations and posters.',
      rationale: 'Research that cannot be understood has not been communicated.',
      objectives: ['Structure a paper with IMRaD and write a clear abstract.', 'Design figures and tables that can be read on their own.', 'Cite and reference correctly in a standard style.', 'Plan a talk and a poster for a given audience and time.'],
      terms: ['IMRaD', 'abstract', 'figure legend', 'citation style', 'plagiarism', 'poster'],
      topics: [
        { t: '9.1|Writing the Paper', minutes: 50 },
        { t: '9.2|Figures and Tables', minutes: 45 },
        { t: '9.3|Citations and Referencing', minutes: 35 },
        { t: '9.4|Presentations and Posters', minutes: 40 },
      ],
    },
    {
      id: 'rm-u10', code: '10', title: 'Research Integrity', prereqs: ['rm-u9'],
      summary: 'Ethics approval and consent, reproducibility, open science, and reflection on the research process.',
      rationale: 'Research is only useful if it can be trusted.',
      objectives: ['Prepare an ethics application and an informed-consent process.', 'Explain the replication crisis and practices that make work reproducible.', 'Use preregistration, open data, open code and open access.', 'Reflect on a project: what worked, what failed and what to change.'],
      terms: ['informed consent', 'ethics committee', 'reproducibility', 'preregistration', 'open access', 'questionable research practices'],
      topics: [
        { t: '10.1|Ethics Approval and Consent', minutes: 45 },
        { t: '10.2|Reproducibility', minutes: 50 },
        { t: '10.3|Open Science', minutes: 45 },
        { t: '10.4|Reflection on the Research Process', minutes: 35 },
      ],
    },
  ],
};
