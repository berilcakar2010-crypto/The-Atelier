import type { NoteSpec } from './build';
import { bphyA } from './bphyA';
import { bphyB } from './bphyB';
import { bphyC } from './bphyC';
import { bphyD } from './bphyD';
import { bphyE } from './bphyE';

/** All ten Biophysics topics, in unit order. */
export const BPHY_NOTES: NoteSpec[] = [...bphyA, ...bphyB, ...bphyC, ...bphyD, ...bphyE];
