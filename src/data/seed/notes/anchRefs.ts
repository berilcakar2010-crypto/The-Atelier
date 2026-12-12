import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Sources for every Analytical Chemistry topic.
 *
 * Two books, both by David Harvey of DePauw University, both stating
 * “shared under a CC BY-NC-SA 4.0 license” on their book pages, read on
 * 2026-12-11:
 *
 *   AC: “Analytical Chemistry 2.1 (Harvey)”, used for five of the six
 *       units. Section titles were read verbatim from its chapter pages
 *       for chapters 4, 5, 6, 9, 10, 11 and 12.
 *   IA: “Instrumental Analysis (LibreTexts)”, used for the mass
 *       spectrometry unit only, because Analytical Chemistry 2.1 has no
 *       mass spectrometry chapter. Section titles were read verbatim
 *       from its chapter pages for chapters 11 and 20.
 *
 * Citation here is at SECTION level throughout. Chapter 3 of
 * Analytical Chemistry 2.1 could not be fetched on 2026-12-11 (the site
 * returned a client error for it twice), so nothing is cited from it.
 *
 * Where a topic's subject is not named in a section title — buffer
 * capacity as a derivative, the van Deemter equation, and the nitrogen
 * rule — the topic says so in a note, and the report explains the
 * limitation.
 */

const AC = {
  key: 'ac',
  title: 'Analytical Chemistry 2.1 (Harvey)',
  author: 'David Harvey, DePauw University',
  url: 'https://chem.libretexts.org/Bookshelves/Analytical_Chemistry/Analytical_Chemistry_2.1_(Harvey)',
};

const IA = {
  key: 'ia',
  title: 'Instrumental Analysis (LibreTexts)',
  author: 'David Harvey, DePauw University',
  url: 'https://chem.libretexts.org/Bookshelves/Analytical_Chemistry/Instrumental_Analysis_(LibreTexts)',
};

/** Numbered section titles of Analytical Chemistry 2.1, read verbatim. */
const SA: Record<string, string> = {
  '4.1': 'Characterizing Measurements and Results',
  '4.2': 'Characterizing Experimental Errors',
  '4.3': 'Propagation of Uncertainty',
  '4.4': 'The Distribution of Measurements and Results',
  '4.5': 'Statistical Analysis of Data',
  '4.6': 'Statistical Methods for Normal Distributions',
  '4.7': 'Detection Limits',
  '5.1': 'Analytical Signals',
  '5.2': 'Calibrating the Signal',
  '5.3': 'Determining the Sensitivity',
  '5.4': 'Linear Regression and Calibration Curves',
  '5.5': 'Compensating for the Reagent Blank',
  '6.1': 'Reversible Reactions and Chemical Equilibria',
  '6.3': 'Manipulating Equilibrium Constants',
  '6.4': 'Equilibrium Constants for Chemical Reactions',
  '6.5': 'Le Châtelier’s Principle',
  '6.6': 'Ladder Diagrams',
  '6.7': 'Solving Equilibrium Problems',
  '6.8': 'Buffer Solutions',
  '6.9': 'Activity Effects',
  '9.1': 'Overview of Titrimetry',
  '9.2': 'Acid–Base Titrations',
  '9.3': 'Complexation Titrations',
  '9.4': 'Redox Titrations',
  '9.5': 'Precipitation Titrations',
  '10.1': 'Overview of Spectroscopy',
  '10.2': 'Spectroscopy Based on Absorption',
  '10.3': 'UV/Vis and IR Spectroscopy',
  '10.4': 'Atomic Absorption Spectroscopy',
  '10.5': 'Emission Spectroscopy',
  '10.6': 'Photoluminescent Spectroscopy',
  '10.7': 'Atomic Emission Spectroscopy',
  '11.1': 'Overview of Electrochemistry',
  '11.2': 'Potentiometric Methods',
  '11.3': 'Coulometric Methods',
  '11.4': 'Voltammetric and Amperometric Methods',
  '12.1': 'Overview of Analytical Separations',
  '12.2': 'General Theory of Column Chromatography',
  '12.3': 'Optimizing Chromatographic Separations',
  '12.4': 'Gas Chromatography',
  '12.5': 'High-Performance Liquid Chromatography',
  '12.7': 'Electrophoresis',
};

/** Numbered section titles of Instrumental Analysis, read verbatim. */
const SI: Record<string, string> = {
  '11.1': 'General Features of Atomic Mass Spectrometry',
  '11.2': 'Mass Spectrometers',
  '11.3': 'Inductively Coupled Plasma Mass Spectrometer',
  '11.4': 'Other Forms of Atomic Mass Spectrometry',
  '20.1': 'Molecular Mass Spectra',
  '20.2': 'Ion Sources',
  '20.3': 'Mass Spectrometers',
  '20.4': 'Applications of Molecular Mass Spectrometry',
};

const MAP: Record<string, { ac?: string[]; ia?: string[]; note?: string }> = {
  'anch-u1-1-1': { ac: ['4.1', '4.2', '4.3'] },
  'anch-u1-1-2': { ac: ['4.4', '4.5', '4.6'] },
  'anch-u1-1-3': { ac: ['5.1', '5.2', '5.3', '5.4', '5.5', '4.7'] },
  'anch-u2-2-1': {
    ac: ['6.1', '6.3', '6.4', '6.5', '6.6', '6.7', '6.8', '6.9'],
    note: 'Buffer capacity as a derivative of added strong base is not named in a section title; it is developed inside the section on buffer solutions cited here, which treats buffers through the Henderson-Hasselbalch equation rather than through the derivative.',
  },
  'anch-u2-2-2': { ac: ['9.1', '9.2', '9.3', '9.4', '9.5'] },
  'anch-u3-3-1': { ac: ['10.1', '10.2', '10.3'] },
  'anch-u3-3-2': { ac: ['10.4', '10.5', '10.6', '10.7'] },
  'anch-u4-4-1': { ac: ['12.1', '12.2', '12.7'] },
  'anch-u4-4-2': {
    ac: ['12.3', '12.4', '12.5'],
    note: 'The van Deemter equation is not named in a section title; its three terms are developed inside the section on optimizing chromatographic separations cited here.',
  },
  'anch-u5-5-1': { ia: ['20.2', '20.3', '11.1', '11.2', '11.3'] },
  'anch-u5-5-2': {
    ia: ['20.1', '20.4', '11.4'],
    note: 'The nitrogen rule is not named in a section title; it is a consequence of the integer masses of the common elements, stated here from first principles rather than taken from the source.',
  },
  'anch-u6-6-1': { ac: ['11.1', '11.2'] },
  'anch-u6-6-2': { ac: ['11.3', '11.4'] },
};

export function anchTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const out: Reference[] = [
    ...(row.ac ?? []).map((k) => ({
      id: `ref-anch-${id}-ac${k.replace('.', '-')}`,
      title: `${AC.title}, section ${k} “${SA[k]}”`,
      author: AC.author,
      url: AC.url,
    })),
    ...(row.ia ?? []).map((k) => ({
      id: `ref-anch-${id}-ia${k.replace('.', '-')}`,
      title: `${IA.title}, section ${k} “${SI[k]}”`,
      author: IA.author,
      url: IA.url,
    })),
  ];
  if (row.note) out[0] = { ...out[0], note: row.note };
  return out;
}

/** Attaches the sources to each spec. */
export const withAnchRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? anchTopicRefs(s.id) }));
