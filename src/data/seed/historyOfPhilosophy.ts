import type { CourseSpec } from '../build';

/**
 * History of Philosophy: philosophy as a world conversation, in twelve
 * traditions and 51 topics, brought to the full standard (lesson, guided
 * steps, six questions and a lab game per topic).
 *
 * Every topic is read in the same way: context, the central question, key
 * ideas, an argument reconstructed step by step, primary texts, objections
 * and debates, and connections across traditions. Section-level sources are
 * Stanford Encyclopedia of Philosophy entries (cited by title; no text is
 * copied); dates are checked by docs/verification/history_of_philosophy_check.py.
 * Wording is original. Verification: docs/verification/history-of-philosophy.md.
 */
const T = (code: string, title: string, minutes = 50) => ({ t: `${code}|${title}`, minutes });

export const historyOfPhilosophy: CourseSpec = {
  subject: {
    id: 'hp',
    name: 'History of Philosophy',
    shortName: 'History of Philosophy',
    description: 'Philosophy as a world conversation: Greek, Indian, Chinese, Islamic, medieval, early modern and contemporary traditions read in their contexts.',
    level: 'University (upper division)',
    category: 'Humanities',
    objectives: [
      'Place the major philosophers and schools of several traditions in time and context.',
      'Reconstruct a philosophical argument as numbered premises and a conclusion, and test its validity.',
      'Explain the central concepts of each tradition in its own terms before comparing it with others.',
      'Read a primary text closely, and say what question it answers and what it assumes.',
      'Weigh objections and replies, and explain why disagreements persist.',
      'Trace influences and parallels across traditions without forcing one tradition into another’s categories.',
    ],
    scope: 'Twelve units and 51 topics: Greek, Indian, Chinese, Islamic and medieval philosophy; early modern philosophy and the Enlightenment; German idealism, existentialism and phenomenology; analytic philosophy; contemporary philosophy of mind, feminist, Africana and decolonial philosophy, and applied ethics.',
    priorKnowledge: 'An introduction to philosophy helps. Some topics use simple logic (truth tables) and arithmetic with probabilities.',
    targetProficiency: 'Ready for specialised courses on any tradition or period, and for reading primary texts with confidence.',
    weeklyHours: 4,
    emblem: 'owl',
    provenance: 'scope-reference',
    catalog: { facultyId: 'hum', departmentId: 'hum-phil', courseId: 'history-of-philosophy', levels: ['undergraduate', 'advanced-undergraduate'] },
    references: [
      { id: 'hp-ref-sep', title: 'Stanford Encyclopedia of Philosophy', author: 'E. N. Zalta and U. Nodelman (eds.)', url: 'https://plato.stanford.edu/', note: 'Cited by entry title; no text is copied.' },
    ],
  },
  courseId: 'hp-c',
  courseTitle: 'History of Philosophy',
  courseSummary: 'Fifty-one topics across twelve traditions, each with an argument reconstructed step by step.',
  units: [
    {
      id: 'hp-u1', code: '1', title: 'Ancient Greek Philosophy',
      summary: 'Philosophy begins in Greek cities as argument about nature, knowledge, the good life and the city.',
      rationale: 'Greek philosophy set many of the questions and methods that later traditions inherited, translated and argued with.',
      objectives: ['Explain how the Presocratics replaced myth with argument about nature.', 'Reconstruct Socratic, Platonic and Aristotelian arguments.', 'Compare the Hellenistic schools as ways of life.'],
      terms: ['arche', 'elenchus', 'Forms', 'syllogism', 'eudaimonia', 'ataraxia'],
      topics: [T('1.1', 'The Presocratics'), T('1.2', 'Socrates and the Sophists'), T('1.3', 'Plato'), T('1.4', 'Aristotle'), T('1.5', 'Hellenistic schools')],
    },
    {
      id: 'hp-u2', code: '2', title: 'Indian Philosophy', prereqs: ['hp-u1'],
      summary: 'Indian traditions debate self, liberation, knowledge and logic.',
      rationale: 'Indian philosophy developed sophisticated theories of knowledge, logic and the self in debate between schools.',
      objectives: ['Explain the Upanishadic idea of ātman and brahman.', 'Compare Buddhist, Jain and Brahmanical views of the self.', 'Reconstruct a Nyāya inference and its parts.'],
      terms: ['ātman', 'brahman', 'anātman', 'anekāntavāda', 'pramāṇa', 'mokṣa'],
      topics: [T('2.1', 'Vedas and Upanishads'), T('2.2', 'Buddhist philosophy'), T('2.3', 'Jain philosophy'), T('2.4', 'Nyāya and Vaiśeṣika'), T('2.5', 'Vedānta')],
    },
    {
      id: 'hp-u3', code: '3', title: 'Chinese Philosophy', prereqs: ['hp-u2'],
      summary: 'Chinese traditions ask how to live well and govern well.',
      rationale: 'Chinese philosophy centres on ethics, cultivation and government, in a long conversation between rival schools.',
      objectives: ['Explain Confucian virtue and ritual and Mencius on human nature.', 'Contrast Daoist spontaneity with Mohist and Legalist rules.', 'Explain Neo-Confucian principle and the unity of knowing and acting.'],
      terms: ['ren', 'li (ritual)', 'dao', 'wu wei', 'jian ai', 'li (principle)'],
      topics: [T('3.1', 'Confucius and Mencius'), T('3.2', 'Laozi and Zhuangzi'), T('3.3', 'Mohism and Legalism'), T('3.4', 'Neo-Confucianism')],
    },
    {
      id: 'hp-u4', code: '4', title: 'Islamic Philosophy', prereqs: ['hp-u3'],
      summary: 'Philosophers writing in Arabic join Greek philosophy to new questions of God, mind and society.',
      rationale: 'Falsafa preserved, transformed and extended Greek philosophy and shaped both Islamic and Latin thought.',
      objectives: ['Explain how al-Kindī and al-Fārābī adapted Greek philosophy.', 'Reconstruct Ibn Sīnā’s floating man and his proof of the Necessary Existent.', 'Weigh al-Ghazālī’s critique and Ibn Rushd’s reply, and Ibn Khaldūn’s science of society.'],
      terms: ['falsafa', 'kalām', 'Necessary Existent', 'occasionalism', 'double truth', 'asabiyya'],
      topics: [T('4.1', 'Al-Kindī and al-Fārābī'), T('4.2', 'Ibn Sīnā (Avicenna)'), T('4.3', 'Al-Ghazālī'), T('4.4', 'Ibn Rushd (Averroes)'), T('4.5', 'Ibn Khaldūn')],
    },
    {
      id: 'hp-u5', code: '5', title: 'Medieval Philosophy', prereqs: ['hp-u4'],
      summary: 'Christian philosophers combine faith and reason from late antiquity to the fourteenth century.',
      rationale: 'Medieval philosophy built careful arguments about God, freedom, language and universals.',
      objectives: ['Explain Augustine on time and evil.', 'Reconstruct Anselm’s and Aquinas’s arguments for God.', 'Explain the problem of universals and Ockham’s nominalism.'],
      terms: ['providence', 'ontological argument', 'Five Ways', 'universals', 'nominalism', 'Ockham’s razor'],
      topics: [T('5.1', 'Augustine'), T('5.2', 'Boethius'), T('5.3', 'Anselm'), T('5.4', 'Aquinas'), T('5.5', 'Ockham and nominalism')],
    },
    {
      id: 'hp-u6', code: '6', title: 'Early Modern Philosophy', prereqs: ['hp-u5'],
      summary: 'From Descartes to Hume philosophers rebuild knowledge after the Scientific Revolution.',
      rationale: 'Early modern philosophy set the problems of mind, matter and knowledge that still structure the subject.',
      objectives: ['Reconstruct the cogito and Cartesian dualism.', 'Compare Spinoza’s and Leibniz’s systems.', 'Explain the empiricists’ theories of ideas and Hume’s problem of induction.'],
      terms: ['cogito', 'dualism', 'monism', 'monad', 'tabula rasa', 'problem of induction'],
      topics: [T('6.1', 'Descartes'), T('6.2', 'Spinoza and Leibniz'), T('6.3', 'Locke, Berkeley and Hume'), T('6.4', 'Rationalism versus empiricism')],
    },
    {
      id: 'hp-u7', code: '7', title: 'Enlightenment', prereqs: ['hp-u6'],
      summary: 'Political philosophy and critique in the eighteenth century.',
      rationale: 'The Enlightenment asked what makes government legitimate and what reason itself can know.',
      objectives: ['Compare Hobbes’s, Locke’s and Rousseau’s social contracts.', 'Explain Kant’s critical turn and categorical imperative.', 'Explain Wollstonecraft’s argument for women’s education and rights.'],
      terms: ['state of nature', 'general will', 'synthetic a priori', 'categorical imperative', 'autonomy', 'rights of woman'],
      topics: [T('7.1', 'Social contract theory'), T('7.2', 'Rousseau'), T('7.3', 'Kant’s critical philosophy'), T('7.4', 'Mary Wollstonecraft')],
    },
    {
      id: 'hp-u8', code: '8', title: 'German Idealism', prereqs: ['hp-u7'],
      summary: 'After Kant, philosophers build systems of mind, history and will.',
      rationale: 'German idealism and its critics shaped later continental philosophy, social theory and politics.',
      objectives: ['Explain Fichte’s and Schelling’s responses to Kant.', 'Explain Hegel’s dialectic and philosophy of history.', 'Compare Schopenhauer’s pessimism and Marx’s materialism.'],
      terms: ['idealism', 'dialectic', 'Geist', 'will', 'historical materialism', 'alienation'],
      topics: [T('8.1', 'Fichte and Schelling'), T('8.2', 'Hegel'), T('8.3', 'Schopenhauer'), T('8.4', 'Marx')],
    },
    {
      id: 'hp-u9', code: '9', title: 'Existentialism', prereqs: ['hp-u8'],
      summary: 'Philosophers of existence ask how an individual should live without given answers.',
      rationale: 'Existentialism made freedom, choice, anxiety and meaning central philosophical topics.',
      objectives: ['Explain Kierkegaard’s stages and leap of faith.', 'Explain Nietzsche’s genealogy and revaluation of values.', 'Compare Sartre, Beauvoir and Camus on freedom and the absurd.'],
      terms: ['anxiety', 'leap of faith', 'will to power', 'bad faith', 'the Other', 'the absurd'],
      topics: [T('9.1', 'Kierkegaard'), T('9.2', 'Nietzsche'), T('9.3', 'Sartre and Beauvoir'), T('9.4', 'Camus')],
    },
    {
      id: 'hp-u10', code: '10', title: 'Phenomenology', prereqs: ['hp-u9'],
      summary: 'Phenomenology describes experience as it is lived.',
      rationale: 'Phenomenology offered a method for studying consciousness, being and the body that influenced many fields.',
      objectives: ['Explain Husserl’s epoché and intentionality.', 'Explain Heidegger’s being-in-the-world.', 'Explain Merleau-Ponty on the lived body.'],
      terms: ['intentionality', 'epoché', 'Dasein', 'being-in-the-world', 'lived body', 'lifeworld'],
      topics: [T('10.1', 'Husserl'), T('10.2', 'Heidegger'), T('10.3', 'Merleau-Ponty')],
    },
    {
      id: 'hp-u11', code: '11', title: 'Analytic Philosophy', prereqs: ['hp-u10'],
      summary: 'Analytic philosophy turns to logic and language.',
      rationale: 'Analytic philosophy reshaped logic, philosophy of language and the philosophy of science.',
      objectives: ['Explain Frege’s sense and reference and Russell’s paradox.', 'Explain the Tractatus picture theory and later language games.', 'Assess verificationism and Quine’s critique of the analytic–synthetic distinction.'],
      terms: ['sense and reference', 'Russell’s paradox', 'truth function', 'verification principle', 'analytic–synthetic', 'speech act'],
      topics: [T('11.1', 'Frege and Russell'), T('11.2', 'Wittgenstein'), T('11.3', 'Logical positivism'), T('11.4', 'Quine and ordinary-language philosophy')],
    },
    {
      id: 'hp-u12', code: '12', title: 'Contemporary Philosophy', prereqs: ['hp-u11'],
      summary: 'Philosophy today: mind, gender, race, decolonisation and practical ethics.',
      rationale: 'Contemporary philosophy widens who counts as a philosopher and applies philosophy to pressing questions.',
      objectives: ['Explain the mind–body problem in light of cognitive science.', 'Explain central arguments of feminist, Africana and decolonial philosophy.', 'Apply ethical theories to real cases.'],
      terms: ['functionalism', 'hard problem', 'gender', 'double consciousness', 'decoloniality', 'trolley problem'],
      topics: [T('12.1', 'Philosophy of mind and cognitive science'), T('12.2', 'Feminist philosophy'), T('12.3', 'Africana and decolonial philosophy'), T('12.4', 'Applied ethics')],
    },
  ],
};
