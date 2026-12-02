import type { NoteSpec } from './build';
import { progA } from './progA';
import { progB } from './progB';
import { progC } from './progC';
import { progD } from './progD';

/** Every Programming Fundamentals note spec, in course order. */
export const PROG_NOTES: NoteSpec[] = [...progA, ...progB, ...progC, ...progD];
