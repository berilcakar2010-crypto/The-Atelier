import type { BenchSpec, Round } from '../types';
import { curve, dial, fmt } from './calcKit';
import { match, order, pick, sort } from './helpers';
import { yearDial } from './wh1';

const r = String.raw;

/**
 * Birth and death years used by the History of Philosophy lab games.
 * BCE years are negative. Every value is checked against a source in
 * docs/verification/history_of_philosophy_check.py; null means the year is
 * not used, because it
 * was not found on the pages checked.
 */
export const HP_YEARS: Record<string, [number | null, number | null]> = {
  Thales: [-624, -546], Pythagoras: [-580, -500], Heraclitus: [-535, -475], Parmenides: [-515, -450],
  Protagoras: [-481, -420], Socrates: [-470, -399], Democritus: [-450, -370], Plato: [-427, -347],
  Aristotle: [-384, -322], Pyrrho: [-360, -270], Epicurus: [-341, -270], 'Zeno of Citium': [-333, -264],
  Mahāvīra: [-599, -527], Confucius: [-551, -479], Mozi: [-470, -390], Mencius: [-372, -289], Xunzi: [-310, -237],
  'Han Fei': [null, -233],
  Nāgārjuna: [150, 250], Augustine: [354, 430], Boethius: [480, 524], Śaṅkara: [788, 820],
  'al-Kindī': [805, 873], 'al-Fārābī': [873, 950], 'Ibn Sīnā': [980, 1037], Rāmānuja: [1017, 1137],
  Anselm: [1034, 1109], 'al-Ghazālī': [1058, 1111], 'Ibn Rushd': [1126, 1198], 'Zhu Xi': [1130, 1200],
  Aquinas: [null, 1274], Madhva: [1238, 1317], Ockham: [1288, 1348], 'Ibn Khaldūn': [1332, 1406],
  'Wang Yangming': [1472, 1529],
  Hobbes: [1588, 1679], Descartes: [1596, 1650], Spinoza: [1632, 1677], Locke: [1632, 1704], Leibniz: [1646, 1716],
  Berkeley: [1685, 1753], Hume: [1711, 1776], Rousseau: [1712, 1778], Kant: [1724, 1804], Wollstonecraft: [1759, 1797],
  Fichte: [1762, 1814], Hegel: [1770, 1831], Schelling: [1775, 1854], Schopenhauer: [1788, 1860], Kierkegaard: [1813, 1855],
  Marx: [1818, 1883], Nietzsche: [1844, 1900], Frege: [1848, 1925], Husserl: [1859, 1938], Russell: [1872, 1970],
  Heidegger: [1889, 1976], Wittgenstein: [1889, 1951], Carnap: [1891, 1970], Ryle: [1900, 1976], Sartre: [1905, 1980],
  Beauvoir: [1908, 1986], 'Merleau-Ponty': [1908, 1961], Quine: [1908, 2000], Ayer: [1910, 1989], Austin: [1911, 1960],
  Camus: [1913, 1960], Fanon: [1925, 1961],
};

/** Every chronology round, for the checker: [bench id, names in the answer order]. */
export const HP_ORDER_LOG: [string, string[]][] = [];
/** Every year dial, for the checker. */
export const HP_YEAR_DIALS: { bench: string; name: string; which: 'born' | 'died'; target: number; range: [number, number]; start: number; tol: number }[] = [];

/** An order round of people by birth year, earliest first. Throws if the list is out of order. */
export function chron(bench: string, prompt: string, names: string[], why: string): Round {
  for (let i = 0; i < names.length; i++) {
    const y = HP_YEARS[names[i]]?.[0];
    if (y === null || y === undefined) throw new Error(`${bench}: no birth year for ${names[i]}`);
    if (i > 0 && !((HP_YEARS[names[i - 1]][0] as number) < y)) throw new Error(`${bench}: ${names[i - 1]} is not born before ${names[i]}`);
  }
  HP_ORDER_LOG.push([bench, names]);
  return order(prompt, names, why);
}

/** A dial that sets the year a philosopher was born or died. */
export function lifeDial(bench: string, name: string, which: 'born' | 'died', why: string, tol = 3): Round {
  const y = HP_YEARS[name][which === 'born' ? 0 : 1];
  if (y === null) throw new Error(`${bench}: no ${which} year for ${name}`);
  const target = Math.abs(y);
  const era = y < 0 ? 'BCE' : 'CE';
  const range: [number, number] = [Math.max(1, target - 60), target + 60];
  const start = target + 40;
  HP_YEAR_DIALS.push({ bench, name, which, target, range, start, tol });
  return yearDial({
    prompt: `Set the year ${name} ${which === 'born' ? 'was born' : 'died'} (${era}).`,
    target, range, start, tol, era,
    reveal: `${name} ${which === 'born' ? 'was born' : 'died'} in ${target} ${era} (traditional or approximate dating).`,
    why,
  });
}

const plot = (x: [number, number], y: [number, number], xLabel: string, yLabel: string, f: (v: number) => number, guides: number[]) => ({
  x, y, xLabel, yLabel, series: () => [curve(f, x[0], x[1])], dots: (v: number): [number, number][] => [[v, f(v)]], guides,
});

/** Number of non-empty combinations of n basic predications. */
export const nonEmpty = (n: number) => 2 ** n - 1;
/** Percentage share of one plot among n. */
export const oneOf = (n: number) => 100 / n;
/** Angle between n equally spaced spokes. */
export const spokeAngle = (n: number) => 360 / n;
/** Chance of staying on top of Fortune’s wheel for n turns at 1/2 each. */
export const fortune = (n: number) => 0.5 ** n;
/** Distance from (1, 2) to (4, y). */
export const dist = (y: number) => Math.hypot(3, y - 2);
/** Laplace’s rule of succession after n successes in n trials. */
export const succession = (n: number) => (n + 1) / (n + 2);
/** Posterior P(H | E) with P(E | H) = 0.9 and P(E | not H) = 0.3. */
export const posterior = (p: number) => (0.9 * p) / (0.9 * p + 0.3 * (1 - p));

/** History of Philosophy benches, units 1–6. */
export const HP_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1: Ancient Greek Philosophy ---------------- */
  {
    id: 'hp-u1-1-1',
    title: 'The First Philosophers',
    intro: 'Put the Presocratics in order and match each to the principle they proposed.',
    rounds: [
      chron('hp-u1-1-1', 'Order these thinkers by birth, earliest first.', ['Thales', 'Pythagoras', 'Heraclitus', 'Parmenides'], 'Greek philosophy began in Ionia in the sixth century BCE and moved west to southern Italy.'),
      match('Match each thinker to their central idea.', [
        ['Thales', 'Everything comes from water'],
        ['Heraclitus', 'Everything flows; the logos orders change'],
        ['Parmenides', 'What is, is one and unchanging'],
        ['Pythagoras', 'Number underlies harmony and order'],
        ['Democritus', 'Atoms and the void'],
      ], 'Each Presocratic offered a single principle (arche) to explain the many things we see.'),
      lifeDial('hp-u1-1-1', 'Thales', 'born', 'Thales of Miletus is traditionally the first Greek philosopher; his dates are approximate.'),
    ],
  },
  {
    id: 'hp-u1-1-2',
    title: 'Questioning in the Agora',
    intro: 'Tell Socrates from the Sophists and place them in time.',
    rounds: [
      chron('hp-u1-1-2', 'Order by birth, earliest first.', ['Protagoras', 'Socrates', 'Plato'], 'Protagoras was a generation older than Socrates, who taught Plato.'),
      sort('Who would say this: Socrates or a Sophist?', ['Socrates', 'Sophist'], [
        ['The unexamined life is not worth living', 0],
        ['I know that I do not know', 0],
        ['Man is the measure of all things', 1],
        ['I can teach you to win any argument, for a fee', 1],
        ['No one does wrong willingly', 0],
        ['Justice is a convention that differs between cities', 1],
      ], 'Socrates sought definitions through questioning; Sophists taught persuasion and often held that values are conventional.'),
      lifeDial('hp-u1-1-2', 'Socrates', 'died', 'Socrates was tried and executed in Athens; Plato’s Apology and Phaedo describe the trial and death.'),
    ],
  },
  {
    id: 'hp-u1-1-3',
    title: 'The Academy',
    intro: 'Match Plato’s images to the ideas they express.',
    rounds: [
      chron('hp-u1-1-3', 'Order by birth, earliest first.', ['Socrates', 'Plato', 'Aristotle'], 'Teacher, student and student’s student: the core of classical Athenian philosophy.'),
      match('Match each image to Plato’s idea.', [
        ['The cave', 'Education turns the soul from shadows to the Forms'],
        ['The divided line', 'Grades of knowledge and of reality'],
        ['The charioteer', 'Reason guiding spirit and appetite'],
        ['Philosopher-kings', 'Those who know the Good should rule'],
      ], 'Plato often teaches through images and myths that carry arguments.'),
      lifeDial('hp-u1-1-3', 'Plato', 'born', 'Plato founded the Academy in Athens, which lasted for centuries.'),
    ],
  },
  {
    id: 'hp-u1-1-4',
    title: 'The Lyceum',
    intro: 'Test syllogisms and place Aristotle in time.',
    rounds: [
      sort('Is each syllogism valid or invalid?', ['Valid', 'Invalid'], [
        ['All M are P; all S are M; so all S are P', 0],
        ['No M are P; all S are M; so no S are P', 0],
        ['All P are M; all S are M; so all S are P', 1],
        ['Some M are P; some S are M; so some S are P', 1],
        ['All M are P; some S are M; so some S are P', 0],
      ], 'Validity depends on form: a middle term that is never distributed, or two particular premises, breaks the link.'),
      chron('hp-u1-1-4', 'Order by birth, earliest first.', ['Plato', 'Aristotle', 'Epicurus'], 'Aristotle studied in Plato’s Academy for about twenty years before founding the Lyceum.'),
      lifeDial('hp-u1-1-4', 'Aristotle', 'born', 'Aristotle came from Stagira in northern Greece.'),
    ],
  },
  {
    id: 'hp-u1-1-5',
    title: 'Schools of the Good Life',
    intro: 'Sort sayings into Epicurean, Stoic and Sceptic.',
    rounds: [
      chron('hp-u1-1-5', 'Order the founders by birth, earliest first.', ['Pyrrho', 'Epicurus', 'Zeno of Citium'], 'The three Hellenistic schools arose within a generation after Alexander.'),
      sort('Which school would say this?', ['Epicurean', 'Stoic', 'Sceptic'], [
        ['Death is nothing to us', 0],
        ['Pleasure is the absence of pain in body and trouble in mind', 0],
        ['Virtue is the only good', 1],
        ['Distinguish what is up to us from what is not', 1],
        ['Suspend judgement and find tranquillity', 2],
        ['For every argument there is an equal and opposite one', 2],
      ], 'All three aimed at tranquillity (ataraxia or apatheia) but by different routes.'),
      lifeDial('hp-u1-1-5', 'Epicurus', 'died', 'Epicurus taught in his Garden in Athens, open to women and slaves.'),
    ],
  },

  /* ---------------- Unit 2: Indian Philosophy ---------------- */
  {
    id: 'hp-u2-2-1',
    title: 'Self and Brahman',
    intro: 'Match the key terms of the Upanishads and sort the schools.',
    rounds: [
      match('Match each term to its meaning.', [
        ['Brahman', 'Ultimate reality'],
        ['Ātman', 'The true self'],
        ['Saṃsāra', 'The cycle of rebirth'],
        ['Karma', 'Action and its consequences'],
        ['Mokṣa', 'Liberation from rebirth'],
      ], 'The Upanishads ask what the self is and how it relates to the ground of all things.'),
      sort('Does the school accept the authority of the Vedas?', ['Āstika (accepts)', 'Nāstika (rejects)'], [
        ['Nyāya', 0], ['Vaiśeṣika', 0], ['Vedānta', 0], ['Sāṃkhya', 0],
        ['Buddhism', 1], ['Jainism', 1], ['Cārvāka', 1],
      ], 'Indian schools are traditionally classed by their attitude to Vedic authority, not by belief in God.'),
      pick('Which statements are true?', [
        ['“Tat tvam asi” (“you are that”) identifies the self with ultimate reality', true],
        ['The Upanishads are a single book by one author', false],
        ['Some Upanishadic dialogues include women such as Gārgī', true],
        ['All Indian philosophy denies the reality of the world', false],
      ], 'The Upanishads are a varied collection of dialogues and teachings.'),
    ],
  },
  {
    id: 'hp-u2-2-2',
    title: 'The Middle Way',
    intro: 'Match Buddhist teachings and place Nāgārjuna in time.',
    rounds: [
      match('Match each teaching to its meaning.', [
        ['Dukkha', 'Unsatisfactoriness or suffering'],
        ['Anicca', 'Impermanence'],
        ['Anattā', 'No permanent self'],
        ['Śūnyatā', 'Emptiness of inherent existence'],
        ['Pratītyasamutpāda', 'Dependent origination'],
      ], 'The Buddha’s diagnosis: suffering arises from craving, which rests on misunderstanding the self.'),
      chron('hp-u2-2-2', 'Order by birth, earliest first.', ['Mahāvīra', 'Nāgārjuna', 'Śaṅkara'], 'Jainism and Buddhism arose together; Madhyamaka and Advaita came centuries later.'),
      lifeDial('hp-u2-2-2', 'Nāgārjuna', 'born', 'Nāgārjuna founded the Madhyamaka (“middle way”) school; his dates are approximate.', 10),
    ],
  },
  {
    id: 'hp-u2-2-3',
    title: 'Many-Sidedness',
    intro: 'Count the Jain predications and match key ideas.',
    rounds: [
      dial({
        prompt: r`Syādvāda combines the basic predications “is”, “is not” and “is inexpressible”. With n basic predications, there are $2^n - 1$ non-empty combinations. Find the n that gives the **seven** standpoints.`,
        label: 'n', range: [1, 6], step: 1, start: 5,
        value: nonEmpty, target: 7, tol: 0.5,
        readout: (n) => `combinations = ${nonEmpty(n)}`,
        reveal: (n) => `You chose n = ${n}. Three basic predications give 2³ − 1 = 7.`,
        why: 'The sevenfold predication expresses anekāntavāda: every claim holds only from some standpoint.',
      }),
      match('Match each Jain idea to its meaning.', [
        ['Anekāntavāda', 'Reality is many-sided'],
        ['Ahiṃsā', 'Non-harm to all living beings'],
        ['Jīva', 'Living soul'],
        ['Kevala', 'Omniscience reached at liberation'],
      ], 'Jain ethics and epistemology both stress humility before a many-sided reality.'),
      lifeDial('hp-u2-2-3', 'Mahāvīra', 'born', 'Mahāvīra, the twenty-fourth tīrthaṅkara, was an older contemporary of the Buddha in tradition.', 5),
    ],
  },
  {
    id: 'hp-u2-2-4',
    title: 'The Five-Membered Argument',
    intro: 'Rebuild a Nyāya inference and name the means of knowledge.',
    rounds: [
      order('Put the five members of the Nyāya inference in order.', [
        'Thesis: the hill has fire',
        'Reason: because it has smoke',
        'Example: wherever there is smoke there is fire, as in a kitchen',
        'Application: this hill has smoke that goes with fire',
        'Conclusion: so the hill has fire',
      ], 'The Nyāya syllogism adds an example and an application, so the general rule is shown in a case.'),
      match('Match each means of knowledge (pramāṇa) to an example.', [
        ['Perception', 'Seeing the pot on the table'],
        ['Inference', 'Smoke on the hill, so fire'],
        ['Comparison', 'Recognising a wild ox from a description'],
        ['Testimony', 'Learning from a reliable person'],
      ], 'Nyāya accepts four pramāṇas; other schools accept more or fewer.'),
      pick('Which statements are true of Vaiśeṣika?', [
        ['It classifies reality into categories such as substance, quality and action', true],
        ['It holds that matter is made of atoms', true],
        ['It denies that anything exists', false],
        ['It is a school of Buddhism', false],
      ], 'Nyāya and Vaiśeṣika became a joint school of logic and metaphysics.'),
    ],
  },
  {
    id: 'hp-u2-2-5',
    title: 'One or Many?',
    intro: 'Match the three schools of Vedānta to their founders.',
    rounds: [
      chron('hp-u2-2-5', 'Order by birth, earliest first.', ['Śaṅkara', 'Rāmānuja', 'Madhva'], 'The three great Vedānta teachers span five centuries.'),
      match('Match each school to its teacher and view.', [
        ['Advaita (Śaṅkara)', 'Self and Brahman are strictly one'],
        ['Viśiṣṭādvaita (Rāmānuja)', 'One reality qualified by selves and world'],
        ['Dvaita (Madhva)', 'God, selves and world are distinct'],
      ], 'All three read the same texts but disagree about how self and Brahman relate.'),
      lifeDial('hp-u2-2-5', 'Rāmānuja', 'died', 'Rāmānuja is traditionally said to have lived for 120 years.'),
    ],
  },

  /* ---------------- Unit 3: Chinese Philosophy ---------------- */
  {
    id: 'hp-u3-3-1',
    title: 'The Well-Field',
    intro: 'Place the Confucians in time and find the public share of the well-field.',
    rounds: [
      chron('hp-u3-3-1', 'Order by birth, earliest first.', ['Confucius', 'Mozi', 'Mencius', 'Xunzi'], 'The Hundred Schools debated across the Warring States period.'),
      dial({
        prompt: r`In Mencius’ well-field, one public plot is shared among n plots in all. The public share is $100/n$ %. Find n for a share of **11.1%**.`,
        label: 'n', range: [2, 20], step: 1, start: 4,
        value: oneOf, target: 11.1, tol: 0.3,
        readout: (n) => `public share = ${fmt(oneOf(n), 1)}%`,
        reveal: (n) => `You chose n = ${n}. Nine plots arranged like the character 井 give 1/9 ≈ 11.1%.`,
        plot: plot([2, 20], [0, 50], 'plots n', 'public share (%)', oneOf, [11.1]),
        why: 'Mencius proposed the well-field as a model of fair taxation through shared work.',
      }),
      match('Match each Confucian term to its meaning.', [
        ['Ren', 'Humaneness'],
        ['Li', 'Ritual propriety'],
        ['Xiao', 'Filial piety'],
        ['Junzi', 'The exemplary person'],
      ], 'Confucian ethics joins inner virtue to outward forms of respect.'),
    ],
  },
  {
    id: 'hp-u3-3-2',
    title: 'Thirty Spokes',
    intro: 'Find the angle between the spokes and match Daoist ideas.',
    rounds: [
      dial({
        prompt: r`The Daodejing says thirty spokes share one hub. With n equal spokes the angle between neighbours is $360°/n$. Set n to give **12°**.`,
        label: 'n', range: [3, 60], step: 1, start: 10,
        value: spokeAngle, target: 12, tol: 0.5,
        readout: (n) => `angle = ${fmt(spokeAngle(n), 1)}°`,
        reveal: (n) => `You chose ${n} spokes. 360 / 30 = 12°.`,
        why: 'The point of the image is that the empty hub makes the wheel useful.',
      }),
      match('Match each Daoist idea to its meaning.', [
        ['Dao', 'The way of nature'],
        ['Wu wei', 'Effortless, non-forcing action'],
        ['Ziran', 'Spontaneity'],
        ['The butterfly dream', 'Doubt about fixed perspectives'],
      ], 'Daoism prizes yielding, spontaneity and the limits of fixed distinctions.'),
      pick('Which statements are true?', [
        ['Cook Ding’s skill follows the natural joints of the ox', true],
        ['Wu wei means doing nothing at all', false],
        ['Zhuangzi questions whether our distinctions are fixed', true],
        ['Daoists wanted more rituals and laws', false],
      ], 'Daoist skill is effortless mastery, not idleness.'),
    ],
  },
  {
    id: 'hp-u3-3-3',
    title: 'Care and Law',
    intro: 'Contrast Mohist and Legalist ideas.',
    rounds: [
      chron('hp-u3-3-3', 'Order by birth, earliest first.', ['Confucius', 'Mozi', 'Mencius'], 'Mozi criticised the Confucians; Mencius answered him.'),
      sort('Mohist or Legalist?', ['Mohist', 'Legalist'], [
        ['Impartial care for everyone', 0],
        ['Condemn offensive war', 0],
        ['Judge doctrines by their benefit to the people', 0],
        ['Clear laws with strict rewards and punishments', 1],
        ['The ruler controls ministers through techniques', 1],
        ['Do not rely on rulers being virtuous', 1],
      ], 'Both were consequence-minded critics of Confucianism, but drew opposite conclusions.'),
      lifeDial('hp-u3-3-3', 'Han Fei', 'died', 'Han Fei died in a Qin prison not long before Qin unified China.'),
    ],
  },
  {
    id: 'hp-u3-3-4',
    title: 'Principle and Mind',
    intro: 'Place the Neo-Confucians and match their key ideas.',
    rounds: [
      chron('hp-u3-3-4', 'Order by birth, earliest first.', ['Mencius', 'Zhu Xi', 'Wang Yangming'], 'Neo-Confucianism revived Mencius’ teaching in dialogue with Buddhism and Daoism.'),
      match('Match each idea to its thinker or meaning.', [
        ['Li (principle)', 'The pattern in every thing'],
        ['Qi', 'Vital stuff that makes things concrete'],
        ['Investigation of things', 'Zhu Xi’s path to knowing principle'],
        ['Unity of knowing and acting', 'Wang Yangming’s teaching'],
      ], 'Zhu Xi looked for principle in the world; Wang Yangming found it in the mind.'),
      lifeDial('hp-u3-3-4', 'Zhu Xi', 'born', 'Zhu Xi’s commentaries on the Four Books became the basis of the civil service examinations.'),
    ],
  },

  /* ---------------- Unit 4: Islamic Philosophy ---------------- */
  {
    id: 'hp-u4-4-1',
    title: 'Philosophers of Baghdad',
    intro: 'Place the first falāsifa and match their works.',
    rounds: [
      chron('hp-u4-4-1', 'Order by birth, earliest first.', ['al-Kindī', 'al-Fārābī', 'Ibn Sīnā'], 'Arabic philosophy grew from the translation of Greek works in Baghdad.'),
      match('Match each thinker to an idea.', [
        ['al-Kindī', 'Truth should be accepted whatever its source'],
        ['al-Fārābī', 'The virtuous city ruled by a philosopher-prophet'],
        ['Ibn Sīnā', 'The floating man'],
      ], 'Al-Fārābī was called “the Second Teacher”, after Aristotle.'),
      lifeDial('hp-u4-4-1', 'al-Fārābī', 'died', 'Al-Fārābī spent his last years in Aleppo and Damascus.'),
    ],
  },
  {
    id: 'hp-u4-4-2',
    title: 'The Floating Man',
    intro: 'Rebuild Ibn Sīnā’s thought experiment and place him in time.',
    rounds: [
      order('Put the floating man argument in order.', [
        'Imagine a person created in mid-air, senses blocked',
        'They cannot perceive their body or anything else',
        'Yet they would still affirm that they exist',
        'So the self is known without knowing the body',
        'So the self is not identical with the body',
      ], 'The argument anticipates Descartes’ cogito by six centuries.'),
      chron('hp-u4-4-2', 'Order by birth, earliest first.', ['al-Fārābī', 'Ibn Sīnā', 'al-Ghazālī'], 'Ibn Sīnā built on al-Fārābī; al-Ghazālī criticised them both.'),
      lifeDial('hp-u4-4-2', 'Ibn Sīnā', 'born', 'Ibn Sīnā was born near Bukhara.'),
    ],
  },
  {
    id: 'hp-u4-4-3',
    title: 'Fire and Cotton',
    intro: 'Explore al-Ghazālī’s challenge to necessary causation.',
    rounds: [
      chron('hp-u4-4-3', 'Order by birth, earliest first.', ['Ibn Sīnā', 'al-Ghazālī', 'Ibn Rushd'], 'Ibn Rushd answered al-Ghazālī’s critique a century later.'),
      pick('Which statements match al-Ghazālī’s view of causation?', [
        ['We observe only that burning follows contact with fire, not that fire necessitates it', true],
        ['God could let cotton touch fire without burning', true],
        ['Fire burns cotton by a necessity even God cannot change', false],
        ['Causes never regularly precede their effects', false],
      ], 'Al-Ghazālī accepts regularities but denies they are logically necessary, much as Hume later would.'),
      lifeDial('hp-u4-4-3', 'al-Ghazālī', 'died', 'Al-Ghazālī left his chair in Baghdad for a life of Sufi practice before returning to teach.'),
    ],
  },
  {
    id: 'hp-u4-4-4',
    title: 'The Commentator',
    intro: 'Match Ibn Rushd’s ideas and place him in time.',
    rounds: [
      chron('hp-u4-4-4', 'Order by birth, earliest first.', ['al-Ghazālī', 'Ibn Rushd', 'Ibn Khaldūn'], 'Ibn Rushd worked in al-Andalus and North Africa.'),
      match('Match each work or idea.', [
        ['The Incoherence of the Incoherence', 'Ibn Rushd’s reply to al-Ghazālī'],
        ['The Decisive Treatise', 'Law requires the able to study philosophy'],
        ['Commentaries on Aristotle', 'Why Latin scholars called him the Commentator'],
      ], 'Ibn Rushd argued that demonstrated truth cannot conflict with revealed truth properly interpreted.'),
      lifeDial('hp-u4-4-4', 'Ibn Rushd', 'born', 'Ibn Rushd was born in Córdoba.'),
    ],
  },
  {
    id: 'hp-u4-4-5',
    title: 'The Rise and Fall of Dynasties',
    intro: 'Model Ibn Khaldūn’s cycle of ʿaṣabiyya.',
    rounds: [
      chron('hp-u4-4-5', 'Order by birth, earliest first.', ['Ibn Rushd', 'Ibn Khaldūn', 'Wang Yangming'], 'Ibn Khaldūn wrote the Muqaddimah in the fourteenth century.'),
      order('Put Ibn Khaldūn’s dynastic cycle in order.', [
        'A desert group with strong ʿaṣabiyya conquers a city',
        'The new dynasty consolidates power and builds',
        'Luxury grows and solidarity weakens',
        'Rulers rely on hired troops and heavier taxes',
        'A new group with stronger solidarity replaces them',
      ], 'Ibn Khaldūn explained history by social causes, such as group solidarity, not by chance or the deeds of individuals.'),
      lifeDial('hp-u4-4-5', 'Ibn Khaldūn', 'born', 'Ibn Khaldūn was born in Tunis.'),
    ],
  },

  /* ---------------- Unit 5: Medieval Philosophy ---------------- */
  {
    id: 'hp-u5-5-1',
    title: 'Restless Hearts',
    intro: 'Match Augustine’s ideas and place him in time.',
    rounds: [
      chron('hp-u5-5-1', 'Order by birth, earliest first.', ['Augustine', 'Boethius', 'Anselm'], 'Augustine shaped the Latin tradition that Boethius and Anselm inherited.'),
      match('Match each idea to its meaning.', [
        ['Privation', 'Evil as a lack of good'],
        ['Si fallor, sum', 'If I am mistaken, I exist'],
        ['Illumination', 'God makes unchanging truths visible'],
        ['Two cities', 'Love of self versus love of God'],
      ], 'Augustine joined Platonist philosophy to Christian faith.'),
      lifeDial('hp-u5-5-1', 'Augustine', 'born', 'Augustine was born in Thagaste in Roman North Africa.'),
    ],
  },
  {
    id: 'hp-u5-5-2',
    title: 'Fortune’s Wheel',
    intro: 'Model the wheel of Fortune and place Boethius.',
    rounds: [
      dial({
        prompt: r`Suppose each turn of Fortune’s wheel keeps you at the top with probability 1/2. The chance of staying up for n turns is $0.5^n$. Find n for **1/32 = 0.03125**.`,
        label: 'n', range: [1, 10], step: 1, start: 2,
        value: fortune, target: 0.03125, tol: 0.005,
        readout: (n) => `chance = ${fmt(fortune(n), 5)}`,
        reveal: (n) => `You chose n = ${n}. (1/2)⁵ = 1/32.`,
        plot: plot([1, 10], [0, 0.5], 'turns n', 'chance of staying up', fortune, [0.03125]),
        why: 'Lady Philosophy’s lesson: goods that depend on fortune cannot be counted on.',
      }),
      chron('hp-u5-5-2', 'Order by birth, earliest first.', ['Boethius', 'al-Kindī', 'Anselm'], 'Boethius’ translations of Aristotle’s logic were the main logic texts in Latin for five centuries.'),
      match('Match each term to its meaning.', [
        ['Eternity', 'Possessing all of life at once'],
        ['Universal', 'What many things share'],
        ['Highest good', 'The good that makes happiness secure'],
      ], 'Boethius’ distinctions were used by medieval thinkers for centuries.'),
    ],
  },
  {
    id: 'hp-u5-5-3',
    title: 'That Than Which Nothing Greater',
    intro: 'Classify arguments for God’s existence.',
    rounds: [
      sort('What kind of argument is this?', ['Ontological', 'Cosmological', 'Teleological'], [
        ['God is that than which nothing greater can be conceived, so God exists', 0],
        ['A supremely perfect being must have existence among its perfections', 0],
        ['Whatever changes is changed by another; there must be a first mover', 1],
        ['Contingent things need a necessary being', 1],
        ['Natural things act for an end, so an intelligence directs them', 2],
        ['The eye is like a designed instrument', 2],
      ], 'Ontological arguments start from a concept; cosmological from existence or change; teleological from order.'),
      chron('hp-u5-5-3', 'Order by birth, earliest first.', ['Anselm', 'al-Ghazālī', 'Ibn Rushd'], 'Anselm was a contemporary of al-Ghazālī.'),
      lifeDial('hp-u5-5-3', 'Anselm', 'born', 'Anselm was born in Aosta in northern Italy.'),
    ],
  },
  {
    id: 'hp-u5-5-4',
    title: 'Faith and Reason',
    intro: 'Match Aquinas’ four kinds of law.',
    rounds: [
      match('Match each kind of law to its description.', [
        ['Eternal law', 'God’s rational plan for all creation'],
        ['Natural law', 'Rational creatures’ share in the eternal law'],
        ['Human law', 'Particular rules made by rulers for the common good'],
        ['Divine law', 'Law revealed in scripture'],
      ], 'For Aquinas an unjust human law is “not law but a perversion of law”.'),
      chron('hp-u5-5-4', 'Order by birth, earliest first.', ['Anselm', 'Ibn Rushd', 'Ockham'], 'Aquinas worked between Ibn Rushd and Ockham.'),
      lifeDial('hp-u5-5-4', 'Aquinas', 'died', 'Aquinas died on his way to the Council of Lyon.'),
    ],
  },
  {
    id: 'hp-u5-5-5',
    title: 'The Razor',
    intro: 'Apply Ockham’s razor and place him in time.',
    rounds: [
      pick('Which uses of the razor are fair?', [
        ['Preferring the theory with fewer entities when both explain the data equally well', true],
        ['Rejecting a theory only because it is complicated, though it explains more', false],
        ['Declining to posit real universals if individuals and concepts are enough', true],
        ['Concluding the simpler theory is certainly true', false],
      ], 'The razor is a rule for choosing among theories, not a proof.'),
      chron('hp-u5-5-5', 'Order by birth, earliest first.', ['Ockham', 'Ibn Khaldūn', 'Wang Yangming'], 'Ockham, Ibn Khaldūn and Wang Yangming span two centuries and three civilisations.'),
      lifeDial('hp-u5-5-5', 'Ockham', 'born', 'Ockham is named after a village in Surrey; his birth year is approximate.'),
    ],
  },

  /* ---------------- Unit 6: Early Modern Philosophy ---------------- */
  {
    id: 'hp-u6-6-1',
    title: 'Coordinates and Certainty',
    intro: 'Use Descartes’ coordinates and rebuild the cogito.',
    rounds: [
      dial({
        prompt: r`In Descartes’ coordinates, the distance from (1, 2) to (4, y) is $\sqrt{3^2 + (y-2)^2}$. Set y so the distance is **5**.`,
        label: 'y', range: [2, 10], step: 0.5, start: 9,
        value: dist, target: 5, tol: 0.1,
        readout: (y) => `distance = ${fmt(dist(y), 2)}`,
        reveal: (y) => `You chose y = ${y}. With y = 6 the sides are 3 and 4, so the distance is 5.`,
        why: 'Analytic geometry turned geometric problems into algebra.',
      }),
      order('Put the steps of the Meditations in order.', [
        'Doubt everything that can be doubted',
        'Find that I exist whenever I think',
        'Prove that a non-deceiving God exists',
        'Trust clear and distinct perceptions',
        'Restore knowledge of the material world',
      ], 'Descartes rebuilds knowledge from a single certainty.'),
      chron('hp-u6-6-1', 'Order by birth, earliest first.', ['Hobbes', 'Descartes', 'Spinoza'], 'Hobbes wrote objections to the Meditations.'),
    ],
  },
  {
    id: 'hp-u6-6-2',
    title: 'One Substance or Many',
    intro: 'Contrast Spinoza and Leibniz.',
    rounds: [
      chron('hp-u6-6-2', 'Order by birth, earliest first.', ['Descartes', 'Spinoza', 'Leibniz'], 'Both Spinoza and Leibniz started from Descartes’ problems.'),
      sort('Spinoza or Leibniz?', ['Spinoza', 'Leibniz'], [
        ['There is only one substance, God or Nature', 0],
        ['Mind and body are two attributes of one thing', 0],
        ['The Ethics is set out in geometrical order', 0],
        ['Reality consists of windowless monads', 1],
        ['This is the best of all possible worlds', 1],
        ['Pre-established harmony', 1],
      ], 'Spinoza made everything one substance; Leibniz made infinitely many.'),
      lifeDial('hp-u6-6-2', 'Leibniz', 'born', 'Leibniz was born in Leipzig.'),
    ],
  },
  {
    id: 'hp-u6-6-3',
    title: 'Will the Sun Rise?',
    intro: 'Model Hume’s problem with Laplace’s rule.',
    rounds: [
      chron('hp-u6-6-3', 'Order by birth, earliest first.', ['Locke', 'Berkeley', 'Hume'], 'Each empiricist pushed the last one’s principles further.'),
      dial({
        prompt: r`Laplace’s rule of succession gives $(n+1)/(n+2)$ for the next success after n successes in n trials. Find n for **0.99**.`,
        label: 'n', range: [0, 200], step: 1, start: 10,
        value: succession, target: 0.99, tol: 0.002,
        readout: (n) => `probability = ${fmt(succession(n), 4)}`,
        reveal: (n) => `You chose n = ${n}. With n = 98, (99)/(100) = 0.99.`,
        plot: plot([0, 200], [0.5, 1], 'past successes n', 'probability of next', succession, [0.99]),
        why: 'Probability models give a measured answer, but Hume would ask what justifies assuming the trials are alike.',
      }),
      match('Match each claim to its author.', [
        ['The mind starts as a blank slate', 'Locke'],
        ['To be is to be perceived', 'Berkeley'],
        ['Causation is constant conjunction plus habit', 'Hume'],
      ], 'Empiricists traced all ideas to experience, with different results.'),
    ],
  },
  {
    id: 'hp-u6-6-4',
    title: 'Reason or Experience',
    intro: 'Sort the rationalists and empiricists and update a belief.',
    rounds: [
      sort('Rationalist or empiricist?', ['Rationalist', 'Empiricist'], [
        ['Descartes', 0], ['Spinoza', 0], ['Leibniz', 0],
        ['Locke', 1], ['Berkeley', 1], ['Hume', 1],
      ], 'The labels are later simplifications, but they mark a real dispute.'),
      dial({
        prompt: r`Evidence E has $P(E\mid H)=0.9$ and $P(E\mid \neg H)=0.3$. Set the prior P(H) so that after seeing E the posterior is **0.5**.`,
        label: 'P(H)', range: [0.01, 0.99], step: 0.01, start: 0.8,
        value: posterior, target: 0.5, tol: 0.02,
        readout: (p) => `posterior = ${fmt(posterior(p), 3)}`,
        reveal: (p) => `You chose ${fmt(p, 2)}. With P(H) = 0.25: 0.225 / (0.225 + 0.225) = 0.5.`,
        plot: plot([0, 1], [0, 1], 'prior P(H)', 'posterior P(H | E)', posterior, [0.5]),
        why: 'Bayes’ rule is one modern way of combining prior expectation (closer to rationalism) with evidence (empiricism).',
      }),
      match('Match each image or slogan to its author.', [
        ['Veined marble', 'Leibniz'],
        ['Tabula rasa', 'Locke'],
        ['Commit it to the flames', 'Hume'],
        ['Innate idea of God', 'Descartes'],
      ], 'Debates about innateness continue in linguistics and cognitive science.'),
    ],
  },
];
