/**
 * Prints the Research Methodology note specs as JSON, for
 * research_methodology_check.py. Run with: npx vite-node docs/verification/dump_rm_notes.ts
 */
import { RM_NOTES } from '../../src/data/seed/notes/rmAll';

process.stdout.write(JSON.stringify(RM_NOTES));
