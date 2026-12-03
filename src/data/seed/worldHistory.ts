import type { CourseSpec } from '../build';

/**
 * World History: a chronological, interdisciplinary and non-Eurocentric
 * history of humanity in 33 periods, brought to the full standard (lesson,
 * guided steps, six questions and a lab game per period).
 *
 * Every period is studied through the same nine lenses: regional context,
 * political systems, economic structures, social organisation, science and
 * technology, culture and art, primary sources, historical debates and
 * multiple perspectives. Section-level sources are OpenStax World History
 * Volumes 1 and 2 (CC BY-NC-SA 4.0, cited by title only); key dates are checked by
 * docs/verification/world_history_check.py. Wording is original.
 * Verification: docs/verification/world-history.md.
 */
const T = (code: string, title: string, minutes = 50) => ({ t: `${code}|${title}`, minutes });

export const worldHistory: CourseSpec = {
  subject: {
    id: 'wh',
    name: 'World History',
    shortName: 'World History',
    description: 'A chronological, interdisciplinary and non-Eurocentric history of humanity in 33 periods, each read through politics, economy, society, science, culture, sources, debates and perspectives.',
    level: 'AP / first-year university',
    category: 'Humanities',
    objectives: [
      'Place the major periods, states and movements of world history in time and space, and reason with dates and chronology.',
      'Explain how political systems, economic structures and social organisation shaped one another in each period.',
      'Trace the movement of people, goods, technologies, diseases and ideas across regions.',
      'Read a primary source for its author, purpose, audience and context, and corroborate it with others.',
      'Explain why historians disagree, and weigh interpretations against evidence.',
      'Describe a period from more than one standpoint, including those of people outside elites and outside Europe.',
    ],
    scope: 'Eight units and 33 periods: the deep past; the first civilisations; classical worlds; medieval worlds; early modern transformations; revolutions and empires; the world wars; the contemporary world.',
    priorKnowledge: 'None beyond secondary-school reading. Some topics use simple arithmetic with dates and rates.',
    targetProficiency: 'Ready for AP World History or a first-year university survey, and for specialised courses on any period.',
    weeklyHours: 4,
    emblem: 'book',
    provenance: 'scope-reference',
    catalog: { facultyId: 'hum', departmentId: 'hum-hist', courseId: 'world-history', levels: ['intermediate', 'undergraduate', 'advanced-undergraduate'] },
    references: [
      { id: 'wh-ref-os1', title: 'World History Volume 1, to 1500', author: 'OpenStax (A. Kordas, R. J. Lynch, B. Nelson, J. Tatlock)', url: 'https://openstax.org/books/world-history-volume-1/pages/1-introduction', note: 'CC BY-NC-SA 4.0. Cited by chapter and section title only; no text is copied.' },
      { id: 'wh-ref-os2', title: 'World History Volume 2, from 1400', author: 'OpenStax (A. Kordas, R. J. Lynch, B. Nelson, J. Tatlock)', url: 'https://openstax.org/books/world-history-volume-2/pages/1-introduction', note: 'CC BY-NC-SA 4.0. Cited by chapter and section title only; no text is copied.' },
    ],
  },
  courseId: 'wh-c',
  courseTitle: 'World History',
  courseSummary: 'Thirty-three periods from human origins to the present, each through nine lenses.',
  units: [
    {
      id: 'wh-u1', code: '1', title: 'Deep Past',
      summary: 'Human evolution, migration out of Africa, the Neolithic and the first farming societies.',
      rationale: 'Almost all of the human story happened before writing; it sets the conditions for everything after.',
      objectives: ['Outline human evolution and how it is dated.', 'Trace the dispersal of Homo sapiens and the evidence for it.', 'Explain where and why farming began, and what it changed.'],
      terms: ['hominin', 'Palaeolithic', 'radiocarbon dating', 'domestication', 'Neolithic', 'sedentism'],
      topics: [T('1.1', 'Human Evolution and Prehistory'), T('1.2', 'Early Human Migration'), T('1.3', 'Neolithic Transformations'), T('1.4', 'Early Agricultural Societies')],
    },
    {
      id: 'wh-u2', code: '2', title: 'First Civilisations', prereqs: ['wh-u1'],
      summary: 'Cities, states and writing in Mesopotamia, Egypt, the Indus valley, China and Africa.',
      rationale: 'The first states invented the institutions, writing systems and inequalities that later societies inherited.',
      objectives: ['Define civilisation and test the definition against several cases.', 'Compare early states’ politics, economies and religions.', 'Read early written sources such as law codes and inscriptions critically.'],
      terms: ['city-state', 'cuneiform', 'pharaoh', 'Mandate of Heaven', 'bronze', 'tribute'],
      topics: [T('2.1', 'Mesopotamia'), T('2.2', 'Ancient Egypt'), T('2.3', 'Indus Valley'), T('2.4', 'Early Chinese Civilizations'), T('2.5', 'Ancient Africa')],
    },
    {
      id: 'wh-u3', code: '3', title: 'Classical Worlds', prereqs: ['wh-u2'],
      summary: 'Greece, Rome, the Americas, India and the great religious and philosophical traditions.',
      rationale: 'Classical societies built the empires, philosophies and religions that still frame much of the world.',
      objectives: ['Compare classical empires and how they held power.', 'Explain the spread of religions and philosophies along routes of trade and conquest.', 'Weigh the voices that classical sources leave out.'],
      terms: ['polis', 'republic', 'empire', 'dharma', 'Silk Roads', 'syncretism'],
      topics: [T('3.1', 'Ancient Greece'), T('3.2', 'Roman Civilization'), T('3.3', 'Ancient Americas'), T('3.4', 'Classical Indian Civilizations'), T('3.5', 'Major Religious and Philosophical Traditions')],
    },
    {
      id: 'wh-u4', code: '4', title: 'Medieval Worlds', prereqs: ['wh-u3'],
      summary: 'Africa, Asia, Europe, the Islamic world, the Mongols and the trade networks that linked them.',
      rationale: 'Between about 500 and 1450 the Afro-Eurasian world became connected as never before.',
      objectives: ['Compare medieval states across Afro-Eurasia.', 'Explain how trade networks moved goods, people, ideas and disease.', 'Assess the Mongol Empire’s effects on Eurasia.'],
      terms: ['caliphate', 'feudalism', 'trans-Saharan trade', 'Indian Ocean monsoon', 'Pax Mongolica', 'Black Death'],
      topics: [T('4.1', 'Medieval Africa'), T('4.2', 'Medieval Asia'), T('4.3', 'Medieval Europe'), T('4.4', 'Islamic Golden Age'), T('4.5', 'Mongol Empire'), T('4.6', 'Global Trade Networks')],
    },
    {
      id: 'wh-u5', code: '5', title: 'Early Modern Transformations', prereqs: ['wh-u4'],
      summary: 'Renaissance, Scientific Revolution, gunpowder empires, colonialism and the Enlightenment.',
      rationale: 'From about 1400 to 1800 the world’s regions were bound together by oceans, empires and new ideas.',
      objectives: ['Explain the Renaissance and Scientific Revolution in a global context.', 'Compare land-based and maritime empires.', 'Assess the Columbian Exchange and the Atlantic slave trade.', 'Explain Enlightenment ideas and their limits.'],
      terms: ['humanism', 'heliocentrism', 'gunpowder empire', 'Columbian Exchange', 'Middle Passage', 'Enlightenment'],
      topics: [T('5.1', 'Renaissance'), T('5.2', 'Scientific Revolution'), T('5.3', 'Early Modern Empires'), T('5.4', 'Colonialism'), T('5.5', 'Enlightenment')],
    },
    {
      id: 'wh-u6', code: '6', title: 'Revolutions and Empires', prereqs: ['wh-u5'],
      summary: 'Industrialisation, political revolutions and the new imperialism.',
      rationale: 'The long nineteenth century created the industrial, national and imperial world of today.',
      objectives: ['Explain why industrialisation began where and when it did, and its social effects.', 'Compare the American, French, Haitian and Latin American revolutions.', 'Analyse the motives, methods and consequences of nineteenth-century imperialism.'],
      terms: ['steam power', 'factory system', 'popular sovereignty', 'nationalism', 'Scramble for Africa', 'settler colonialism'],
      topics: [T('6.1', 'Industrial Revolution'), T('6.2', 'Modern Political Revolutions'), T('6.3', 'Imperialism')],
    },
    {
      id: 'wh-u7', code: '7', title: 'The World Wars', prereqs: ['wh-u6'],
      summary: 'The First and Second World Wars as global events.',
      rationale: 'Two world wars remade states, borders, economies and ideas about human rights.',
      objectives: ['Explain the causes and global course of the First World War.', 'Explain the rise of fascism, the Second World War and the Holocaust.', 'Assess the wars’ consequences across continents.'],
      terms: ['alliance system', 'total war', 'mandate', 'fascism', 'Holocaust', 'United Nations'],
      topics: [T('7.1', 'World War I', 55), T('7.2', 'World War II', 55)],
    },
    {
      id: 'wh-u8', code: '8', title: 'The Contemporary World', prereqs: ['wh-u7'],
      summary: 'The Cold War, decolonisation and global history since 1991.',
      rationale: 'The present grew out of superpower rivalry, the end of empires and accelerating globalisation.',
      objectives: ['Explain the Cold War as a global conflict.', 'Compare paths to independence in Asia and Africa.', 'Analyse globalisation, inequality and environmental change since 1991.'],
      terms: ['containment', 'non-alignment', 'decolonisation', 'apartheid', 'globalisation', 'Anthropocene'],
      topics: [T('8.1', 'Cold War', 55), T('8.2', 'Decolonization', 55), T('8.3', 'Contemporary Global History', 55)],
    },
  ],
};
