import type { NoteSpec } from './build';
import { inorA } from './inorA';
import { inorB } from './inorB';
import { inorC } from './inorC';
import { inorD } from './inorD';

/** Every Inorganic Chemistry note, in course order. */
export const INOR_NOTES: NoteSpec[] = [...inorA, ...inorB, ...inorC, ...inorD];
