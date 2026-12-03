/**
 * Prints the Scientific Computing note specs as JSON, for
 * scientific_computing_check.py. Run with: npx vite-node docs/verification/dump_sci_notes.ts
 */
import { SCI_NOTES } from '../../src/data/seed/notes/sciAll';

process.stdout.write(JSON.stringify(SCI_NOTES));
