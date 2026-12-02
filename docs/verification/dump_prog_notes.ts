/**
 * Prints the Programming Fundamentals note specs as JSON, for
 * programming_fundamentals_check.py. Run with: npx vite-node docs/verification/dump_prog_notes.ts
 */
import { PROG_NOTES } from '../../src/data/seed/notes/progAll';

process.stdout.write(JSON.stringify(PROG_NOTES));
