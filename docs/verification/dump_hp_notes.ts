/**
 * Prints the History of Philosophy note specs and lab-game data as JSON,
 * for history_of_philosophy_check.py.
 * Run with: npx vite-node docs/verification/dump_hp_notes.ts
 */
import { HP_NOTES } from '../../src/data/seed/notes/hpAll';
import { HP_ORDER_LOG, HP_YEAR_DIALS, HP_YEARS } from '../../src/bench/specs/hp1';
import '../../src/bench/specs/hp2';

process.stdout.write(JSON.stringify({ notes: HP_NOTES, years: HP_YEARS, orders: HP_ORDER_LOG, dials: HP_YEAR_DIALS }));
