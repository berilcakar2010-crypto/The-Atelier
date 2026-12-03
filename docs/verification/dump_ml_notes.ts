/**
 * Prints the Machine Learning note specs as JSON, for
 * machine_learning_check.py. Run with: npx vite-node docs/verification/dump_ml_notes.ts
 */
import { ML_NOTES } from '../../src/data/seed/notes/mlAll';

process.stdout.write(JSON.stringify(ML_NOTES));
