import type { Enrichment } from './kit';
import { bioEnrichA } from './bioA';
import { bioEnrichB } from './bioB';

/** Every enrichment, keyed by topic id. */
export const ENRICHMENTS: Record<string, Enrichment> = {
  ...bioEnrichA,
  ...bioEnrichB,
};
