import type { Enrichment } from './kit';
import { bioEnrichA } from './bioA';
import { bioEnrichB } from './bioB';
import { calcEnrichA } from './calcA';
import { calcEnrichB } from './calcB';
import { calcEnrichC } from './calcC';
import { calcEnrichD } from './calcD';
import { calcEnrichE } from './calcE';

/** Every enrichment, keyed by topic id. */
export const ENRICHMENTS: Record<string, Enrichment> = {
  ...bioEnrichA,
  ...bioEnrichB,
  ...calcEnrichA,
  ...calcEnrichB,
  ...calcEnrichC,
  ...calcEnrichD,
  ...calcEnrichE,
};
