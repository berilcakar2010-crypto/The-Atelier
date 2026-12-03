import type { NoteSpec } from './build';
import { rmA } from './rmA';
import { rmB } from './rmB';
import { rmC } from './rmC';
import { rmD } from './rmD';
import { rmE } from './rmE';

/** All Research Methodology note specs, in course order. */
export const RM_NOTES: NoteSpec[] = [...rmA, ...rmB, ...rmC, ...rmD, ...rmE];
