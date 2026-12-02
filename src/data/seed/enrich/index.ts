import type { Enrichment } from './kit';
import { bioEnrichA } from './bioA';
import { bioEnrichB } from './bioB';
import { calcEnrichA } from './calcA';
import { calcEnrichB } from './calcB';
import { calcEnrichC } from './calcC';
import { calcEnrichD } from './calcD';
import { calcEnrichE } from './calcE';
import { statsEnrichA } from './statsA';
import { statsEnrichB } from './statsB';
import { statsEnrichC } from './statsC';
import { statsEnrichD } from './statsD';
import { botEnrichA } from './botA';
import { botEnrichB } from './botB';
import { philEnrichA } from './philA';
import { philEnrichB } from './philB';

/** Every enrichment, keyed by topic id. */
export const ENRICHMENTS: Record<string, Enrichment> = {
  ...bioEnrichA,
  ...bioEnrichB,
  ...calcEnrichA,
  ...calcEnrichB,
  ...calcEnrichC,
  ...calcEnrichD,
  ...calcEnrichE,
  ...statsEnrichA,
  ...statsEnrichB,
  ...statsEnrichC,
  ...statsEnrichD,
  ...botEnrichA,
  ...botEnrichB,
  ...philEnrichA,
  ...philEnrichB,
};
