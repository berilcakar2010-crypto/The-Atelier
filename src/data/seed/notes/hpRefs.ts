import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Section-level sources for every History of Philosophy topic.
 * - Stanford Encyclopedia of Philosophy (SEP): each topic names the SEP
 *   entries that cover it, cited by title with the entry's address. Every
 *   title and address was confirmed on 2026-12-03; where only an archived
 *   edition surfaced, that edition is linked. No text is copied.
 * - The pages against which every date in a numeric answer was checked on
 *   2026-12-03 (cited by title; no text is copied). Dates shared with the
 *   World History course were checked there and are listed in
 *   docs/verification/history_of_philosophy_check.py.
 * All wording in the course is original.
 */

const SEP_AUTHOR = 'Stanford Encyclopedia of Philosophy, E. N. Zalta and U. Nodelman (eds.)';
const slug = (t: string) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const SEP = 'https://plato.stanford.edu/';
/** A SEP entry whose title and address were confirmed on 2026-12-03 (table of contents or the entry's own page title). */
const S = (title: string, path: string): Reference => ({ id: `ref-hp-sep-${slug(title)}`, title: `${title} (SEP entry)`, author: SEP_AUTHOR, url: SEP + path, note: 'Cited by entry title; no text is copied.' });

const W = (page: string, title: string): Reference => ({ id: `ref-hp-wp-${slug(title)}`, title: `${title} (Wikipedia)`, author: 'Wikipedia contributors (CC BY-SA 4.0; used to check dates)', url: `https://en.wikipedia.org/wiki/${page}` });

const WEST = W('Timeline_of_Western_philosophers', 'Timeline of Western philosophers');
const EAST = W('Timeline_of_Eastern_philosophers', 'Timeline of Eastern philosophers');
const ISLAM = W('Islamic_philosophy', 'Islamic philosophy');
const ENL = W('Age_of_Enlightenment', 'Age of Enlightenment');
const FR = W('Timeline_of_French_history', 'Timeline of French history');
const MA = W('Middle_Ages', 'Middle Ages');
const TMA = W('Timeline_of_the_Middle_Ages', 'Timeline of the Middle Ages');
const C19 = W('19th_century', '19th century');
const K20 = W('Key_events_of_the_20th_century', 'Key events of the 20th century');
const SEP_INDIA: Reference = { id: 'ref-hp-sep-language-india-chronology', title: 'Classical Indian Philosophy of Language, chronology (SEP entry)', author: SEP_AUTHOR, url: SEP + 'entries/language-india/chronology.html', note: 'Used to check dates; no text is copied.' };

const E = (path: string) => `entries/${path}/`;
const MAP: Record<string, Reference[]> = {
  'hp-u1-1-1': [S('Presocratic Philosophy', E('presocratics')), S('Pythagoras', E('pythagoras')), S('Heraclitus', E('heraclitus')), WEST],
  'hp-u1-1-2': [S('Socrates', E('socrates')), S('Protagoras', E('protagoras')), S('The Sophists', E('sophists')), WEST],
  'hp-u1-1-3': [S('Plato', E('plato')), S('Ancient Political Philosophy', E('ancient-political')), S('Ancient Theories of Soul', E('ancient-soul')), WEST],
  'hp-u1-1-4': [S('Aristotle', E('aristotle')), S('Aristotle’s Logic', E('aristotle-logic')), S('Aristotle’s Ethics', E('aristotle-ethics')), WEST],
  'hp-u1-1-5': [S('Epicurus', 'archives/spr2005/entries/epicurus/'), S('Stoicism', 'archives/spr2014/entries/stoicism/'), S('Ancient Skepticism', E('skepticism-ancient')), S('Ancient Ethical Theory', E('ethics-ancient')), WEST],
  'hp-u2-2-1': [S('Naturalism in Classical Indian Philosophy', E('naturalism-india')), S('Personhood in Classical Indian Philosophy', E('personhood-india')), EAST, SEP_INDIA],
  'hp-u2-2-2': [S('Buddha', E('buddha')), S('Nāgārjuna', E('nagarjuna')), S('Abhidharma', E('abhidharma')), EAST],
  'hp-u2-2-3': [S('Jaina Philosophy', 'archives/fall2025/entries/jaina-philosophy/'), EAST],
  'hp-u2-2-4': [S('Epistemology in Classical Indian Philosophy', E('epistemology-india')), S('Analytic Philosophy in Early Modern India', E('early-modern-india')), EAST, SEP_INDIA],
  'hp-u2-2-5': [S('Śaṅkara', E('shankara')), S('Concepts of God', 'archives/fall2019/entries/concepts-god/'), S('Mysticism', E('mysticism')), EAST],
  'hp-u3-3-1': [S('Confucius', E('confucius')), S('Mencius', E('mencius')), S('Xunzi', E('xunzi')), EAST],
  'hp-u3-3-2': [S('Laozi', E('laozi')), S('Zhuangzi', E('zhuangzi')), S('Daoism', E('daoism')), EAST],
  'hp-u3-3-3': [S('Mohism', E('mohism')), S('Legalism in Chinese Philosophy', E('chinese-legalism')), EAST],
  'hp-u3-3-4': [S('Zhu Xi', E('zhu-xi')), S('Wang Yangming', E('wang-yangming')), S('Song-Ming Confucianism', E('song-ming-confucianism')), EAST],
  'hp-u4-4-1': [S('al-Kindi', E('al-kindi')), S('al-Farabi', E('al-farabi')), S('Arabic and Islamic Philosophy of Language and Logic', E('arabic-islamic-language')), ISLAM, WEST],
  'hp-u4-4-2': [S('Ibn Sina [Avicenna]', E('ibn-sina')), ISLAM, TMA],
  'hp-u4-4-3': [S('al-Ghazali', E('al-ghazali')), ISLAM, WEST],
  'hp-u4-4-4': [S('Ibn Rushd [Averroes]', E('ibn-rushd')), S('Medieval Political Philosophy', E('medieval-political')), ISLAM, WEST],
  'hp-u4-4-5': [S('Medieval Political Philosophy', E('medieval-political')), ISLAM, WEST],
  'hp-u5-5-1': [S('Augustine of Hippo', E('augustine')), WEST, MA],
  'hp-u5-5-2': [S('Boethius, Anicius Manlius Severinus', E('boethius')), S('The Medieval Problem of Universals', E('universals-medieval')), WEST, MA],
  'hp-u5-5-3': [S('Anselm of Canterbury', E('anselm')), S('Descartes’ Ontological Argument', E('descartes-ontological')), WEST],
  'hp-u5-5-4': [S('Thomas Aquinas', E('aquinas')), S('Aquinas’ Moral, Political, and Legal Philosophy', E('aquinas-moral-political')), S('Doctrine of Double Effect', E('double-effect')), WEST, ISLAM],
  'hp-u5-5-5': [S('William of Ockham', E('ockham')), S('The Medieval Problem of Universals', E('universals-medieval')), WEST, TMA],
  'hp-u6-6-1': [S('René Descartes', E('descartes')), S('Descartes’ Epistemology', E('descartes-epistemology')), WEST],
  'hp-u6-6-2': [S('Baruch Spinoza', E('spinoza')), S('Gottfried Wilhelm Leibniz', E('leibniz')), S('Principle of Sufficient Reason', E('sufficient-reason')), WEST],
  'hp-u6-6-3': [S('John Locke', E('locke')), S('George Berkeley', E('berkeley')), S('David Hume', E('hume')), S('The Problem of Induction', E('induction-problem')), WEST, ENL],
  'hp-u6-6-4': [S('Rationalism vs. Empiricism', E('rationalism-empiricism')), S('The Historical Controversies Surrounding Innateness', E('innateness-history')), S('Early Modern Rationalism', E('rationalism-early-modern')), S('Bayes’ Theorem', E('bayes-theorem')), WEST],
  'hp-u7-7-1': [S('Contractarianism', E('contractarianism')), S('Hobbes’s Moral and Political Philosophy', 'archives/fall2003/entries/hobbes-moral/'), S('Prisoner’s Dilemma', E('prisoner-dilemma')), WEST, ENL],
  'hp-u7-7-2': [S('Jean Jacques Rousseau', E('rousseau')), S('Game Theory and Ethics', E('game-ethics')), WEST, ENL, FR],
  'hp-u7-7-3': [S('Immanuel Kant', E('kant')), S('Enlightenment', E('enlightenment')), WEST],
  'hp-u7-7-4': [S('Mary Wollstonecraft', 'archives/fall2024/entries/wollstonecraft/'), WEST, ENL, FR],
  'hp-u8-8-1': [S('Johann Gottlieb Fichte', E('johann-fichte')), S('Friedrich Wilhelm Joseph von Schelling', E('schelling')), WEST],
  'hp-u8-8-2': [S('Georg Wilhelm Friedrich Hegel', E('hegel')), WEST, FR],
  'hp-u8-8-3': [S('Arthur Schopenhauer', 'archives/sum2003/entries/schopenhauer/'), WEST],
  'hp-u8-8-4': [S('Karl Marx', E('marx')), S('Alienation', E('alienation')), WEST],
  'hp-u9-9-1': [S('Søren Kierkegaard', E('kierkegaard')), S('Existentialism', E('existentialism')), WEST],
  'hp-u9-9-2': [S('Nietzsche’s Life and Works', 'archives/spr2026/entries/nietzsche-life-works/'), S('Existentialism', E('existentialism')), WEST],
  'hp-u9-9-3': [S('Jean-Paul Sartre', 'archives/spr2022/entries/sartre/'), S('Simone de Beauvoir', E('beauvoir')), WEST],
  'hp-u9-9-4': [S('Albert Camus', E('camus')), S('Existentialism', E('existentialism')), WEST, FR],
  'hp-u10-10-1': [S('Edmund Husserl', E('husserl')), S('Phenomenology', E('phenomenology')), WEST],
  'hp-u10-10-2': [S('Martin Heidegger', E('heidegger')), S('Phenomenology', E('phenomenology')), WEST, K20],
  'hp-u10-10-3': [S('Maurice Merleau-Ponty', 'archives/fall2010/entries/merleau-ponty/'), S('Phenomenology', E('phenomenology')), WEST],
  'hp-u11-11-1': [S('Gottlob Frege', E('frege')), S('Bertrand Russell', E('russell')), S('Russell’s Paradox', E('russell-paradox')), S('Frege’s Logic', E('frege-logic')), WEST],
  'hp-u11-11-2': [S('Ludwig Wittgenstein', E('wittgenstein')), WEST],
  'hp-u11-11-3': [S('Vienna Circle', E('vienna-circle')), S('Rudolf Carnap', E('carnap')), WEST],
  'hp-u11-11-4': [S('Willard Van Orman Quine', E('quine')), S('John Langshaw Austin', E('austin-jl')), S('Speech Acts', E('speech-acts')), WEST],
  'hp-u12-12-1': [S('Functionalism', E('functionalism')), S('The Chinese Room Argument', E('chinese-room')), S('Qualia: The Knowledge Argument', E('qualia-knowledge')), WEST],
  'hp-u12-12-2': [S('Feminist Philosophy', E('feminist-philosophy')), S('Feminist Epistemology and Philosophy of Science', 'archives/win2009/entries/feminism-epistemology/'), S('Simone de Beauvoir', E('beauvoir')), WEST, ENL],
  'hp-u12-12-3': [S('Frantz Fanon', E('frantz-fanon')), S('African Sage Philosophy', E('african-sage')), S('W.E.B. Du Bois', E('dubois')), WEST, FR, C19],
  'hp-u12-12-4': [S('Original Position', E('original-position')), S('International Distributive Justice', E('international-justice')), S('Doctrine of Double Effect', E('double-effect'))],
};

/** Every distinct reference used by the course (for the checker and tests). */
export const HP_ALL_REFS: Reference[] = [...new Map(Object.values(MAP).flat().map((r) => [r.id, r])).values()];

export function hpTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  return row;
}

/** Attaches the section-level sources to each spec. */
export const withHpRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? hpTopicRefs(s.id) }));
