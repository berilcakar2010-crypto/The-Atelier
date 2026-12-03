/**
 * Prints the World History note specs as JSON, for world_history_check.py.
 * Run with: npx vite-node docs/verification/dump_wh_notes.ts
 */
import { WH_NOTES } from '../../src/data/seed/notes/whAll';

process.stdout.write(JSON.stringify(WH_NOTES));
