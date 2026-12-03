import type { BenchSpec, Round } from '../types';
import { curve, dial, fmt } from './calcKit';
import { match, order, pick, sort } from './helpers';

const r = String.raw;

/** Radiocarbon half-life in years (Cambridge value). */
export const C14_HALF_LIFE = 5730;
/** Fraction of carbon-14 left after t years. */
export const c14Left = (t: number) => 0.5 ** (t / C14_HALF_LIFE);
/** Average speed (km per year) of spreading 12,000 km in t years. */
export const spreadSpeed = (t: number) => 12000 / t;
/** Growth factor over 1,000 years at g% a year. */
export const millennium = (g: number) => (1 + g / 100) ** 1000;
/** Deaths (millions) in a population of 75 million when a fraction f dies. */
export const deaths75 = (f: number) => 75 * f;
/** Left side of al-Khwarizmi's equation x² + 6x = 16. */
export const khwarizmi = (x: number) => x * x + 6 * x;
/** Days in n cycles of the 365-day year. */
export const yearDays = (n: number) => 365 * n;

const identity = (v: number) => v;

/** A dial that places one event on a year axis. Every target is a date checked in the report. */
export function yearDial(o: { prompt: string; target: number; range: [number, number]; start: number; tol: number; era: 'BCE' | 'CE'; reveal: string; why: string; step?: number }): Round {
  return dial({
    prompt: o.prompt,
    label: 'year', unit: o.era, range: o.range, step: o.step ?? 1, start: o.start,
    value: identity, target: o.target, tol: o.tol,
    readout: (v) => `${v} ${o.era}`,
    reveal: (v) => `You chose ${v} ${o.era}. ${o.reveal}`,
    why: o.why,
  });
}

const plot = (x: [number, number], y: [number, number], xLabel: string, yLabel: string, f: (v: number) => number, guides: number[]) => ({
  x, y, xLabel, yLabel, series: () => [curve(f, x[0], x[1])], dots: (v: number): [number, number][] => [[v, f(v)]], guides,
});

/** World History benches, units 1–4. */
export const WH_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1: Deep Past ---------------- */
  {
    id: 'wh-u1-1-1',
    title: 'Reading the Deep Past',
    intro: 'Put human evolution in order and date a bone with radiocarbon.',
    rounds: [
      order('Order these from earliest to latest.', [
        'Australopithecus afarensis appears',
        'Earliest known stone tools',
        'Homo erectus appears',
        'Earliest Homo sapiens',
        'Neanderthals disappear',
      ], 'Deep time is counted in millions of years; most of the human story predates writing.'),
      dial({
        prompt: r`Carbon-14 halves every 5,730 years, so the fraction left is $0.5^{t/5730}$. A bone keeps **25%** of its original carbon-14. Set its age t.`,
        label: 't', unit: 'years', range: [0, 40000], step: 10, start: 30000,
        value: c14Left, target: 0.25, tol: 0.01,
        readout: (t) => `fraction left = ${fmt(c14Left(t), 3)}`,
        reveal: (t) => `You chose ${t} years. Two half-lives: 2 × 5,730 = 11,460 years.`,
        plot: plot([0, 40000], [0, 1], 'age t (years)', 'carbon-14 left', c14Left, [0.25]),
        why: 'Radiocarbon dating reaches back about 50,000 years; older fossils are dated by other radioactive clocks such as potassium–argon.',
      }),
      pick('Which statements are true?', [
        ['Humans and chimpanzees share a common ancestor; humans did not descend from chimpanzees', true],
        ['Several kinds of humans lived at the same time', true],
        ['Radiocarbon can date a 2-million-year-old fossil', false],
        ['Human evolution was a single straight line', false],
      ], 'Evolution is a branching bush, and each dating method has a range.'),
    ],
  },
  {
    id: 'wh-u1-1-2',
    title: 'Out of Africa',
    intro: 'Trace the spread of Homo sapiens and the evidence for it.',
    rounds: [
      order('Order these from earliest to latest.', [
        'Homo sapiens in Africa',
        'People reach Australia',
        'Peak of the last ice age',
        'People widely present in the Americas',
      ], 'Humans spread across every continent except Antarctica before farming began.'),
      dial({
        prompt: r`Suppose people spread 12,000 km along a coast. The average speed is $12000/t$ km per year. Set the time t so the speed is **1 km per year**.`,
        label: 't', unit: 'years', range: [2000, 40000], step: 500, start: 3000,
        value: spreadSpeed, target: 1, tol: 0.1,
        readout: (t) => `speed = ${fmt(spreadSpeed(t), 3)} km/yr`,
        reveal: (t) => `You chose ${t} years. 12,000 km at 1 km a year takes 12,000 years: slow drift over many generations, not a planned journey.`,
        plot: plot([2000, 40000], [0, 6], 'time t (years)', 'km per year', spreadSpeed, [1]),
        why: 'Migration across continents happened as each generation moved a few kilometres beyond the last.',
      }),
      sort('What kind of evidence is each?', ['Genetic', 'Archaeological'], [
        ['Mitochondrial DNA lineages in living people', 0],
        ['Neanderthal DNA in the genomes of non-Africans', 0],
        ['Stone tools in a dated rock shelter', 1],
        ['Hearths and shell beads in a cave', 1],
      ], 'Genes and artefacts are independent lines of evidence that can corroborate each other.'),
    ],
  },
  {
    id: 'wh-u1-1-3',
    title: 'The First Farmers',
    intro: 'Date the Neolithic and match crops to their homelands.',
    rounds: [
      order('Order these from earliest to latest.', [
        'Göbekli Tepe built',
        'Farming begins in the Fertile Crescent',
        'Çatalhöyük founded',
        'Uruk becomes a city',
      ], 'Monuments, villages and cities came in stages over thousands of years.'),
      yearDial({
        prompt: 'Place the founding of Çatalhöyük, one of the largest Neolithic settlements, on the timeline.',
        target: 7500, range: [3000, 12000], start: 4000, tol: 400, step: 100, era: 'BCE',
        reveal: 'Çatalhöyük was founded around 7500 BCE and held thousands of people without palaces or temples we can identify.',
        why: 'Large villages appeared long before cities and states.',
      }),
      match('Match each crop with a region where it was domesticated.', [
        ['Wheat and barley', 'Fertile Crescent'],
        ['Rice', 'Yangzi valley'],
        ['Maize', 'Mesoamerica'],
        ['Potatoes', 'Andes'],
      ], 'Farming was invented independently in several places.'),
    ],
  },
  {
    id: 'wh-u1-1-4',
    title: 'Life in Farming Villages',
    intro: 'See how slow growth adds up and compare foragers with farmers.',
    rounds: [
      dial({
        prompt: r`Early farming populations grew very slowly. Over 1,000 years a population multiplies by $(1+g/100)^{1000}$. Set the yearly growth rate g (%) so the population **doubles** in a millennium.`,
        label: 'g', unit: '% a year', range: [0.01, 0.2], step: 0.001, start: 0.15,
        value: millennium, target: 2, tol: 0.05,
        readout: (g) => `factor = ${fmt(millennium(g), 3)}`,
        reveal: (g) => `You chose ${g}%. About 0.069% a year doubles a population in 1,000 years; 0.15% would multiply it by 4.5.`,
        plot: plot([0.01, 0.2], [0, 8], 'growth g (% a year)', 'factor in 1,000 years', millennium, [2]),
        why: 'Tiny growth rates, compounded over millennia, explain how farming populations came to outnumber foragers.',
      }),
      sort('Which way of life does each describe best?', ['Foraging', 'Farming'], [
        ['Moving camp with the seasons', 0],
        ['A varied diet of wild plants and animals', 0],
        ['Stored grain and permanent houses', 1],
        ['More infectious disease from crowding and livestock', 1],
      ], 'Farming fed more people per hectare but brought new risks.'),
      pick('Which statements are supported by evidence?', [
        ['Early farmers were often shorter and less healthy than foragers', true],
        ['Farming allowed surpluses that could support specialists and elites', true],
        ['Farming spread because it made everyone’s life easier at once', false],
        ['All human groups adopted farming by 5000 BCE', false],
      ], 'The Neolithic brought gains for societies and costs for many individuals.'),
    ],
  },
  /* ---------------- Unit 2: First Civilisations ---------------- */
  {
    id: 'wh-u2-2-1',
    title: 'Cities of Mesopotamia',
    intro: 'Order the first cities and empires and read a law code.',
    rounds: [
      order('Order these from earliest to latest.', [
        'Uruk grows into a city',
        'Cuneiform writing',
        'Sargon founds the Akkadian Empire',
        'Hammurabi begins his reign',
      ], 'Cities came first, then writing, then empire.'),
      yearDial({
        prompt: 'Place the start of Hammurabi’s reign in Babylon.',
        target: 1792, range: [1000, 3000], start: 2500, tol: 20, step: 2, era: 'BCE',
        reveal: 'Hammurabi reigned from 1792 to 1750 BCE (in the commonly used chronology).',
        why: 'His law stele is one of the best-known texts from the ancient world.',
      }),
      match('Match each term with its meaning.', [
        ['Cuneiform', 'Wedge-shaped writing on clay'],
        ['Ziggurat', 'Stepped temple platform'],
        ['Scribe', 'Trained writer and record-keeper'],
        ['Stele', 'Inscribed stone slab'],
      ], 'Writing began as accounting and became law, literature and history.'),
    ],
  },
  {
    id: 'wh-u2-2-2',
    title: 'Egypt Along the Nile',
    intro: 'Place the kingdoms of Egypt in time.',
    rounds: [
      order('Order these from earliest to latest.', [
        'Upper and Lower Egypt unified',
        'Great Pyramid of Giza',
        'New Kingdom begins',
        'Battle of Kadesh',
      ], 'Egyptian civilisation lasted for millennia.'),
      yearDial({
        prompt: 'Place the Battle of Kadesh between Egypt and the Hittites.',
        target: 1274, range: [1000, 2000], start: 1600, tol: 20, step: 2, era: 'BCE',
        reveal: 'Kadesh was fought in 1274 BCE; both sides later claimed victory, and a peace treaty followed.',
        why: 'Rival accounts of the same battle show why historians corroborate sources.',
      }),
      pick('Which statements are true?', [
        ['The Nile’s annual flood made farming possible in a desert', true],
        ['Pharaohs were presented as divine or god-like rulers', true],
        ['The pyramids were built by enslaved foreigners, as the evidence clearly shows', false],
        ['Egypt had no contact with Nubia', false],
      ], 'Workers’ villages near Giza suggest organised, paid and conscripted labour.'),
    ],
  },
  {
    id: 'wh-u2-2-3',
    title: 'Cities of the Indus',
    intro: 'Place the Harappan cities among their contemporaries.',
    rounds: [
      order('Order these from earliest to latest.', [
        'Uruk becomes a city',
        'Mature Harappan cities',
        'Akkadian Empire founded',
        'Indus cities largely abandoned',
      ], 'The Indus and Mesopotamia traded with each other at their height.'),
      yearDial({
        prompt: 'Place the start of the mature Harappan phase.',
        target: 2600, range: [1500, 4000], start: 1800, tol: 50, step: 10, era: 'BCE',
        reveal: 'Planned cities such as Mohenjo-daro and Harappa flourished from about 2600 BCE.',
        why: 'The Indus script is undeciphered, so dates come from archaeology.',
      }),
      pick('Which statements are true?', [
        ['The Indus script has not been deciphered', true],
        ['Indus cities had grid-like streets and drains', true],
        ['Kings’ names from the Indus valley are known from inscriptions', false],
        ['The civilisation was confined to one city', false],
      ], 'Without readable texts, we know the Indus mostly through its material remains.'),
    ],
  },
  {
    id: 'wh-u2-2-4',
    title: 'Early Chinese Dynasties',
    intro: 'Order the dynasties and match their legacies.',
    rounds: [
      order('Order these from earliest to latest.', [
        'Shang dynasty begins',
        'Zhou dynasty begins',
        'Confucius is born',
        'Qin unifies China',
      ], 'Unification came after centuries of Zhou division and war.'),
      yearDial({
        prompt: 'Place the unification of China by the Qin.',
        target: 221, range: [0, 600], start: 400, tol: 10, era: 'BCE',
        reveal: 'The Qin unified China in 221 BCE and standardised script, weights and coins.',
        why: 'The title “emperor” and the idea of a unified China date from this moment.',
      }),
      match('Match each with its dynasty or person.', [
        ['Oracle-bone inscriptions', 'Shang'],
        ['Mandate of Heaven', 'Zhou'],
        ['Standardised script and coins', 'Qin'],
        ['The Analects', 'Confucius'],
      ], 'Institutions and ideas from early China lasted for millennia.'),
    ],
  },
  {
    id: 'wh-u2-2-5',
    title: 'Ancient African States',
    intro: 'Place Kush, Carthage and Aksum in time.',
    rounds: [
      order('Order these from earliest to latest.', [
        'Carthage founded',
        'Kush rules Egypt',
        'Kushite rule in Egypt ends',
        'Aksum emerges as a kingdom',
      ], 'African states traded and fought with Egypt, the Mediterranean and Arabia.'),
      yearDial({
        prompt: 'Place the traditional founding date of Carthage.',
        target: 814, range: [500, 1000], start: 600, tol: 10, step: 2, era: 'BCE',
        reveal: 'Carthage was founded by Phoenicians from Tyre, traditionally in 814 BCE.',
        why: 'A North African city became a Mediterranean great power.',
      }),
      match('Match each state with a feature.', [
        ['Kush', 'Pyramids at Meroë'],
        ['Aksum', 'Stone stelae and its own coinage'],
        ['Carthage', 'Phoenician colony and naval power'],
        ['Egypt', 'Hieroglyphic writing'],
      ], 'Ancient Africa had many states, not one.'),
    ],
  },
  /* ---------------- Unit 3: Classical Worlds ---------------- */
  {
    id: 'wh-u3-3-1',
    title: 'Athens and Its Wars',
    intro: 'Order the classical Greek world and match its writers.',
    rounds: [
      order('Order these from earliest to latest.', [
        'Cleisthenes’ reforms',
        'Battle of Marathon',
        'Battle of Salamis',
        'Peloponnesian War begins',
        'Trial of Socrates',
        'Alexander becomes king',
      ], 'Fifth-century Athens rose and fell within about a century.'),
      yearDial({
        prompt: 'Place the naval Battle of Salamis.',
        target: 480, range: [300, 600], start: 350, tol: 5, era: 'BCE',
        reveal: 'Salamis (480 BCE) ended Xerxes’ invasion at sea.',
        why: 'Athens’ fleet, rowed by poorer citizens, gave them political weight.',
      }),
      match('Match each writer with a work or role.', [
        ['Herodotus', 'History of the Persian Wars'],
        ['Thucydides', 'History of the Peloponnesian War'],
        ['Plato', 'Dialogues featuring Socrates'],
        ['Aristotle', 'Tutor of Alexander'],
      ], 'Most Greek sources were written by elite men.'),
    ],
  },
  {
    id: 'wh-u3-3-2',
    title: 'From Republic to Empire',
    intro: 'Trace Rome from city to empire.',
    rounds: [
      order('Order these from earliest to latest.', [
        'Traditional founding of Rome',
        'Republic established',
        'Battle of Cannae',
        'Carthage destroyed',
        'Julius Caesar assassinated',
        'Augustus becomes emperor',
      ], 'Rome took about seven centuries to become an empire.'),
      yearDial({
        prompt: 'Place the deposition of the last Western Roman emperor.',
        target: 476, range: [300, 600], start: 350, tol: 5, era: 'CE',
        reveal: '476 CE is the conventional end of the Western Empire; the Eastern Empire lasted until 1453.',
        why: 'The date is a convention; many Romans at the time noticed little change.',
      }),
      sort('Republic or Empire?', ['Republic', 'Empire'], [
        ['Two consuls elected each year', 0],
        ['The Senate guides policy', 0],
        ['A princeps controls the army', 1],
        ['Christianity legalised (313 CE)', 1],
      ], 'Rome kept republican forms even under emperors.'),
    ],
  },
  {
    id: 'wh-u3-3-3',
    title: 'Calendars of the Americas',
    intro: 'Place early American civilisations and work the calendar round.',
    rounds: [
      order('Order these from earliest to latest.', [
        'Caral flourishes in Peru',
        'Olmec centres',
        'Chavín de Huántar',
        'Classic Maya period begins',
      ], 'Cities in the Americas began in the Andes about as early as in Egypt.'),
      dial({
        prompt: r`The Mesoamerican 260-day and 365-day calendars return to the same combination after 18,980 days (the least common multiple). Set the number of 365-day years n so that $365n = 18980$.`,
        label: 'n', unit: 'years', range: [1, 100], step: 1, start: 20,
        value: yearDays, target: 18980, tol: 100,
        readout: (n) => `${fmt(yearDays(n), 0)} days`,
        reveal: (n) => `You chose ${n}. 18,980 / 365 = 52 years: the “Calendar Round”.`,
        plot: plot([1, 100], [0, 36500], 'years n', 'days', yearDays, [18980]),
        why: 'Mesoamerican astronomers tracked interlocking cycles with great precision.',
      }),
      match('Match each civilisation with a feature.', [
        ['Maya', 'Writing system and Long Count calendar'],
        ['Olmec', 'Colossal stone heads'],
        ['Caral', 'Early monumental platforms in Peru'],
        ['Chavín', 'Highland religious centre in the Andes'],
      ], 'The Americas developed civilisations independently of Afro-Eurasia.'),
    ],
  },
  {
    id: 'wh-u3-3-4',
    title: 'Maurya and Gupta India',
    intro: 'Place India’s classical empires in time.',
    rounds: [
      order('Order these from earliest to latest.', [
        'Maurya Empire founded',
        'Kalinga war',
        'Death of Ashoka',
        'Gupta Empire begins',
      ], 'Two great empires bracket India’s classical age.'),
      yearDial({
        prompt: 'Place Ashoka’s war against Kalinga.',
        target: 261, range: [100, 400], start: 350, tol: 5, era: 'BCE',
        reveal: 'After Kalinga (about 261 BCE), Ashoka’s edicts express remorse and promote dhamma.',
        why: 'The edicts are among the earliest deciphered texts from India.',
      }),
      pick('Which statements are true?', [
        ['Ashoka’s edicts were carved on rocks and pillars across the empire', true],
        ['Gupta-era mathematicians used a place-value system with zero', true],
        ['The caste system was identical in every region and period', false],
        ['India had no long-distance trade in this period', false],
      ], 'Classical India traded across the Indian Ocean and along the Silk Roads.'),
    ],
  },
  {
    id: 'wh-u3-3-5',
    title: 'Traditions of Belief',
    intro: 'Order the moments when traditions spread and match texts to traditions.',
    rounds: [
      order('Order these from earliest to latest.', [
        'Birth of Confucius',
        'Ashoka turns to Buddhist dhamma after Kalinga',
        'Christianity legalised in the Roman Empire',
        'The Hijra',
      ], 'Rulers and trade routes helped traditions spread.'),
      yearDial({
        prompt: 'Place the Hijra, Muhammad’s move from Mecca to Medina, which begins the Islamic calendar.',
        target: 622, range: [400, 800], start: 700, tol: 5, era: 'CE',
        reveal: 'The Hijra (622 CE) is year 1 of the Islamic calendar.',
        why: 'Calendars often count from a founding event.',
      }),
      match('Match each text with its tradition.', [
        ['The Analects', 'Confucianism'],
        ['The Dhammapada', 'Buddhism'],
        ['The Bhagavad Gita', 'Hinduism'],
        ['The Qur’an', 'Islam'],
      ], 'Each tradition has texts, practices and communities.'),
    ],
  },
  /* ---------------- Unit 4: Medieval Worlds ---------------- */
  {
    id: 'wh-u4-4-1',
    title: 'Gold and Salt in Mali',
    intro: 'Follow the Mali Empire and the trans-Saharan trade.',
    rounds: [
      order('Order these from earliest to latest.', [
        'Sundiata defeats Sosso',
        'Mansa Musa’s pilgrimage to Mecca',
        'Ibn Battuta visits Mali',
      ], 'Mali’s fame spread to the Mediterranean and the Middle East.'),
      yearDial({
        prompt: 'Place the start of Mansa Musa’s pilgrimage to Mecca.',
        target: 1324, range: [1200, 1500], start: 1450, tol: 5, era: 'CE',
        reveal: 'Mansa Musa travelled to Mecca in 1324–1326; his gifts of gold in Cairo were remembered for decades.',
        why: 'Arabic writers in Cairo are a key outside source on Mali.',
      }),
      sort('Which way did each good mostly travel across the Sahara?', ['Northward', 'Southward'], [
        ['Gold', 0],
        ['Ivory', 0],
        ['Salt', 1],
        ['Horses', 1],
      ], 'West African gold fed Mediterranean and Middle Eastern economies.'),
    ],
  },
  {
    id: 'wh-u4-4-2',
    title: 'Tang and Song',
    intro: 'Place East Asia’s medieval dynasties and their innovations.',
    rounds: [
      order('Order these from earliest to latest.', [
        'Tang dynasty begins',
        'Heian period begins in Japan',
        'Diamond Sutra printed',
        'Song dynasty begins',
      ], 'Printing spread from Tang China across East Asia.'),
      yearDial({
        prompt: 'Place the founding of the Song dynasty.',
        target: 960, range: [800, 1100], start: 1050, tol: 5, era: 'CE',
        reveal: 'The Song (960–1279) saw paper money, a commercial revolution and civil-service examinations on a large scale.',
        why: 'Many historians call Song China the world’s most advanced economy of its time.',
      }),
      match('Match each capital with its state.', [
        ['Chang’an', 'Tang China'],
        ['Hangzhou', 'Southern Song China'],
        ['Heian-kyō', 'Heian Japan'],
        ['Angkor', 'Khmer Empire'],
      ], 'Large planned capitals displayed imperial power.'),
    ],
  },
  {
    id: 'wh-u4-4-3',
    title: 'Medieval Europe and the Plague',
    intro: 'Order medieval Europe and measure the Black Death.',
    rounds: [
      order('Order these from earliest to latest.', [
        'Charlemagne crowned emperor',
        'First Crusade called',
        'Magna Carta',
        'Black Death reaches Europe',
        'Fall of Constantinople',
      ], 'Medieval Europe spans about a thousand years.'),
      dial({
        prompt: r`Suppose Europe had 75 million people and a fraction f died in the Black Death. Set f so deaths are **25 million**.`,
        label: 'f', range: [0, 0.8], step: 0.01, start: 0.6,
        value: deaths75, target: 25, tol: 2,
        readout: (f) => `deaths = ${fmt(deaths75(f), 3)} million`,
        reveal: (f) => `You chose ${f}. About one third, in line with the usual estimate for Europe as a whole.`,
        plot: plot([0, 0.8], [0, 60], 'fraction dying f', 'deaths (millions)', deaths75, [25]),
        why: 'Labour shortages after the plague raised wages and weakened serfdom in western Europe.',
      }),
      sort('Lord or peasant?', ['Lord', 'Peasant'], [
        ['Holds the manor and its court', 0],
        ['Owes military service to a king', 0],
        ['Owes labour days on the demesne', 1],
        ['Cannot leave the land without permission (if a serf)', 1],
      ], 'Feudal relations bound people through obligations.'),
    ],
  },
  {
    id: 'wh-u4-4-4',
    title: 'The House of Wisdom',
    intro: 'Place the Islamic Golden Age and solve al-Khwarizmi’s equation.',
    rounds: [
      order('Order these from earliest to latest.', [
        'The Hijra',
        'Abbasid Caliphate founded',
        'Construction of Baghdad’s Round City begins',
        'Ibn Sina completes the Canon of Medicine',
        'Mongols sack Baghdad',
      ], 'Baghdad was a world centre of learning for five centuries.'),
      dial({
        prompt: r`Al-Khwarizmi solved $x^2+6x=16$ by completing the square. Set x so the left side equals **16**.`,
        label: 'x', range: [0, 6], step: 0.1, start: 4,
        value: khwarizmi, target: 16, tol: 0.5,
        readout: (x) => `x² + 6x = ${fmt(khwarizmi(x), 3)}`,
        reveal: (x) => `You chose ${x}. (x + 3)² = 25, so x = 2.`,
        plot: plot([0, 6], [0, 72], 'x', 'x² + 6x', khwarizmi, [16]),
        why: 'The word “algebra” comes from the title of al-Khwarizmi’s book (al-jabr).',
      }),
      match('Match each scholar with a field.', [
        ['Al-Khwarizmi', 'Algebra'],
        ['Ibn Sina', 'Medicine'],
        ['Ibn al-Haytham', 'Optics'],
        ['Al-Biruni', 'Astronomy and geography'],
      ], 'Scholars worked in Arabic and Persian, building on Greek, Indian and Persian learning.'),
    ],
  },
  {
    id: 'wh-u4-4-5',
    title: 'The Mongol Century',
    intro: 'Order the rise and fall of the Mongol Empire.',
    rounds: [
      order('Order these from earliest to latest.', [
        'Temüjin proclaimed Chinggis Khan',
        'Death of Chinggis Khan',
        'Sack of Baghdad',
        'Battle of Ain Jalut',
        'Kublai completes the conquest of China',
        'Yuan dynasty falls',
      ], 'The empire expanded for half a century, then divided.'),
      yearDial({
        prompt: 'Place the Battle of Ain Jalut, where the Mamluks defeated a Mongol army.',
        target: 1260, range: [1200, 1400], start: 1350, tol: 3, era: 'CE',
        reveal: 'Ain Jalut (1260) stopped Mongol expansion into Egypt.',
        why: 'The Mongols were not invincible; distance and rivals limited them.',
      }),
      pick('Which statements are supported by evidence?', [
        ['The Mongols protected trade routes across Eurasia', true],
        ['The Mongols used experts from conquered peoples', true],
        ['The Mongol conquests caused little loss of life', false],
        ['The Mongols forced one religion on their subjects', false],
      ], 'Destruction and connection were both real.'),
    ],
  },
  {
    id: 'wh-u4-4-6',
    title: 'Routes of Exchange',
    intro: 'Match goods to routes and date the great voyages.',
    rounds: [
      order('Order these from earliest to latest.', [
        'Ibn Battuta visits Mali',
        'Zheng He’s first voyage',
        'Gutenberg’s press',
        'Fall of Constantinople',
      ], 'The century before Columbus was already highly connected.'),
      yearDial({
        prompt: 'Place the first of Zheng He’s voyages into the Indian Ocean.',
        target: 1405, range: [1300, 1500], start: 1480, tol: 3, era: 'CE',
        reveal: 'Zheng He led seven voyages between 1405 and 1433, reaching East Africa.',
        why: 'Ming China could project naval power across the Indian Ocean decades before the Portuguese.',
      }),
      match('Match each route with goods carried on it.', [
        ['Silk Roads', 'Silk, horses and paper'],
        ['Indian Ocean', 'Pepper, cotton cloth and porcelain'],
        ['Trans-Saharan', 'Gold and salt'],
        ['Baltic and North Sea', 'Timber, furs and fish'],
      ], 'Monsoon winds, camels and ships each shaped a network.'),
    ],
  },
];
