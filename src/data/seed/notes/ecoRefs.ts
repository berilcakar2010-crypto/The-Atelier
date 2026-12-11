import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Sources for every Ecology topic.
 *
 * B2: OpenStax “Biology 2e”, whose preface states CC BY-NC-SA 4.0.
 * Cited by numbered section. The section titles of chapters 44 to 47
 * were read from the book's own chapter-summary pages on 2026-12-11;
 * those of chapters 45 and 46 were already verified for the General
 * Biology course and agree with that reading.
 *
 * Biology 2e is a general introductory text, so the quantitative
 * apparatus of a dedicated ecology course — lapse rates and Q10
 * coefficients, Lotka-Volterra isoclines, Holling functional responses,
 * diversity indices, species-area curves, connectance, residence times,
 * the Redfield ratio and viability arithmetic — is not named in any
 * section title. Topics in that position say so in a note, and the
 * report explains the limitation.
 */

const B2 = {
  title: 'Biology 2e',
  author: 'Mary Ann Clark, Matthew Douglas and Jung Choi (OpenStax)',
  url: 'https://openstax.org/books/biology-2e/pages/preface',
};

const S: Record<string, string> = {
  '44.1': 'The Scope of Ecology',
  '44.2': 'Biogeography',
  '44.3': 'Terrestrial Biomes',
  '44.4': 'Aquatic Biomes',
  '44.5': 'Climate and the Effects of Global Climate Change',
  '45.1': 'Population Demography',
  '45.2': 'Life Histories and Natural Selection',
  '45.3': 'Environmental Limits to Population Growth',
  '45.4': 'Population Dynamics and Regulation',
  '45.6': 'Community Ecology',
  '46.1': 'Ecology of Ecosystems',
  '46.2': 'Energy Flow through Ecosystems',
  '46.3': 'Biogeochemical Cycles',
  '47.1': 'The Biodiversity Crisis',
  '47.3': 'Threats to Biodiversity',
  '47.4': 'Preserving Biodiversity',
};

const MAP: Record<string, { s: string[]; note?: string }> = {
  'eco-u1-1-1': { s: ['44.2', '44.3', '44.4'] },
  'eco-u1-1-2': { s: ['44.1', '44.2'], note: 'Tolerance curves and Q₁₀ coefficients are not named in a section title; these sections cover the scope of ecology and what sets a species’ distribution.' },
  'eco-u2-2-1': { s: ['45.1', '45.2'] },
  'eco-u2-2-2': { s: ['45.3', '45.4'] },
  'eco-u3-3-1': { s: ['45.6'], note: 'The Lotka–Volterra competition model and its isoclines are not named in a section title; this is the book’s community-ecology section, which treats competition and competitive exclusion.' },
  'eco-u3-3-2': { s: ['45.6'], note: 'Holling functional responses and handling time are not named in a section title; this is the book’s community-ecology section, which treats predation and herbivory.' },
  'eco-u4-4-1': { s: ['47.1', '45.6'], note: 'Simpson and Shannon indices, evenness and the species–area relationship are not named in a section title; these sections cover the biodiversity crisis and community ecology.' },
  'eco-u4-4-2': { s: ['45.6', '46.1'], note: 'Food-web connectance is not named in a section title; these sections cover community ecology, including succession and keystone species, and the ecology of ecosystems.' },
  'eco-u5-5-1': { s: ['46.2', '46.1'] },
  'eco-u5-5-2': { s: ['46.2', '47.3'], note: 'Biomagnification factors and inverted pyramids are not named in a section title; these sections cover energy flow through ecosystems and threats to biodiversity, which include pollution.' },
  'eco-u6-6-1': { s: ['46.3', '44.5'], note: 'Residence time and the global carbon budget are not named in a section title; these sections cover the biogeochemical cycles and climate change.' },
  'eco-u6-6-2': { s: ['46.3'], note: 'The Redfield ratio is not named in a section title; this is the book’s section on the biogeochemical cycles, which treats nitrogen, phosphorus and eutrophication.' },
  'eco-u7-7-1': { s: ['47.1', '47.3', '47.4'], note: 'Minimum viable population and population viability analysis are not named in a section title; these sections cover the biodiversity crisis, its threats and how biodiversity is preserved.' },
  'eco-u7-7-2': { s: ['44.5', '47.3'] },
};

export function ecoTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const out: Reference[] = row.s.map((k) => ({
    id: `ref-eco-${id}-s${k}`,
    title: `${B2.title}, section ${k} “${S[k]}”`,
    author: B2.author,
    url: B2.url,
  }));
  if (row.note) out[0] = { ...out[0], note: row.note };
  return out;
}

/** Attaches the sources to each spec. */
export const withEcoRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? ecoTopicRefs(s.id) }));
