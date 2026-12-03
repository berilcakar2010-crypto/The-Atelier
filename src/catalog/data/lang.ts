import { dept } from '../define';
import type { CatalogCourse } from '../types';

const lang = dept('lang', 'lang-acad');
const res = dept('lang', 'lang-res');

const PENDING_NOTE = 'Official framework not yet retrieved; no units are imported until the current CED has been checked.';

/**
 * Every language level is studied through the same components, so each level
 * unit lists them as topics with the level’s own grammar and vocabulary focus.
 */
function levelUnit(level: string, grammar: string, vocab: string, academic = false): string {
  const topics = [
    `${level} Phonetics and pronunciation`,
    `${level} Grammar: ${grammar}`,
    `${level} Vocabulary: ${vocab}`,
    `${level} Reading`,
    `${level} Listening`,
    `${level} Writing`,
    `${level} Speaking`,
    `${level} Translation`,
    ...(academic ? [`${level} Academic language`] : []),
    `${level} Cultural and literary context`,
  ];
  return `${level} :: ${topics.join('; ')}`;
}

export const LANG_COURSES: CatalogCourse[] = [
  lang('english', 'English', {
    lv: 'FIUAG',
    sum: 'English from A1 to C2 (CEFR), then academic English, scientific writing, literature and advanced reading and communication.',
    units: [
      levelUnit('A1', 'to be, present simple, articles, plurals', 'everyday objects, family, numbers, time'),
      levelUnit('A2', 'past simple, comparatives, going to, modal can', 'routines, travel, shopping, health'),
      levelUnit('B1', 'present perfect, conditionals 1–2, passive basics', 'work, education, media, opinions', true),
      levelUnit('B2', 'narrative tenses, conditionals 3 and mixed, reported speech', 'abstract topics, argument, collocations', true),
      levelUnit('C1', 'inversion, cleft sentences, nominalisation', 'idiom, register, academic word list', true),
      levelUnit('C2', 'fine stylistic control, hedging, ellipsis', 'nuance, connotation, specialised vocabulary', true),
      'Academic English :: Academic reading strategies; Note-making and summarising; Paraphrase and citation; Academic argument; Seminar discussion',
      'Scientific Writing :: Structure of a research article; Writing methods and results; Figures and captions; Abstracts; Clarity and concision; Peer review',
      'Literature in English :: Poetry; Drama; The novel; Close reading in English',
      'Advanced Reading and Communication :: Reading complex texts; Critical reading; Presentations; Debate and persuasion',
    ],
    rel: 'counterpart:ap-english-language, related:scientific-writing, related:literature',
  }),
  lang('german', 'German', {
    lv: 'FIUA',
    sum: 'German from A1 to C1 (CEFR) with grammar, vocabulary, the four skills, translation and academic German.',
    units: [
      levelUnit('A1', 'present tense, gender and articles, nominative and accusative, word order (V2)', 'greetings, family, food, daily life'),
      levelUnit('A2', 'dative, Perfekt, modal verbs, separable verbs', 'home, work, travel, health'),
      levelUnit('B1', 'Präteritum, subordinate clauses, relative clauses, genitive', 'society, media, education, environment', true),
      levelUnit('B2', 'passive voice, Konjunktiv II, adjective declension in depth', 'politics, science, culture, argument', true),
      levelUnit('C1', 'Konjunktiv I, nominal style, complex sentence structure', 'academic and professional register', true),
      'Academic German :: Reading academic texts; Nominal style (Nominalstil); Writing a Hausarbeit; Presenting in a seminar; Scientific vocabulary',
    ],
    rel: 'counterpart:ap-german-language',
  }),
  lang('japanese', 'Japanese', {
    lv: 'FIUA',
    sum: 'Japanese from the kana to JLPT N1: kanji, grammar, vocabulary, the four skills, translation, academic language and culture.',
    units: [
      'Hiragana :: Vowels and the gojūon chart; Dakuten and handakuten; Contracted sounds (yōon); Long vowels and small tsu; Reading practice',
      'Katakana :: Basic katakana; Loanwords and extended katakana; Reading practice',
      levelUnit('JLPT N5', 'です/ます forms, particles は が を に で, adjectives, te-form', 'about 800 words and 100 kanji'),
      levelUnit('JLPT N4', 'plain form, potential, volitional, giving and receiving', 'about 1,500 words and 300 kanji'),
      levelUnit('JLPT N3', 'passive, causative, conditionals (ば たら なら と)', 'about 3,700 words and 650 kanji', true),
      levelUnit('JLPT N2', 'formal written grammar, keigo', 'about 6,000 words and 1,000 kanji', true),
      levelUnit('JLPT N1', 'literary and advanced grammar', 'about 10,000 words and 2,000 kanji', true),
    ],
    rel: 'counterpart:ap-japanese-language',
  }),
  lang('french', 'French', {
    lv: 'FIU',
    sum: 'French from A1 to B2 (CEFR); expandable to C1–C2.',
    units: [
      levelUnit('A1', 'être and avoir, present tense, articles and gender, negation', 'everyday life, family, food'),
      levelUnit('A2', 'passé composé, imparfait, pronouns', 'travel, work, health'),
      levelUnit('B1', 'future and conditional, subjunctive basics, relative pronouns', 'society, media, opinions', true),
      levelUnit('B2', 'subjunctive in depth, passive, reported speech', 'argument, culture, science', true),
    ],
  }),
  lang('spanish', 'Spanish', {
    lv: 'FIU',
    sum: 'Spanish from A1 to B2 (CEFR); expandable to C1–C2.',
    units: [
      levelUnit('A1', 'ser and estar, present tense, gender and number', 'everyday life, family, food'),
      levelUnit('A2', 'pretérito indefinido and imperfecto, object pronouns', 'travel, work, health'),
      levelUnit('B1', 'future and conditional, present subjunctive', 'society, media, opinions', true),
      levelUnit('B2', 'imperfect subjunctive, conditional sentences, passive', 'argument, culture, science', true),
    ],
  }),
  lang('latin', 'Latin', {
    lv: 'IUA',
    sum: 'Classical Latin from pronunciation and the declensions to reading Caesar, Cicero and Virgil.',
    units: [
      'Foundations :: Alphabet and classical pronunciation; Cases and the first declension; Present system of verbs',
      'Nouns and Adjectives :: Second to fifth declensions; Adjectives and agreement; Pronouns',
      'Verbs :: Perfect system; Passive voice; Deponent verbs; Subjunctive mood',
      'Syntax :: Ablative absolute; Indirect statement; Purpose and result clauses; Conditional sentences',
      'Reading Latin Authors :: Caesar; Cicero; Virgil; Ovid; Scientific and medieval Latin',
      'Translation and Context :: Translation method; Roman culture and history; Latin in science and law',
    ],
    rel: 'related:ancient-civilizations',
  }),
  lang('ap-english-language', 'AP English Language and Composition', { kind: 'ap', lv: 'I', sum: 'Rhetorical analysis, argument and synthesis writing.', framework: { name: 'AP English Language and Composition Course and Exam Description', version: 'to be retrieved', url: 'https://apcentral.collegeboard.org/courses/ap-english-language-and-composition', note: PENDING_NOTE }, rel: 'counterpart:english' }),
  lang('ap-german-language', 'AP German Language and Culture', { kind: 'ap', lv: 'I', sum: 'Communication in German across interpretive, interpersonal and presentational modes.', framework: { name: 'AP German Language and Culture Course and Exam Description', version: 'to be retrieved', url: 'https://apcentral.collegeboard.org/courses/ap-german-language-and-culture', note: PENDING_NOTE }, rel: 'counterpart:german' }),
  lang('ap-japanese-language', 'AP Japanese Language and Culture', { kind: 'ap', lv: 'I', sum: 'Communication in Japanese across interpretive, interpersonal and presentational modes.', framework: { name: 'AP Japanese Language and Culture Course and Exam Description', version: 'to be retrieved', url: 'https://apcentral.collegeboard.org/courses/ap-japanese-language-and-culture', note: PENDING_NOTE }, rel: 'counterpart:japanese' }),
  res('research-methodology', 'Research Methodology', {
    lv: 'UAGR',
    subjectId: 'rm',
    priority: true,
    sum: 'The whole research workflow, from a question worth asking to a finished paper and presentation.',
    units: [
      'What Research Is :: Kinds of research; The research cycle; Paradigms and evidence',
      'Research Questions :: From topic to question; Making questions answerable; Investigative questions in statistics',
      'Literature Review :: Searching databases; Reading papers efficiently; Synthesising literature; Source management',
      'Hypotheses and Theory :: Hypotheses and predictions; Variables and operationalisation; Models and theory',
      'Methodology and Design :: Experimental designs; Observational and qualitative designs; Sampling and power; Validity and reliability',
      'Data Collection :: Measurement and instruments; Protocols and lab notebooks; Data management plans',
      'Data Analysis :: Choosing an analysis; Statistical inference in research; Qualitative analysis; Visualising results',
      'Interpretation :: Results versus discussion; Limitations; Drawing conclusions',
      'Communicating Research :: Writing the paper; Figures and tables; Citations and referencing; Presentations and posters',
      'Research Integrity :: Ethics approval and consent; Reproducibility; Open science; Reflection on the research process',
    ],
    rel: 'related:statistical-research-methods, related:scientific-writing, related:experimental-design, related:philosophy-of-science, counterpart:ap-research',
  }),
  res('scientific-literature-review', 'Scientific Literature Review', { lv: 'UAG', sum: 'Systematic and narrative reviews: searching, screening, appraising and synthesising.', units: ['Types of Review', 'Search Strategies', 'Screening and Selection', 'Critical Appraisal', 'Synthesis and Meta-Analysis', 'Writing the Review'], rel: 'prerequisite:research-methodology' }),
  res('experimental-design', 'Experimental Design', { lv: 'UAG', sum: 'Designing experiments that answer questions efficiently and validly.', units: ['Principles: Control, Randomisation, Replication', 'Completely Randomised Designs', 'Blocking', 'Factorial Designs', 'Power and Sample Size', 'Pre-registration'], rel: 'prerequisite:ap-statistics, prerequisite:research-methodology' }),
  res('statistical-research-methods', 'Statistical Research Methods', { lv: 'UAG', sum: 'Statistics as used in real research: models, assumptions, multiple testing and reporting.', units: ['Exploratory Analysis', 'Linear Models', 'Generalised Linear Models', 'Mixed Models', 'Multiple Comparisons', 'Effect Sizes and Reporting', 'Bayesian Alternatives'], rel: 'prerequisite:ap-statistics, related:mathematical-statistics' }),
  res('scientific-writing', 'Scientific Writing', { lv: 'UAG', sum: 'Writing clear scientific papers, abstracts and reviews.', units: ['The IMRaD Structure', 'Writing Clearly', 'Methods and Results', 'Discussion', 'Abstracts and Titles', 'Responding to Reviewers'], rel: 'prerequisite:research-methodology, related:english' }),
  res('scientific-communication', 'Scientific Communication', { lv: 'UA', sum: 'Talks, posters, visualisation and communicating with the public.', units: ['Knowing Your Audience', 'Talks and Slides', 'Posters', 'Data Visualisation', 'Public Communication'], rel: 'prerequisite:scientific-writing' }),
  res('research-ethics', 'Research Ethics', { lv: 'UAG', sum: 'Ethics of research with people, animals and data; integrity and misconduct.', units: ['Foundations of Research Ethics', 'Human Participants and Consent', 'Animal Research', 'Data Ethics and Privacy', 'Research Misconduct', 'Authorship and Credit'], rel: 'prerequisite:research-methodology, related:ethics' }),
  res('reproducible-science', 'Reproducible Science', { lv: 'UAG', sum: 'Open, reproducible and transparent research workflows.', units: ['The Replication Crisis', 'Pre-registration', 'Data and Code Sharing', 'Reproducible Computing', 'Open Access and Open Peer Review'], rel: 'prerequisite:research-methodology, related:scientific-computing' }),
  res('grant-proposal-writing', 'Grant & Proposal Writing', { lv: 'AG', sum: 'Planning and writing research proposals.', units: ['Finding Funding', 'Aims and Significance', 'Approach and Methods', 'Budgets and Timelines', 'Review and Resubmission'], rel: 'prerequisite:scientific-writing' }),
  res('interdisciplinary-research', 'Interdisciplinary Research', { lv: 'AGR', sum: 'Working across disciplines: integrating methods, concepts and teams.', units: ['Why Interdisciplinarity?', 'Translating Between Disciplines', 'Integrating Methods', 'Collaborative Research', 'Case Studies'], rel: 'prerequisite:research-methodology' }),
  res('ap-seminar', 'AP Seminar', { kind: 'ap', lv: 'I', sum: 'Investigating issues from multiple perspectives; team and individual research and presentation.', framework: { name: 'AP Seminar Course and Exam Description', version: 'to be retrieved', url: 'https://apcentral.collegeboard.org/courses/ap-seminar', note: PENDING_NOTE }, rel: 'extends:ap-research' }),
  res('ap-research', 'AP Research', { kind: 'ap', lv: 'IU', sum: 'A year-long independent research project culminating in an academic paper and presentation.', framework: { name: 'AP Research Course and Exam Description', version: 'to be retrieved', url: 'https://apcentral.collegeboard.org/courses/ap-research', note: PENDING_NOTE }, rel: 'prerequisite:ap-seminar, counterpart:research-methodology' }),
];
