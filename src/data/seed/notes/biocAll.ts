import type { NoteSpec } from './build';
import { biocA } from './biocA';
import { biocB } from './biocB';
import { biocC } from './biocC';
import { biocD } from './biocD';

/** Every Biochemistry note, in course order. */
export const BIOC_NOTES: NoteSpec[] = [...biocA, ...biocB, ...biocC, ...biocD];
