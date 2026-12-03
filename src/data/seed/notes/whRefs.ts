import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Section-level sources for every World History topic.
 * - OpenStax World History Volumes 1 and 2 (CC BY-NC-SA 4.0). They are cited
 *   by volume and by the Chapter 1 section titles that were read on
 *   2026-12-03; no text is copied. The books' later chapter titles could not
 *   be read and are not cited (see docs/verification/world-history.md).
 * - The Wikipedia pages against which every date in a numeric answer was
 *   checked on 2026-12-03 (cited by title; no text is copied).
 * All wording in the course is original.
 */

const OS_NOTE = 'CC BY-NC-SA 4.0. Cited by title only; no text is copied.';
const OS1: Reference = { id: 'ref-wh-os1', title: 'World History Volume 1, to 1500', author: 'OpenStax (A. Kordas, R. J. Lynch, B. Nelson, J. Tatlock)', url: 'https://openstax.org/books/world-history-volume-1/pages/1-introduction', note: OS_NOTE };
const OS2: Reference = { id: 'ref-wh-os2', title: 'World History Volume 2, from 1400', author: 'OpenStax (A. Kordas, R. J. Lynch, B. Nelson, J. Tatlock)', url: 'https://openstax.org/books/world-history-volume-2/pages/1-introduction', note: OS_NOTE };
const OS_SOURCES: Reference = { id: 'ref-wh-os-sources', title: 'World History, section 1.2 “Primary Sources” and 1.3 “Causation and Interpretation in History”', author: 'OpenStax (both volumes)', url: 'https://openstax.org/books/world-history-volume-1/pages/1-introduction', note: OS_NOTE };

const W = (slug: string, title: string): Reference => ({ id: `ref-wh-wp-${slug.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-+$/, '')}`, title: `${title} (Wikipedia)`, author: 'Wikipedia contributors (CC BY-SA 4.0; used to check dates)', url: `https://en.wikipedia.org/wiki/${slug}` });

const HUMAN_HISTORY = W('Human_history', 'Human history');
const HUMAN_TIMELINE = W('Human_timeline', 'Human timeline');
const PREHISTORY = W('Timeline_of_prehistory', 'Timeline of prehistory');
const ANCIENT_TL = W('Timeline_of_ancient_history', 'Timeline of ancient history');
const ANCIENT = W('Ancient_history', 'Ancient history');
const MIDEAST = W('Timeline_of_Middle_Eastern_history', 'Timeline of Middle Eastern history');
const GREECE = W('Timeline_of_ancient_Greece', 'Timeline of ancient Greece');
const MIDDLE_AGES_TL = W('Timeline_of_the_Middle_Ages', 'Timeline of the Middle Ages');
const MIDDLE_AGES = W('Middle_Ages', 'Middle Ages');
const MALI = W('Mali_Empire', 'Mali Empire');
const BAGHDAD = W('Timeline_of_Baghdad', 'Timeline of Baghdad');
const CHINA = W('Timeline_of_Chinese_history', 'Timeline of Chinese history');
const INVENTIONS = W('Timeline_of_historic_inventions', 'Timeline of historic inventions');
const EARLY_MODERN = W('Early_modern_period', 'Early modern period');
const GEOPOLITICAL = W('Timeline_of_geopolitical_changes_(1500%E2%80%931899)', 'Timeline of geopolitical changes (1500–1899)');
const SLAVE_TRADE = W('Atlantic_slave_trade', 'Atlantic slave trade');
const ENLIGHTENMENT = W('Age_of_Enlightenment', 'Age of Enlightenment');
const C19 = W('19th_century', '19th century');
const FRANCE = W('Timeline_of_French_history', 'Timeline of French history');
const C20 = W('Timeline_of_the_20th_century', 'Timeline of the 20th century');
const KEY20 = W('Key_events_of_the_20th_century', 'Key events of the 20th century');
const C21 = W('Timeline_of_the_21st_century', 'Timeline of the 21st century');

const V1 = [OS1, OS_SOURCES];
const V2 = [OS2, OS_SOURCES];

const MAP: Record<string, Reference[]> = {
  'wh-u1-1-1': [...V1, HUMAN_TIMELINE, PREHISTORY, HUMAN_HISTORY],
  'wh-u1-1-2': [...V1, PREHISTORY, HUMAN_HISTORY],
  'wh-u1-1-3': [...V1, PREHISTORY, ANCIENT_TL, HUMAN_HISTORY],
  'wh-u1-1-4': [...V1, PREHISTORY, ANCIENT_TL],
  'wh-u2-2-1': [...V1, ANCIENT_TL, MIDEAST],
  'wh-u2-2-2': [...V1, ANCIENT_TL, MIDEAST],
  'wh-u2-2-3': [...V1, ANCIENT_TL, ANCIENT],
  'wh-u2-2-4': [...V1, ANCIENT_TL, CHINA],
  'wh-u2-2-5': [...V1, ANCIENT_TL, ANCIENT],
  'wh-u3-3-1': [...V1, GREECE, ANCIENT_TL],
  'wh-u3-3-2': [...V1, ANCIENT_TL, MIDDLE_AGES_TL],
  'wh-u3-3-3': [...V1, ANCIENT_TL, HUMAN_HISTORY],
  'wh-u3-3-4': [...V1, ANCIENT_TL, ANCIENT],
  'wh-u3-3-5': [...V1, ANCIENT_TL, MIDEAST],
  'wh-u4-4-1': [...V1, MALI, MIDDLE_AGES_TL],
  'wh-u4-4-2': [...V1, CHINA, MIDDLE_AGES_TL, INVENTIONS],
  'wh-u4-4-3': [...V1, MIDDLE_AGES, MIDDLE_AGES_TL],
  'wh-u4-4-4': [...V1, BAGHDAD, MIDEAST, MIDDLE_AGES_TL],
  'wh-u4-4-5': [...V1, CHINA, MIDDLE_AGES_TL],
  'wh-u4-4-6': [...V1, MALI, MIDDLE_AGES_TL, CHINA],
  'wh-u5-5-1': [...V2, EARLY_MODERN, MIDDLE_AGES_TL],
  'wh-u5-5-2': [...V2, EARLY_MODERN, ENLIGHTENMENT],
  'wh-u5-5-3': [...V2, EARLY_MODERN, GEOPOLITICAL, CHINA],
  'wh-u5-5-4': [...V2, SLAVE_TRADE, EARLY_MODERN],
  'wh-u5-5-5': [...V2, ENLIGHTENMENT, FRANCE],
  'wh-u6-6-1': [...V2, C19, INVENTIONS],
  'wh-u6-6-2': [...V2, FRANCE, C19, GEOPOLITICAL],
  'wh-u6-6-3': [...V2, C19, GEOPOLITICAL],
  'wh-u7-7-1': [...V2, C20, KEY20],
  'wh-u7-7-2': [...V2, KEY20, C20, FRANCE],
  'wh-u8-8-1': [...V2, KEY20, C20],
  'wh-u8-8-2': [...V2, C20, KEY20, FRANCE],
  'wh-u8-8-3': [...V2, C21, KEY20],
};

/** Every distinct reference used by the course (for the checker and tests). */
export const WH_ALL_REFS: Reference[] = [...new Map(Object.values(MAP).flat().map((r) => [r.id, r])).values()];

export function whTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  return row;
}

/** Attaches the section-level sources to each spec. */
export const withWhRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? whTopicRefs(s.id) }));
