import type { NoteSpec } from './build';
import { pchemA } from './pchemA';
import { pchemB } from './pchemB';

/** All twelve Physical Chemistry notes, in course order. */
export const PCHEM_NOTES: NoteSpec[] = [...pchemA, ...pchemB];
