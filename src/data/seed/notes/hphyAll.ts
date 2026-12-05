import type { NoteSpec } from './build';
import { hphyA } from './hphyA';
import { hphyB } from './hphyB';
import { hphyC } from './hphyC';
import { hphyD } from './hphyD';

/** Every Human Physiology note, units 1 to 8. */
export const HPHY_NOTES: NoteSpec[] = [...hphyA, ...hphyB, ...hphyC, ...hphyD];
