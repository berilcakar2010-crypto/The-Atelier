import { dept } from '../define';
import type { CatalogCourse } from '../types';

const hist = dept('hum', 'hum-hist');
const phil = dept('hum', 'hum-phil');
const lit = dept('hum', 'hum-lit');
const arts = dept('hum', 'hum-arts');

const PENDING_NOTE = 'Official framework not yet retrieved; no units are imported until the current CED has been checked.';

/** Every period of World History is studied through these lenses (added as subtopics). */
export const HISTORY_LENSES = [
  'Regional context',
  'Political systems',
  'Economic structures',
  'Social organisation',
  'Science and technology',
  'Culture and art',
  'Primary sources',
  'Historical debates',
  'Multiple perspectives',
];

export const HUM_COURSES: CatalogCourse[] = [
  hist('world-history', 'World History', {
    lv: 'IUA',
    subjectId: 'wh',
    priority: true,
    sum:
      'A chronological, interdisciplinary and non-Eurocentric history of humanity in 33 periods. Every period is studied through regional context, political systems, economic structures, social organisation, science and technology, culture and art, primary sources, historical debates and multiple perspectives.',
    topicTemplate: HISTORY_LENSES,
    units: [
      'Deep Past :: Human Evolution and Prehistory; Early Human Migration; Neolithic Transformations; Early Agricultural Societies',
      'First Civilisations :: Mesopotamia; Ancient Egypt; Indus Valley; Early Chinese Civilizations; Ancient Africa',
      'Classical Worlds :: Ancient Greece; Roman Civilization; Ancient Americas; Classical Indian Civilizations; Major Religious and Philosophical Traditions',
      'Medieval Worlds :: Medieval Africa; Medieval Asia; Medieval Europe; Islamic Golden Age; Mongol Empire; Global Trade Networks',
      'Early Modern Transformations :: Renaissance; Scientific Revolution; Early Modern Empires; Colonialism; Enlightenment',
      'Revolutions and Empires :: Industrial Revolution; Modern Political Revolutions; Imperialism',
      'The World Wars :: World War I; World War II',
      'The Contemporary World :: Cold War; Decolonization; Contemporary Global History',
    ],
    rel: 'counterpart:ap-world-history-modern, extends:ancient-civilizations, extends:medieval-early-modern-history, extends:modern-world-history, related:history-of-science, related:history-of-philosophy',
  }),
  hist('ancient-civilizations', 'Ancient Civilizations', { lv: 'IUA', sum: 'The first states and empires of Afro-Eurasia and the Americas in depth.', units: ['Sources and Methods of Ancient History', 'Mesopotamia and the Near East', 'Egypt and Nubia', 'South Asia', 'Early China', 'The Mediterranean World', 'Mesoamerica and the Andes'], rel: 'prerequisite:world-history' }),
  hist('medieval-early-modern-history', 'Medieval & Early Modern History', { lv: 'UA', sum: 'Connected histories from roughly 500 to 1800 across Africa, Asia, Europe and the Americas.', units: ['Late Antiquity', 'Islamic Caliphates', 'Song China and East Asia', 'African Kingdoms', 'Latin Christendom', 'The Mongol Moment', 'Gunpowder Empires', 'The Atlantic World'], rel: 'prerequisite:world-history' }),
  hist('modern-world-history', 'Modern World History', { lv: 'UA', sum: 'From the age of revolutions to globalisation.', units: ['Age of Revolutions', 'Industrialisation', 'Nationalism and Empire', 'World Wars', 'Decolonisation', 'Cold War', 'Globalisation'], rel: 'prerequisite:world-history, counterpart:ap-world-history-modern' }),
  hist('history-of-science', 'History of Science', { lv: 'UA', sum: 'How knowledge of nature was made, from ancient astronomy and medicine to modern laboratory science, across cultures.', units: ['Ancient Science in Many Cultures', 'Science in the Islamic World', 'Chinese and Indian Science', 'The Scientific Revolution', 'Chemistry and Natural History', 'Evolution and the Life Sciences', 'Physics in the Twentieth Century', 'Science, State and Society'], rel: 'related:philosophy-of-science, related:world-history' }),
  hist('ap-world-history-modern', 'AP World History: Modern', { kind: 'ap', lv: 'I', sum: 'World history from c. 1200 CE to the present.', framework: { name: 'AP World History: Modern Course and Exam Description', version: 'to be retrieved', url: 'https://apcentral.collegeboard.org/courses/ap-world-history', note: PENDING_NOTE }, rel: 'counterpart:world-history, counterpart:modern-world-history' }),
  hist('ap-european-history', 'AP European History', { kind: 'ap', lv: 'I', sum: 'European history from c. 1450 to the present.', framework: { name: 'AP European History Course and Exam Description', version: 'to be retrieved', url: 'https://apcentral.collegeboard.org/courses/ap-european-history', note: PENDING_NOTE }, rel: 'related:world-history' }),
  phil('philosophy-survey', 'Philosophy', {
    lv: 'IU',
    subjectId: 'phil',
    src: 'authored',
    sum: 'The philosopher’s toolkit, the history of philosophy and its great branches (already in My Academy).',
    units: ['The Philosopher’s Toolkit', 'Ancient Philosophy', 'Medieval, Islamic and Renaissance Philosophy', 'Early Modern Philosophy', 'Nineteenth- and Twentieth-Century Movements', 'Reality, Knowledge and Mind', 'Value: Ethics, Politics and Aesthetics', 'Logic, Science, Language and World Traditions'],
    rel: 'extends:history-of-philosophy, extends:logic, extends:epistemology, extends:ethics',
  }),
  phil('history-of-philosophy', 'History of Philosophy', {
    lv: 'UA',
    subjectId: 'hp',
    priority: true,
    sum: 'Philosophy as a world conversation: Greek, Indian, Chinese, Islamic, medieval, early modern and contemporary traditions read in their contexts.',
    units: [
      'Ancient Greek Philosophy :: The Presocratics; Socrates and the Sophists; Plato; Aristotle; Hellenistic schools',
      'Indian Philosophy :: Vedas and Upanishads; Buddhist philosophy; Jain philosophy; Nyāya and Vaiśeṣika; Vedānta',
      'Chinese Philosophy :: Confucius and Mencius; Laozi and Zhuangzi; Mohism and Legalism; Neo-Confucianism',
      'Islamic Philosophy :: Al-Kindī and al-Fārābī; Ibn Sīnā (Avicenna); Al-Ghazālī; Ibn Rushd (Averroes); Ibn Khaldūn',
      'Medieval Philosophy :: Augustine; Boethius; Anselm; Aquinas; Ockham and nominalism',
      'Early Modern Philosophy :: Descartes; Spinoza and Leibniz; Locke, Berkeley and Hume; Rationalism versus empiricism',
      'Enlightenment :: Social contract theory; Rousseau; Kant’s critical philosophy; Mary Wollstonecraft',
      'German Idealism :: Fichte and Schelling; Hegel; Schopenhauer; Marx',
      'Existentialism :: Kierkegaard; Nietzsche; Sartre and Beauvoir; Camus',
      'Phenomenology :: Husserl; Heidegger; Merleau-Ponty',
      'Analytic Philosophy :: Frege and Russell; Wittgenstein; Logical positivism; Quine and ordinary-language philosophy',
      'Contemporary Philosophy :: Philosophy of mind and cognitive science; Feminist philosophy; Africana and decolonial philosophy; Applied ethics',
    ],
    rel: 'prerequisite:philosophy-survey, related:world-history, extends:phenomenology, related:history-of-science',
  }),
  phil('logic', 'Logic', { lv: 'IUA', sum: 'Validity, propositional and predicate logic, proofs and the limits of formal systems.', units: ['Arguments and Validity', 'Informal Fallacies', 'Propositional Logic', 'Natural Deduction', 'Predicate Logic', 'Modal Logic', 'Metalogic and Gödel'], rel: 'related:foundations-of-mathematics, related:discrete-mathematics, related:theoretical-computer-science' }),
  phil('epistemology', 'Epistemology', { lv: 'UA', sum: 'Knowledge, justification, scepticism and the sources of belief.', units: ['What Is Knowledge?', 'The Gettier Problem', 'Foundationalism and Coherentism', 'Internalism and Externalism', 'Scepticism', 'Testimony and Social Epistemology', 'Formal Epistemology'], rel: 'prerequisite:philosophy-survey, related:philosophy-of-science' }),
  phil('metaphysics', 'Metaphysics', { lv: 'UA', sum: 'Being, identity, causation, time, possibility and free will.', units: ['Existence and Ontology', 'Universals and Particulars', 'Identity and Persistence', 'Causation', 'Time', 'Modality', 'Free Will'], rel: 'prerequisite:philosophy-survey' }),
  phil('ethics', 'Ethics', { lv: 'IUA', sum: 'Normative theories, metaethics and applied ethics.', units: ['Metaethics', 'Consequentialism', 'Deontology', 'Virtue Ethics', 'Care Ethics and Contractualism', 'Applied Ethics', 'Bioethics'], rel: 'prerequisite:philosophy-survey, extends:ai-ethics, related:political-philosophy' }),
  phil('philosophy-of-mind', 'Philosophy of Mind', { lv: 'UA', sum: 'Mind and body, consciousness, intentionality and artificial minds.', units: ['The Mind–Body Problem', 'Dualism', 'Physicalism and Functionalism', 'Consciousness and Qualia', 'Intentionality', 'Embodied and Extended Mind', 'Can Machines Think?'], rel: 'related:cognitive-neuroscience, related:artificial-intelligence, related:cognitive-psychology', tags: ['consciousness'] }),
  phil('philosophy-of-science', 'Philosophy of Science', { lv: 'UA', sum: 'Explanation, confirmation, theory change, realism and the special sciences.', units: ['Induction and Confirmation', 'Falsification', 'Kuhn and Paradigms', 'Explanation', 'Scientific Realism', 'Probability and Evidence', 'Values in Science'], rel: 'related:history-of-science, related:statistical-research-methods, related:research-methodology', tags: ['entropy'] }),
  phil('aesthetics', 'Aesthetics', { lv: 'UA', sum: 'Beauty, art, taste and aesthetic experience.', units: ['What Is Art?', 'Beauty and Taste', 'Representation and Expression', 'Aesthetic Experience', 'Art and Morality', 'Aesthetics of Nature'], rel: 'related:art-history, related:music-theory, extends:art-theory' }),
  phil('hermeneutics', 'Hermeneutics', { kind: 'pathway', lv: 'GR', sum: 'The theory of interpretation from Schleiermacher to Gadamer and Ricoeur.', units: ['Origins of Hermeneutics', 'Dilthey and the Human Sciences', 'Gadamer', 'Ricoeur', 'Hermeneutics and Science'], rel: 'prerequisite:history-of-philosophy, related:literary-theory' }),
  phil('phenomenology', 'Phenomenology', { kind: 'pathway', lv: 'GR', sum: 'The study of experience from the first-person perspective.', units: ['Husserl’s Method', 'Heidegger’s Being and Time', 'Merleau-Ponty and Embodiment', 'Phenomenology and Cognitive Science'], rel: 'prerequisite:history-of-philosophy, related:philosophy-of-mind' }),
  phil('political-philosophy', 'Political Philosophy', { kind: 'pathway', lv: 'AG', sum: 'Justice, legitimacy, liberty, equality and democracy.', units: ['Legitimacy and Authority', 'Social Contract', 'Justice: Rawls and Nozick', 'Liberty', 'Equality', 'Democracy', 'Global Justice'], rel: 'prerequisite:ethics, related:political-science' }),
  phil('philosophy-of-mathematics', 'Philosophy of Mathematics', { kind: 'pathway', lv: 'AG', sum: 'What mathematical objects are and how we know mathematical truths.', units: ['Platonism', 'Logicism', 'Formalism', 'Intuitionism', 'Structuralism', 'Gödel and Its Implications'], rel: 'prerequisite:logic, related:foundations-of-mathematics' }),
  phil('philosophy-of-biology', 'Philosophy of Biology', { kind: 'pathway', lv: 'AG', sum: 'Function, fitness, species, levels of selection and reduction in biology.', units: ['Fitness and Natural Selection', 'Units and Levels of Selection', 'Species', 'Function and Teleology', 'Genes and Reduction', 'Evolution and Ethics'], rel: 'related:evolutionary-biology, related:philosophy-of-science' }),
  phil('ai-ethics', 'Artificial Intelligence Ethics', { lv: 'AG', sum: 'Fairness, accountability, transparency, autonomy and the moral status of AI.', units: ['Ethical Frameworks for AI', 'Fairness and Bias', 'Transparency and Explainability', 'Privacy and Surveillance', 'Autonomy and Responsibility', 'AI and Society'], rel: 'prerequisite:ethics, related:artificial-intelligence, related:machine-learning' }),
  lit('literature', 'Literature', { lv: 'IUA', sum: 'Reading world literature closely: poetry, drama, narrative and their contexts.', units: ['Close Reading', 'Poetry and Poetics', 'Drama', 'The Novel', 'Short Fiction', 'World Literature in Translation', 'Literature and History'], rel: 'extends:literary-theory, counterpart:ap-english-literature' }),
  lit('literary-theory', 'Literary Theory', { lv: 'AG', sum: 'How we read: formalism, structuralism, psychoanalysis, Marxism, feminism, postcolonialism and beyond.', units: ['Formalism and New Criticism', 'Structuralism', 'Post-Structuralism', 'Psychoanalytic Criticism', 'Marxist Criticism', 'Feminist and Gender Theory', 'Postcolonial Theory', 'Ecocriticism'], rel: 'prerequisite:literature, related:hermeneutics' }),
  lit('mythology-religion', 'Mythology & Comparative Religion', { lv: 'IU', sum: 'Myths and religious traditions compared across cultures.', units: ['Theories of Myth', 'Creation Myths', 'Hero Narratives', 'Abrahamic Traditions', 'South Asian Traditions', 'East Asian Traditions', 'Indigenous and African Traditions', 'Religion and Modernity'], rel: 'related:world-history, related:anthropology' }),
  lit('comparative-literature', 'Comparative Literature', { kind: 'pathway', lv: 'GR', sum: 'Literature across languages and cultures; translation and world literature.', units: ['What Is World Literature?', 'Translation Studies', 'Genres Across Cultures', 'Influence and Reception'], rel: 'prerequisite:literary-theory' }),
  lit('ap-english-literature', 'AP English Literature and Composition', { kind: 'ap', lv: 'I', sum: 'Close reading and analytical writing about fiction, poetry and drama.', framework: { name: 'AP English Literature and Composition Course and Exam Description', version: 'to be retrieved', url: 'https://apcentral.collegeboard.org/courses/ap-english-literature-and-composition', note: PENDING_NOTE }, rel: 'counterpart:literature' }),
  arts('art-history', 'Art History', {
    lv: 'IUA',
    sum: 'Art from antiquity to the present, read in its historical, material and cultural contexts.',
    units: ['Ancient Art', 'Classical Art', 'Medieval Art', 'Renaissance', 'Baroque', 'Neoclassicism', 'Romanticism', 'Realism', 'Impressionism', 'Modernism', 'Contemporary Art'],
    rel: 'counterpart:ap-art-history, related:aesthetics, related:world-history',
  }),
  arts('visual-arts', 'Visual Arts', { lv: 'FIU', sum: 'Studio practice and visual thinking.', units: ['Drawing', 'Perspective', 'Composition', 'Colour Theory', 'Visual Storytelling', 'Illustration', 'Art Criticism'], rel: 'related:art-history, related:design-engineering' }),
  arts('music-theory', 'Music Theory', { lv: 'IUA', sum: 'How music works: rhythm, harmony, counterpoint, form and historical analysis.', units: ['Rhythm and Metre', 'Scales, Keys and Intervals', 'Harmony', 'Counterpoint', 'Form', 'Historical Music Analysis'], rel: 'counterpart:ap-music-theory, related:aesthetics' }),
  arts('architecture', 'Architecture', { lv: 'IUA', sum: 'History, theory and design of buildings and cities.', units: ['Elements of Architecture', 'Ancient and Classical Architecture', 'Medieval and Islamic Architecture', 'Renaissance to Baroque', 'Modern Architecture', 'Urbanism', 'Sustainable Design'], rel: 'related:art-history, related:civil-engineering' }),
  arts('art-theory', 'Art Theory', { kind: 'pathway', lv: 'AG', sum: 'Theories of image, representation, the avant-garde and contemporary art.', units: ['Mimesis and Representation', 'Formalism', 'The Avant-Garde', 'Art and Politics', 'Contemporary Theory'], rel: 'prerequisite:art-history, prerequisite:aesthetics' }),
  arts('ap-art-history', 'AP Art History', { kind: 'ap', lv: 'I', sum: 'Global art from prehistory to the present.', framework: { name: 'AP Art History Course and Exam Description', version: 'to be retrieved', url: 'https://apcentral.collegeboard.org/courses/ap-art-history', note: PENDING_NOTE }, rel: 'counterpart:art-history' }),
  arts('ap-music-theory', 'AP Music Theory', { kind: 'ap', lv: 'I', sum: 'Musical fundamentals, aural skills, part writing and analysis.', framework: { name: 'AP Music Theory Course and Exam Description', version: 'to be retrieved', url: 'https://apcentral.collegeboard.org/courses/ap-music-theory', note: PENDING_NOTE }, rel: 'counterpart:music-theory' }),
];
