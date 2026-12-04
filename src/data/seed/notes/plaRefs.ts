import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Sources for every Plasma Physics topic:
 * - Richard Fitzpatrick, Plasma Physics (lecture notes, no licence stated;
 *   linked only), by chapter, numbered in the order of the contents page;
 * - Ian Hutchinson, MIT OpenCourseWare 22.611J lecture notes (CC BY-NC-SA
 *   4.0), by chapter;
 * - Johan Wevers, Physics Formulas, LibreTexts edition (CC BY 4.0), section
 *   1.11 “Plasma physics”;
 * - OpenStax, University Physics Volume 3, LibreTexts edition (CC BY 4.0),
 *   section 10.7 “Nuclear Fusion”.
 * Topics whose subject is not named in a section or chapter title say so in a note.
 * The report is docs/verification/plasma-physics.md.
 */

const FITZ = 'https://farside.ph.utexas.edu/teaching/plasma/lectures1/index.html';
const MIT = 'https://ocw.mit.edu/courses/22-611j-introduction-to-plasma-physics-i-fall-2003/pages/lecture-notes';
const WEV = 'https://phys.libretexts.org/Bookshelves/Mathematical_Physics_and_Pedagogy/Physics_Formulas_(Wevers)/01%3A_Subjects/1.11%3A_Plasma_physics';
const OS3 = 'https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_(OpenStax)/University_Physics_III_-_Optics_and_Modern_Physics_(OpenStax)';

type Src = { book: 'fitz' | 'mit' | 'wev' | 'os3'; ch: string };

const BOOK = {
  fitz: { title: 'Plasma Physics', author: 'Richard Fitzpatrick (lecture notes)', url: FITZ },
  mit: { title: 'Introduction to Plasma Physics I, lecture notes', author: 'Ian Hutchinson (MIT OpenCourseWare)', url: MIT },
  wev: { title: 'Physics Formulas', author: 'Johan Wevers (LibreTexts)', url: WEV },
  os3: { title: 'University Physics Volume 3', author: 'OpenStax (LibreTexts)', url: OS3 },
};

const FUSION = 'chapter 10 “Nuclear Physics”, section 10.7 “Nuclear Fusion”';

const MAP: Record<string, { s: Src[]; note?: string }> = {
  'pla-u1-1-1': { s: [{ book: 'fitz', ch: 'chapter 1 “Plasma Parameters”' }, { book: 'mit', ch: 'chapter 1 “Introduction”' }] },
  'pla-u1-1-2': { s: [{ book: 'fitz', ch: 'chapter 3 “Collisions”' }, { book: 'mit', ch: 'chapter 3 “Collisions in Plasmas”' }, { book: 'fitz', ch: 'chapter 1 “Plasma Parameters”' }] },
  'pla-u2-2-1': { s: [{ book: 'fitz', ch: 'chapter 2 “Charged Particle Motion”' }, { book: 'mit', ch: 'chapter 2 “Motion of Charged Particles in Fields”' }] },
  'pla-u2-2-2': { s: [{ book: 'fitz', ch: 'chapter 2 “Charged Particle Motion”' }, { book: 'mit', ch: 'chapter 2 “Motion of Charged Particles in Fields”' }] },
  'pla-u2-2-3': { s: [{ book: 'fitz', ch: 'chapter 2 “Charged Particle Motion”' }, { book: 'mit', ch: 'chapter 2 “Motion of Charged Particles in Fields”' }], note: 'Magnetic mirrors are not named in the chapter titles; they are treated under charged-particle motion.' },
  'pla-u3-3-1': { s: [{ book: 'fitz', ch: 'chapter 4 “Plasma Fluid Theory”' }, { book: 'mit', ch: 'chapter 4 “Fluid Description of Plasma”' }] },
  'pla-u3-3-2': { s: [{ book: 'fitz', ch: 'chapter 8 “Magnetohydrodynamic Fluids”' }] },
  'pla-u4-4-1': { s: [{ book: 'fitz', ch: 'chapter 5 “Waves in Cold Plasmas”' }, { book: 'mit', ch: 'chapter 5 “Electromagnetic Waves in Plasmas”' }] },
  'pla-u4-4-2': { s: [{ book: 'fitz', ch: 'chapter 7 “Waves in Warm Plasmas”' }, { book: 'fitz', ch: 'chapter 8 “Magnetohydrodynamic Fluids”' }] },
  'pla-u5-5-1': { s: [{ book: 'wev', ch: 'chapter 1 “Subjects”, section 1.11 “Plasma physics”' }, { book: 'fitz', ch: 'chapter 7 “Waves in Warm Plasmas”' }], note: 'The Vlasov equation is not named in the titles read; Wevers’ section covers the Boltzmann transport equation, and this chapter the kinetic treatment of waves.' },
  'pla-u5-5-2': { s: [{ book: 'fitz', ch: 'chapter 7 “Waves in Warm Plasmas”' }], note: 'Landau damping is not named in the chapter title; this chapter is the nearest.' },
  'pla-u6-6-1': { s: [{ book: 'os3', ch: FUSION }] },
  'pla-u6-6-2': { s: [{ book: 'os3', ch: FUSION }, { book: 'fitz', ch: 'chapter 2 “Charged Particle Motion”' }], note: 'Tokamaks and inertial confinement are not named in the titles read; these are the nearest.' },
};

export function plaTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const out: Reference[] = row.s.map((x, i) => ({ id: `ref-pla-${id}-${x.book}-${i}`, title: `${BOOK[x.book].title}, ${x.ch}`, author: BOOK[x.book].author, url: BOOK[x.book].url }));
  if (row.note) out[0] = { ...out[0], note: row.note };
  return out;
}

/** Attaches the sources to each spec. */
export const withPlaRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? plaTopicRefs(s.id) }));
