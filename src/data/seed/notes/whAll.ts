import type { NoteSpec } from './build';
import { whA } from './whA';
import { whB } from './whB';
import { whC } from './whC';
import { whD } from './whD';

/** All World History note specs, in course order. */
export const WH_NOTES: NoteSpec[] = [...whA, ...whB, ...whC, ...whD];
