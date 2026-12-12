import type { NoteSpec } from './build';
import type { Reference } from '../../../domain/types';

/**
 * Sources for the Biophysics topics.
 *
 * Two books, both open and both cited by numbered section:
 *
 *  - TOK: “Concepts in Biophysical Chemistry”, Andrei Tokmakoff,
 *    University of Chicago, on Chemistry LibreTexts. Every page states
 *    that it “is shared under a CC BY-NC-SA 4.0 license and was
 *    authored, remixed, and/or curated by Andrei Tokmakoff”. The
 *    numbered section titles below were read verbatim from the book's
 *    own compiled print edition (batch.libretexts.org, chem-292487,
 *    compiled 2025-03-09) on 2026-12-12.
 *
 *  - MEM: “Biophysics 241: Membrane Biology”, University of California,
 *    Davis, on Physics LibreTexts. Its pages state that the material is
 *    “shared under a CC BY 4.0 license and was authored, remixed,
 *    and/or curated by LibreTexts”, with the tags license:ccby and
 *    licenseversion:40. Titles read verbatim from the chapter pages on
 *    2026-12-12. Chapter 5 numbers its sections with a leading zero
 *    (5.01–5.13) on the pages themselves, and that is reproduced here
 *    rather than tidied away.
 *
 * Neither book is a problem book, so several topics carry a note saying
 * that the citation gives the surrounding physics rather than the
 * particular number; every number in the course is recomputed
 * independently by docs/verification/biophysics_check.py.
 */
const TOK = {
  title: 'Concepts in Biophysical Chemistry',
  author: 'Andrei Tokmakoff, University of Chicago (Creative Commons Attribution-NonCommercial-ShareAlike 4.0)',
  url: 'https://chem.libretexts.org/Courses/University_of_Chicago/Concepts_in_Biophysical_Chemistry',
};

const MEM = {
  title: 'Biophysics 241: Membrane Biology',
  author: 'University of California, Davis (Creative Commons Attribution 4.0)',
  url: 'https://phys.libretexts.org/Courses/University_of_California_Davis/Biophysics_241%3A_Membrane_Biology',
};

/** Tokmakoff section titles, verbatim (read 2026-12-12). */
const ST: Record<string, string> = {
  '3.1': 'Water Structure',
  '3.2': 'Water Dynamics',
  '3.3': 'Electrical Properties of Pure Water',
  '4.1': 'Solvation',
  '4.2': 'Solvation Thermodynamics',
  '5.1': 'Hydrophobic Solvation - Thermodynamics',
  '5.2': 'Hydrophobic Solvation- Solute Size Effect',
  '5.3': 'Hydrophobic Collapse',
  '6.1': 'Electrostatics',
  '6.2': 'Dielectric Constant and Screening',
  '6.3': 'Free Energy of Ions in Solution',
  '6.4': 'Ion Distributions in Electrolyte Solution',
  '6.5': 'Poisson–Boltzmann Equation',
  '6.6': 'Debye–Hückel Theory',
  '6.7': 'Ion Distributions Near a Charged Interface',
  '7.1': 'Segment Models',
  '9.1': 'Force and Work',
  '9.2': 'Worm-like Chain',
  '9.3': 'Polymer Elasticity and Force–Extension Behavior',
  '11.1': 'Random Walk and Diffusion',
  '11.3': 'Fluorescence Correlation Spectroscopy',
  '12.1': 'Diffusion with Drift',
  '13.1': 'Langevin Equation',
  '13.2': 'Brownian Dynamics',
  '14.2': "Stokes' Law",
  '17.1': 'Motor Proteins',
  '17.2': 'Passive vs Active Transport',
  '17.3': 'Brownian Ratchet',
  '17.4': 'Polymerization Ratchet and Translocation Ratchet',
  '18.1': 'Helix–Coil Transition',
  '18.2': 'Two-State Thermodynamics',
  '19.1': 'Micelle Formation',
  '20.1': 'Models for Simulating Folding',
  '20.2': 'Perspectives on Protein Folding Dynamics',
  '21.1': 'Thermodynamics and Biomolecular Reactions',
  '21.2': 'Statistical Thermodynamics of Biomolecular Reactions',
  '21.4': 'Biomolecular Kinetics',
  '21.5': 'Diffusion-Limited Reactions',
  '23.1': 'Transition State Theory',
  '23.2': "Kramers' Theory",
};

/** Membrane Biology section titles, verbatim (read 2026-12-12). */
const SM: Record<string, string> = {
  '1.1': 'Charged Lipids',
  '1.3': 'Lipid Tails and Saturation',
  '1.6': 'Sterols and Sterol Induced Phases',
  '2.1': 'Membrane Fluctuations',
  '2.3': 'Membrane Curvature',
  '2.4': 'Membrane Compressibility',
  '2.5': 'Surface Tension and Line Tension',
  '2.6': 'Vesicles',
  '2.7': 'Diffusion in Membranes',
  '3.1': 'Membrane Phase Transitions',
  '3.2': 'The Main Phase Transition',
  '3.6': 'Rafts',
  '3.7': 'Lipid Phase Coexistence',
  '4.1': 'Membrane Permeability',
  '5.07': 'Single Molecule Tracking',
};

type Row = { t?: string[]; m?: string[]; note?: string };

const MAP: Record<string, Row> = {
  'bphy-u1-1-1': {
    t: ['3.1', '3.2', '4.1', '4.2', '5.1', '5.2', '5.3'],
    note: 'The surface-tension coefficient used here to price the burial of a hydrophobic surface is not named in a section title; the sections cited cover water structure, solvation thermodynamics and hydrophobic solvation, and the number is recomputed in the verification script from its stated value.',
  },
  'bphy-u1-1-2': { t: ['6.1', '6.2', '6.3', '6.4', '6.5', '6.6', '6.7'] },
  'bphy-u2-2-1': { t: ['18.1', '18.2', '20.1', '20.2'] },
  'bphy-u2-2-2': { t: ['21.1', '21.2', '21.4', '21.5', '23.1', '23.2'] },
  'bphy-u3-3-1': {
    m: ['1.1', '1.3', '2.1', '2.3', '2.4', '2.5', '2.6'],
    t: ['19.1'],
    note: 'The numerical values of the bending and area expansion moduli are not named in a section title; the sections cited cover membrane curvature, compressibility, tension and vesicles, and the moduli used here are stated explicitly in the note and in the verification script rather than taken from the source.',
  },
  'bphy-u3-3-2': { m: ['3.1', '3.2', '3.6', '3.7', '4.1', '1.6'] },
  'bphy-u4-4-1': {
    t: ['17.1', '17.2', '12.1', '14.2'],
    note: 'The two-state stepping model whose stall force and velocity are computed here is not named in a section title; the sections cited cover motor proteins, active transport, diffusion with drift and Stokes drag, and the model is written out in full in the note and re-derived in the verification script.',
  },
  'bphy-u4-4-2': { t: ['17.3', '17.4', '13.1', '13.2'] },
  'bphy-u5-5-1': { t: ['9.1', '9.2', '9.3', '7.1'] },
  'bphy-u5-5-2': {
    t: ['11.1', '11.3'],
    m: ['5.07', '2.7'],
    note: 'The photon-counting limit on localisation precision is not named in a section title; the sections cited cover random walks, fluorescence correlation spectroscopy, single-molecule tracking and diffusion in membranes, and the precision estimate is recomputed in the verification script.',
  },
};

export function bphyTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const out: Reference[] = [];
  for (const k of row.t ?? []) {
    out.push({
      id: `ref-bphy-${id}-t${k.replace(/\./g, '-')}`,
      title: `${TOK.title}, section ${k} “${ST[k]}”`,
      author: TOK.author,
      url: TOK.url,
    });
  }
  for (const k of row.m ?? []) {
    out.push({
      id: `ref-bphy-${id}-m${k.replace(/\./g, '-')}`,
      title: `${MEM.title}, section ${k} “${SM[k]}”`,
      author: MEM.author,
      url: MEM.url,
    });
  }
  if (row.note) out[0] = { ...out[0], note: row.note };
  return out;
}

/** Attaches the sources to each spec. */
export const withBphyRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? bphyTopicRefs(s.id) }));
