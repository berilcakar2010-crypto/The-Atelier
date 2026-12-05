import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Sources for every Immunology topic: OpenStax “Microbiology” by Nina
 * Parker, Mark Schneegurt, Anh-Hue Thi Tu, Philip Lister and Brian M.
 * Forster (Creative Commons Attribution-NonCommercial-ShareAlike 4.0, as
 * its preface states), cited by numbered section. Section titles for
 * chapters 17 to 20 were read from each chapter's outline page on
 * openstax.org; those pages show only “Introduction” as a chapter heading,
 * so chapter titles are not repeated here. Topics whose subject is not
 * named in a section title say so in a note.
 * The report is docs/verification/immunology.md.
 */

const OS = { title: 'Microbiology', author: 'Nina Parker, Mark Schneegurt, Anh-Hue Thi Tu, Philip Lister and Brian M. Forster (OpenStax)', url: 'https://openstax.org/books/microbiology/pages/preface' };

const S: Record<string, string> = {
  '17.1': 'Physical Defenses',
  '17.2': 'Chemical Defenses',
  '17.3': 'Cellular Defenses',
  '17.4': 'Pathogen Recognition and Phagocytosis',
  '17.5': 'Inflammation and Fever',
  '18.1': 'Overview of Specific Adaptive Immunity',
  '18.2': 'Major Histocompatibility Complexes and Antigen-Presenting Cells',
  '18.3': 'T Lymphocytes and Cellular Immunity',
  '18.4': 'B Lymphocytes and Humoral Immunity',
  '18.5': 'Vaccines',
  '19.1': 'Hypersensitivities',
  '19.2': 'Autoimmune Disorders',
  '19.3': 'Organ Transplantation and Rejection',
  '19.4': 'Immunodeficiency',
  '19.5': 'Cancer Immunobiology and Immunotherapy',
  '20.2': 'Detecting Antigen-Antibody Complexes',
  '20.3': 'Agglutination Assays',
  '20.4': 'EIAs and ELISAs',
};

const MAP: Record<string, { s: string[]; note?: string }> = {
  'imm-u1-1-1': { s: ['17.1', '17.2'] },
  'imm-u1-1-2': { s: ['17.3', '17.4', '17.5'] },
  'imm-u2-2-1': { s: ['18.1', '18.4'] },
  'imm-u2-2-2': { s: ['20.2', '20.3', '20.4'], note: 'Affinity and avidity are not named in a section title; these sections cover the assays that measure the binding they describe.' },
  'imm-u3-3-1': { s: ['18.1', '18.4'], note: 'V(D)J recombination is not named in a section title; the diversity of the B cell repertoire is covered inside these sections.' },
  'imm-u3-3-2': { s: ['18.4'], note: 'Affinity maturation and class switching are not named in a section title; both are covered inside this section on B lymphocytes.' },
  'imm-u4-4-1': { s: ['18.2'] },
  'imm-u4-4-2': { s: ['18.3'] },
  'imm-u5-5-1': { s: ['18.1', '18.4'], note: 'Immunological memory is not named in a section title; the primary and secondary responses are covered inside these sections.' },
  'imm-u5-5-2': { s: ['18.5'] },
  'imm-u6-6-1': { s: ['19.1'] },
  'imm-u6-6-2': { s: ['19.2', '19.4'] },
  'imm-u6-6-3': { s: ['19.3', '19.5'] },
};

export function immTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const out: Reference[] = row.s.map((k) => ({ id: `ref-imm-${id}-s${k}`, title: `${OS.title}, section ${k} “${S[k]}”`, author: OS.author, url: OS.url }));
  if (row.note) out[0] = { ...out[0], note: row.note };
  return out;
}

/** Attaches the sources to each spec. */
export const withImmRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? immTopicRefs(s.id) }));
