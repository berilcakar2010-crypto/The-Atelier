import type { NoteSpec } from './build';
import { anchA } from './anchA';
import { anchB } from './anchB';
import { anchC } from './anchC';

/** Every Analytical Chemistry note, in course order. */
export const ANCH_NOTES: NoteSpec[] = [...anchA, ...anchB, ...anchC];
