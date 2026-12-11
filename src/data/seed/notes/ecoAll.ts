import type { NoteSpec } from './build';
import { ecoA } from './ecoA';
import { ecoB } from './ecoB';
import { ecoC } from './ecoC';

/** Every Ecology note, units 1 to 7. */
export const ECO_NOTES: NoteSpec[] = [...ecoA, ...ecoB, ...ecoC];
