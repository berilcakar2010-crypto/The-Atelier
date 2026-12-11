import type { NoteSpec } from './build';
import { evoA } from './evoA';
import { evoB } from './evoB';
import { evoC } from './evoC';

/** Every Evolutionary Biology note, units 1 to 7. */
export const EVO_NOTES: NoteSpec[] = [...evoA, ...evoB, ...evoC];
