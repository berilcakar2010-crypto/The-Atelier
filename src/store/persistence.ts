/**
 * Local persistence. Each slice is stored under its own key so a corrupted or
 * oversized slice cannot take the others down with it. Nothing leaves the
 * browser: there is no server and no cloud sync.
 */
import type { AppState } from '../domain/types';
import { applySeedPack, CONTENT_PACK, createSeedState, SCHEMA_VERSION } from '../data/seed';

const PREFIX = 'atelier.v1.';
const SLICES = ['curriculum', 'content', 'progressData', 'notes', 'settings'] as const;
type SliceKey = (typeof SLICES)[number];

export interface LoadResult {
  state: AppState;
  source: 'storage' | 'seed';
  warnings: string[];
}

export function storageAvailable(): boolean {
  try {
    const k = `${PREFIX}__probe`;
    localStorage.setItem(k, '1');
    localStorage.removeItem(k);
    return true;
  } catch {
    return false;
  }
}

export function loadState(): LoadResult {
  const seed = createSeedState();
  const warnings: string[] = [];
  if (!storageAvailable()) {
    return { state: seed, source: 'seed', warnings: ['Browser storage is unavailable (private window or blocked site data). Changes will be lost on reload; use Export to keep them.'] };
  }
  let found = false;
  const state = { ...seed } as AppState;
  for (const key of SLICES) {
    try {
      const raw = localStorage.getItem(PREFIX + key);
      if (!raw) continue;
      const parsed = JSON.parse(raw);
      (state as unknown as Record<SliceKey, unknown>)[key] = migrateSlice(key, parsed, seed);
      found = true;
    } catch (e) {
      warnings.push(`Could not read saved ${key}; using defaults for that part. (${(e as Error).message})`);
    }
  }
  state.schemaVersion = SCHEMA_VERSION;
  if (found && (state.content.pack ?? 1) < CONTENT_PACK) {
    const added = applySeedPack(state, seed);
    warnings.push(...added.restructured);
    if (added.lessons || added.questions || added.topics || added.subjects)
      warnings.push(
        `The Atelier has new built-in content: ${added.subjects ? `${added.subjects} new subject${added.subjects === 1 ? '' : 's'}, ` : ''}${added.topics ? `${added.topics} topics, ` : ''}${added.lessons} lessons and ${added.questions} questions.`,
      );
  }
  return { state, source: found ? 'storage' : 'seed', warnings };
}

/** Fill in fields added after a slice was saved, so old saves keep working. */
function migrateSlice(key: SliceKey, value: unknown, seed: AppState): unknown {
  const v = value as Record<string, unknown>;
  switch (key) {
    case 'settings':
      return { ...seed.settings, ...v, mastery: { ...seed.settings.mastery, ...(v.mastery as object) } };
    case 'notes':
      return { ...seed.notes, ...v };
    case 'progressData':
      return { ...seed.progressData, ...v };
    case 'curriculum':
      return { ...seed.curriculum, ...v };
    case 'content':
      return { ...seed.content, ...v };
  }
}

let lastWritten: Partial<Record<SliceKey, unknown>> = {};

export function saveState(state: AppState): string | null {
  try {
    for (const key of SLICES) {
      const slice = state[key];
      if (lastWritten[key] === slice) continue;
      localStorage.setItem(PREFIX + key, JSON.stringify(slice));
      lastWritten[key] = slice;
    }
    return null;
  } catch (e) {
    return (e as Error).name === 'QuotaExceededError'
      ? 'Browser storage is full. Export your data and remove old notebook entries.'
      : `Saving failed: ${(e as Error).message}`;
  }
}

export function clearSaved() {
  for (const key of SLICES) localStorage.removeItem(PREFIX + key);
  lastWritten = {};
}

export function storageBytes(): number {
  let total = 0;
  try {
    for (const key of SLICES) total += (localStorage.getItem(PREFIX + key) ?? '').length * 2;
  } catch {
    /* ignore */
  }
  return total;
}

/* ------------------------------------------------------------------ */
/* Export / import                                                     */
/* ------------------------------------------------------------------ */

export interface ExportFile {
  app: 'the-atelier';
  kind: 'full' | 'subject';
  schemaVersion: number;
  exportedAt: string;
  data: unknown;
}

export function downloadJSON(filename: string, payload: unknown) {
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadText(filename: string, text: string, type = 'text/plain') {
  const blob = new Blob([text], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function makeFullExport(state: AppState): ExportFile {
  return { app: 'the-atelier', kind: 'full', schemaVersion: SCHEMA_VERSION, exportedAt: new Date().toISOString(), data: state };
}

export function parseImport(text: string): ExportFile {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error('This file is not valid JSON.');
  }
  const f = parsed as ExportFile;
  if (!f || f.app !== 'the-atelier') throw new Error('This file was not exported from The Atelier.');
  if (typeof f.schemaVersion !== 'number' || f.schemaVersion > SCHEMA_VERSION) {
    throw new Error(`This file uses data format v${f.schemaVersion}, newer than this app (v${SCHEMA_VERSION}).`);
  }
  if (f.kind === 'full') {
    const d = f.data as AppState;
    if (!d?.curriculum?.subjects || !d?.curriculum?.nodes || !d?.progressData || !d?.content) {
      throw new Error('The file is missing required sections (curriculum, content or progress).');
    }
  } else if (f.kind === 'subject') {
    const d = f.data as { subject?: unknown; nodes?: unknown };
    if (!d?.subject || !d?.nodes) throw new Error('The subject file is missing its subject or nodes.');
  } else {
    throw new Error('Unknown export kind.');
  }
  return f;
}
