import type { NoteSpec } from './build';
import { orgcA } from './orgcA';
import { orgcB } from './orgcB';
import { orgcC } from './orgcC';

/** Every Organic Chemistry note, units 1 to 8. */
export const ORGC_NOTES: NoteSpec[] = [...orgcA, ...orgcB, ...orgcC];
