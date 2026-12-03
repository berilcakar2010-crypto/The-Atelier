import type { NoteSpec } from './build';
import { hpA } from './hpA';
import { hpB } from './hpB';
import { hpC } from './hpC';
import { hpD } from './hpD';
import { hpE } from './hpE';
import { hpF } from './hpF';

/** All History of Philosophy note specs, in course order. */
export const HP_NOTES: NoteSpec[] = [...hpA, ...hpB, ...hpC, ...hpD, ...hpE, ...hpF];
