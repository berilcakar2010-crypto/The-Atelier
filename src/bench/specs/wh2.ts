import type { BenchSpec } from '../types';
import { curve, dial, fmt } from './calcKit';
import { match, order, pick, sort } from './helpers';
import { yearDial } from './wh1';

const r = String.raw;

/** Kepler's third law: period (years) of a planet a AU from the Sun. */
export const keplerT = (a: number) => a ** 1.5;
/** Deaths at sea (millions) among 12.52 million embarked when a fraction f die. */
export const seaDeaths = (f: number) => 12.521339 * f;
/** Doubling time (years) at g% growth a year. */
export const doublingYears = (g: number) => Math.log(2) / Math.log(1 + g / 100);
/** Population (billions) ten years after 7 billion, growing g% a year. */
export const pop10 = (g: number) => 7 * (1 + g / 100) ** 10;

const plot = (x: [number, number], y: [number, number], xLabel: string, yLabel: string, f: (v: number) => number, guides: number[]) => ({
  x, y, xLabel, yLabel, series: () => [curve(f, x[0], x[1])], dots: (v: number): [number, number][] => [[v, f(v)]], guides,
});

/** World History benches, units 5–8. */
export const WH_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 5: Early Modern Transformations ---------------- */
  {
    id: 'wh-u5-5-1',
    title: 'Print and Rebirth',
    intro: 'Place the Renaissance in time and match its makers.',
    rounds: [
      order('Order these from earliest to latest.', [
        'Black Death reaches Europe',
        'Gutenberg’s press',
        'Ottoman conquest of Constantinople',
        'Vesalius publishes his anatomy',
      ], 'Catastrophe, technology and migration of scholars all shaped the Renaissance.'),
      yearDial({
        prompt: 'Place Gutenberg’s development of printing with movable metal type.',
        target: 1439, range: [1300, 1600], start: 1550, tol: 3, era: 'CE',
        reveal: 'Around 1439 in Mainz. Within fifty years presses operated in many European cities.',
        why: 'Printing made identical copies cheap, so texts could be compared and corrected.',
      }),
      match('Match each figure with their work.', [
        ['Leonardo da Vinci', 'Notebooks of anatomy and machines'],
        ['Michelangelo', 'Sistine Chapel ceiling'],
        ['Christine de Pizan', 'The Book of the City of Ladies'],
        ['Albrecht Dürer', 'Woodcuts and engravings'],
      ], 'Patrons, workshops and print spread their work.'),
    ],
  },
  {
    id: 'wh-u5-5-2',
    title: 'Orbits and Laws',
    intro: 'Use Kepler’s law and order the new science.',
    rounds: [
      dial({
        prompt: r`Kepler’s third law gives a planet’s period as $T=a^{3/2}$ years for a distance a in AU. Set a so the period is **8 years**.`,
        label: 'a', unit: 'AU', range: [0.5, 10], step: 0.1, start: 9,
        value: keplerT, target: 8, tol: 0.2,
        readout: (a) => `T = ${fmt(keplerT(a), 3)} years`,
        reveal: (a) => `You chose ${a}. 4^{3/2} = 8, so a = 4 AU.`,
        plot: plot([0.5, 10], [0, 32], 'distance a (AU)', 'period T (years)', keplerT, [8]),
        why: 'Newton later showed that Kepler’s empirical rule follows from universal gravitation.',
      }),
      order('Order these from earliest to latest.', [
        'Ibn Sina’s Canon of Medicine',
        'Copernicus’ On the Revolutions',
        'Newton’s Principia',
        'Encyclopédie begins publication',
      ], 'The new science built on older traditions and fed the Enlightenment.'),
      sort('Old authority or new method?', ['Ancient authority', 'New method'], [
        ['Accepting Galen because he is Galen', 0],
        ['Earth at the centre because Aristotle said so', 0],
        ['Dissecting bodies to check anatomy', 1],
        ['Repeating an experiment and publishing the results', 1],
      ], 'Observation and experiment gained authority over texts.'),
    ],
  },
  {
    id: 'wh-u5-5-3',
    title: 'Land Empires of Asia',
    intro: 'Place the great early modern empires.',
    rounds: [
      order('Order these from earliest to latest.', [
        'Ming dynasty founded',
        'Ottomans take Constantinople',
        'Safavids take power in Iran',
        'Mughal Empire founded',
        'Tokugawa shogunate begins',
        'Qing dynasty begins',
      ], 'Asia’s empires rose within three centuries of one another.'),
      yearDial({
        prompt: 'Place the founding of the Mughal Empire after Babur’s victory at Panipat.',
        target: 1526, range: [1400, 1700], start: 1650, tol: 3, era: 'CE',
        reveal: 'Babur founded the Mughal Empire in 1526; his memoir, the Baburnama, is a remarkable source.',
        why: 'The Mughals ruled most of South Asia at their height.',
      }),
      match('Match each empire with its capital.', [
        ['Ottoman', 'Istanbul'],
        ['Safavid', 'Isfahan'],
        ['Tokugawa', 'Edo'],
        ['Ming', 'Beijing'],
      ], 'Capitals displayed imperial power in architecture.'),
    ],
  },
  {
    id: 'wh-u5-5-4',
    title: 'Atlantic Crossings',
    intro: 'Place the voyages and count the cost of the slave trade.',
    rounds: [
      order('Order these from earliest to latest.', [
        'Tenochtitlan founded',
        'Columbus reaches the Caribbean',
        'Treaty of Tordesillas',
        'Vasco da Gama sets out for India',
      ], 'Within five years Iberian ships reached the Americas and India.'),
      dial({
        prompt: r`About 12.52 million people were embarked on slave ships and about 10.70 million disembarked. Deaths at sea are $12.52f$ million when a fraction f died. Set f so deaths are about **1.82 million**.`,
        label: 'f', range: [0, 0.5], step: 0.001, start: 0.4,
        value: seaDeaths, target: 1.8187, tol: 0.05,
        readout: (f) => `deaths ≈ ${fmt(seaDeaths(f), 3)} million`,
        reveal: (f) => `You chose ${f}. About 14.5% of those embarked died during the Middle Passage, and many more died before embarkation and after arrival.`,
        plot: plot([0, 0.5], [0, 6.5], 'fraction dying f', 'deaths (millions)', seaDeaths, [1.82]),
        why: 'Estimates come from the Trans-Atlantic Slave Trade Database; each number is a person.',
      }),
      sort('Where did each originate before the Columbian Exchange?', ['The Americas', 'Afro-Eurasia'], [
        ['Maize', 0],
        ['Potatoes', 0],
        ['Horses', 1],
        ['Sugar cane', 1],
        ['Smallpox', 1],
      ], 'Crops, animals and diseases crossed in both directions.'),
    ],
  },
  {
    id: 'wh-u5-5-5',
    title: 'Ideas of Rights',
    intro: 'Order the Enlightenment and match thinkers to ideas.',
    rounds: [
      order('Order these from earliest to latest.', [
        'Newton’s Principia',
        'Locke’s Two Treatises of Government',
        'Montesquieu’s Spirit of the Laws',
        'Rousseau’s Social Contract',
        'Wollstonecraft’s Vindication of the Rights of Woman',
      ], 'Ideas built on and argued with each other over a century.'),
      yearDial({
        prompt: 'Place Rousseau’s The Social Contract.',
        target: 1762, range: [1650, 1800], start: 1700, tol: 3, era: 'CE',
        reveal: 'Published in 1762, it argued that sovereignty belongs to the people’s general will.',
        why: 'French revolutionaries quoted Rousseau a generation later.',
      }),
      match('Match each thinker with an idea.', [
        ['Locke', 'Government by consent to protect natural rights'],
        ['Montesquieu', 'Separation of powers'],
        ['Rousseau', 'The general will'],
        ['Wollstonecraft', 'Education and rights for women'],
      ], 'Enlightenment thinkers disagreed as much as they agreed.'),
    ],
  },
  /* ---------------- Unit 6: Revolutions and Empires ---------------- */
  {
    id: 'wh-u6-6-1',
    title: 'Compound Growth',
    intro: 'See why 2% a year is revolutionary, and order industrial milestones.',
    rounds: [
      dial({
        prompt: r`An economy growing g% a year doubles in $\ln 2/\ln(1+g/100)$ years. Set g so it doubles in **35 years**.`,
        label: 'g', unit: '% a year', range: [0.2, 5], step: 0.05, start: 4,
        value: doublingYears, target: 35, tol: 1,
        readout: (g) => `doubling time = ${fmt(doublingYears(g), 3)} years`,
        reveal: (g) => `You chose ${g}%. About 2% a year doubles output in 35 years, twice in one lifetime.`,
        plot: plot([0.2, 5], [0, 120], 'growth g (% a year)', 'doubling time (years)', doublingYears, [35]),
        why: 'Before industrialisation, growth per person was close to zero for centuries.',
      }),
      order('Order these from earliest to latest.', [
        'Stockton and Darlington Railway opens',
        'First Opium War begins',
        'Suez Canal opens',
        'Wright brothers’ powered flight',
      ], 'Transport revolutions shrank the world.'),
      sort('Cause or consequence of industrialisation?', ['Cause', 'Consequence'], [
        ['Accessible coal deposits', 0],
        ['Raw cotton from slave plantations', 0],
        ['Rapid urbanisation', 1],
        ['Factory child labour laws', 1],
      ], 'Some factors made industry possible; others were its results.'),
    ],
  },
  {
    id: 'wh-u6-6-2',
    title: 'The Age of Revolutions',
    intro: 'Order the Atlantic revolutions and match their documents.',
    rounds: [
      order('Order these from earliest to latest.', [
        'US Declaration of Independence',
        'Storming of the Bastille',
        'Haiti declares independence',
        'Battle of Waterloo',
        'Mexico becomes independent',
        'Revolutions across Europe',
      ], 'Each revolution shaped the next.'),
      yearDial({
        prompt: 'Place Haiti’s declaration of independence.',
        target: 1804, range: [1750, 1850], start: 1840, tol: 2, era: 'CE',
        reveal: 'On 1 January 1804 Haiti became the first independent state founded by formerly enslaved people.',
        why: 'The Haitian Revolution abolished slavery and colonial rule together.',
      }),
      match('Match each document with its revolution.', [
        ['Declaration of Independence', 'American'],
        ['Declaration of the Rights of Man and of the Citizen', 'French'],
        ['Act of Independence signed by Dessalines', 'Haitian'],
        ['Cahiers de doléances', 'French (lists of grievances)'],
      ], 'Declarations claimed universal principles in specific situations.'),
    ],
  },
  {
    id: 'wh-u6-6-3',
    title: 'The Scramble',
    intro: 'Order nineteenth-century imperialism and classify forms of rule.',
    rounds: [
      order('Order these from earliest to latest.', [
        'First Opium War begins',
        'Indian rebellion',
        'Meiji Restoration',
        'Suez Canal opens',
        'Berlin Conference opens',
        'Battle of Adwa',
      ], 'Empire accelerated after 1870.'),
      yearDial({
        prompt: 'Place the opening of the Berlin Conference on Africa.',
        target: 1884, range: [1800, 1950], start: 1830, tol: 2, era: 'CE',
        reveal: 'The conference met in 1884–1885; no African ruler was invited.',
        why: 'Borders agreed in Europe still shape African states.',
      }),
      sort('Which form of imperial control is each?', ['Direct rule', 'Indirect rule', 'Informal empire'], [
        ['European officials run a colony’s districts', 0],
        ['A colonial governor appoints European magistrates', 0],
        ['Colonial rule through existing emirs and chiefs', 1],
        ['Princes keep their states under British oversight', 1],
        ['Treaty ports and foreign control of customs in a still-sovereign state', 2],
        ['Debt commissions controlling a government’s finances', 2],
      ], 'Empire ranged from annexation to influence.'),
    ],
  },
  /* ---------------- Unit 7: The World Wars ---------------- */
  {
    id: 'wh-u7-7-1',
    title: 'The Great War',
    intro: 'Order the First World War and its aftermath.',
    rounds: [
      order('Order these from earliest to latest.', [
        'Assassination in Sarajevo',
        'Russian Revolution',
        'Armistice',
        'Treaty of Versailles signed',
      ], 'The war ended empires and began revolutions.'),
      yearDial({
        prompt: 'Place the Treaty of Versailles.',
        target: 1919, range: [1890, 1950], start: 1940, tol: 1, era: 'CE',
        reveal: 'It was signed on 28 June 1919, five years to the day after Sarajevo.',
        why: 'Its terms and its “war guilt” clause shaped interwar politics.',
      }),
      pick('Which statements are true?', [
        ['Soldiers from India, Africa and Australasia fought in the war', true],
        ['Four empires collapsed during or after the war', true],
        ['The war was fought only in western Europe', false],
        ['The Armistice ended all fighting everywhere in 1918', false],
      ], 'It was a world war in fighters and consequences.'),
    ],
  },
  {
    id: 'wh-u7-7-2',
    title: 'A Global War',
    intro: 'Order the Second World War across Asia and Europe.',
    rounds: [
      order('Order these from earliest to latest.', [
        'Wall Street crash',
        'Full-scale war between Japan and China',
        'Germany invades Poland',
        'Attack on Pearl Harbor',
        'Battle of Stalingrad ends',
        'Normandy landings',
        'United Nations founded',
      ], 'The war began in Asia before Europe and ended in both in 1945.'),
      yearDial({
        prompt: 'Place Japan’s attack on Pearl Harbor.',
        target: 1941, range: [1920, 1960], start: 1950, tol: 1, era: 'CE',
        reveal: 'On 7 December 1941; the United States entered the war.',
        why: 'From then on the European and Asian wars were one global conflict.',
      }),
      pick('Which statements are supported by evidence?', [
        ['Civilian deaths exceeded military deaths', true],
        ['The Soviet Union suffered the largest losses', true],
        ['The Holocaust is poorly documented', false],
        ['China entered the war only in 1941', false],
      ], 'The war was fought, and suffered, unevenly.'),
    ],
  },
  /* ---------------- Unit 8: The Contemporary World ---------------- */
  {
    id: 'wh-u8-8-1',
    title: 'Two Blocs',
    intro: 'Order the Cold War and match its vocabulary.',
    rounds: [
      order('Order these from earliest to latest.', [
        'Truman Doctrine',
        'NATO formed',
        'Korean War begins',
        'Fall of Saigon',
        'Soviet Union dissolved',
      ], 'The Cold War lasted about four and a half decades.'),
      yearDial({
        prompt: 'Place the formal dissolution of the Soviet Union.',
        target: 1991, range: [1945, 2010], start: 1960, tol: 1, era: 'CE',
        reveal: 'On 26 December 1991 the Soviet Union was dissolved into its republics.',
        why: 'The Cold War ended without a war between the superpowers.',
      }),
      match('Match each term with its meaning.', [
        ['Containment', 'Preventing the spread of communism'],
        ['Proxy war', 'Great powers back opposing sides in someone else’s war'],
        ['Deterrence', 'Preventing attack by threatening retaliation'],
        ['Non-alignment', 'Joining neither bloc'],
      ], 'Cold War vocabulary still frames international politics.'),
    ],
  },
  {
    id: 'wh-u8-8-2',
    title: 'The End of Empires',
    intro: 'Place decolonisation in the long history of empire.',
    rounds: [
      order('Order these from earliest to latest.', [
        'Haiti independent',
        'Berlin Conference',
        'India and Pakistan independent',
        'Algeria independent',
      ], 'Colonial rule in Africa lasted within a single lifetime.'),
      yearDial({
        prompt: 'Place the independence of India and Pakistan.',
        target: 1947, range: [1900, 2000], start: 1980, tol: 1, era: 'CE',
        reveal: 'In August 1947, with a partition that displaced millions.',
        why: 'South Asian independence inspired movements across Asia and Africa.',
      }),
      sort('Which describes each path to independence best?', ['Mainly armed struggle', 'Mainly mass movement and negotiation'], [
        ['Algeria from France', 0],
        ['Vietnam from France', 0],
        ['India from Britain', 1],
        ['Ghana from Britain', 1],
      ], 'Most cases mixed protest, negotiation and sometimes violence.'),
    ],
  },
  {
    id: 'wh-u8-8-3',
    title: 'A Connected World',
    intro: 'Project population and order recent global history.',
    rounds: [
      dial({
        prompt: r`World population was 7 billion in 2011. After ten years at g% a year it is $7(1+g/100)^{10}$ billion. Set g so it reaches **7.73 billion**.`,
        label: 'g', unit: '% a year', range: [0, 3], step: 0.05, start: 2.5,
        value: pop10, target: 7.73, tol: 0.05,
        readout: (g) => `population = ${fmt(pop10(g), 3)} billion`,
        reveal: (g) => `You chose ${g}%. About 1% a year. Real growth has been slowing as birth rates fall.`,
        plot: plot([0, 3], [6.5, 9.5], 'growth g (% a year)', 'billions after 10 years', pop10, [7.73]),
        why: 'Constant-rate projections are a first approximation; demographers model births and deaths by age.',
      }),
      order('Order these from earliest to latest.', [
        'Soviet Union dissolved',
        'China joins the WTO',
        'Global financial crisis',
        'World population reaches 7 billion',
      ], 'Globalisation accelerated after the Cold War.'),
      pick('Which statements are true?', [
        ['Global connections existed for centuries before the 1990s', true],
        ['Extreme poverty fell mostly because of growth in Asia', true],
        ['Globalisation has affected all groups in the same way', false],
        ['Digital sources make the recent past easy to write', false],
      ], 'Globalisation has winners, losers and a long history.'),
    ],
  },
];
