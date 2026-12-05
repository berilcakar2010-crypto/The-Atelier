import type { NoteSpec } from './build';
import { synbA } from './synbA';
import { synbB } from './synbB';

/** Every Synthetic Biology note, units 1 to 4. */
export const SYNB_NOTES: NoteSpec[] = [...synbA, ...synbB];
