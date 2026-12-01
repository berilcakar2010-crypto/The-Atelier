import type { Reference } from '../../../domain/types';

/**
 * Reference helpers for the Philosophy notes. Each lesson cites the
 * Stanford Encyclopedia of Philosophy (SEP) and the Internet Encyclopedia
 * of Philosophy (IEP) entries it draws on. Links go to each encyclopedia's
 * own search for the entry title, so they keep working if an entry moves.
 */
const enc = (q: string) => encodeURIComponent(q);

export const sep = (entry: string): Reference => ({
  id: `ref-sep-${entry.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
  title: `Stanford Encyclopedia of Philosophy: “${entry}”`,
  author: 'E. N. Zalta & U. Nodelman (eds.)',
  url: `https://plato.stanford.edu/search/searcher.py?query=${enc(entry)}`,
});

export const iep = (entry: string): Reference => ({
  id: `ref-iep-${entry.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
  title: `Internet Encyclopedia of Philosophy: “${entry}”`,
  author: 'J. Fieser & B. Dowden (eds.)',
  url: `https://iep.utm.edu/?s=${enc(entry)}`,
});

export const book = (title: string, author: string): Reference => ({
  id: `ref-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40)}`,
  title,
  author,
});

/** Default references for a Philosophy lesson that names no entries of its own. */
export const PHIL_REFS: Reference[] = [
  { id: 'ref-sep', title: 'Stanford Encyclopedia of Philosophy', author: 'E. N. Zalta & U. Nodelman (eds.)', url: 'https://plato.stanford.edu/' },
  { id: 'ref-iep', title: 'Internet Encyclopedia of Philosophy', author: 'J. Fieser & B. Dowden (eds.)', url: 'https://iep.utm.edu/' },
];
