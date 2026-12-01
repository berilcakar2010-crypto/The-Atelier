import { useRef, useState } from 'react';
import { aiProvider } from '../ai/provider';
import { Compass } from '../components/illustrations/Emblems';
import { Field, PageHeader, useConfirm } from '../components/ui';
import type { AppState, MasteryCriteria } from '../domain/types';
import { createSeedState, DEFAULT_MASTERY, SCHEMA_VERSION } from '../data/seed';
import { downloadJSON, makeFullExport, parseImport, storageAvailable, storageBytes } from '../store/persistence';
import { useStore } from '../store/store';

export function Settings() {
  const { state, mutate, replaceState, notify, loadedFrom } = useStore();
  const confirm = useConfirm();
  const fileRef = useRef<HTMLInputElement>(null);
  const [m, setM] = useState<MasteryCriteria>(state.settings.mastery);
  const dirty = JSON.stringify(m) !== JSON.stringify(state.settings.mastery);

  const onImport = async (file: File) => {
    try {
      const f = parseImport(await file.text());
      if (f.kind !== 'full') throw new Error('This file holds a single subject. Import it from My Academy instead.');
      const data = f.data as AppState;
      confirm.ask(
        'Replace all data with this backup?',
        <p>
          The backup from {new Date(f.exportedAt).toLocaleString()} will replace everything currently in The Atelier: {Object.keys(data.curriculum.subjects).length} subjects, {data.progressData.attempts.length} assessment attempts, {data.notes.notebook.length} notebook entries. Consider exporting your current data first.
        </p>,
        'Replace',
        () => replaceState({ ...data, schemaVersion: SCHEMA_VERSION, settings: { ...createSeedState().settings, ...data.settings } }, 'Backup restored'),
      );
    } catch (e) {
      notify((e as Error).message);
    }
  };

  return (
    <div className="stack">
      <PageHeader eyebrow="Settings" title="Settings & data" lede="How mastery is judged, where your data lives, and what is (and is not) connected." plate={<Compass size={100} />} />

      <section className="panel">
        <div className="panel-title">
          <h3>Learner</h3>
        </div>
        <Field label="Name used in greetings">
          <input defaultValue={state.settings.learnerName} onBlur={(e) => mutate((s) => void (s.settings.learnerName = e.target.value.trim()))} style={{ maxWidth: 320 }} />
        </Field>
      </section>

      <section className="panel framed">
        <div className="panel-title">
          <h3>Mastery criteria</h3>
          <span className="tiny muted">applied to every subject</span>
        </div>
        <p className="small" style={{ marginTop: 0 }}>
          A topic is <strong>Mastered</strong> only when all criteria are met; meeting everything except retention gives <strong>Under review</strong>. Changes apply immediately to every topic, because mastery is always recomputed from your recorded evidence.
        </p>
        <div className="grid cols-3">
          <Field label="Minimum independent questions" hint="Capped at the number of items a topic has.">
            <input type="number" min={1} max={30} value={m.minIndependent} onChange={(e) => setM({ ...m, minIndependent: Math.max(1, Number(e.target.value)) })} />
          </Field>
          <Field label="Required accuracy (%)">
            <input type="number" min={50} max={100} value={Math.round(m.accuracy * 100)} onChange={(e) => setM({ ...m, accuracy: Math.min(1, Math.max(0.5, Number(e.target.value) / 100)) })} />
          </Field>
          <Field label="Retention delay (days)" hint="0 disables the delayed check.">
            <input type="number" min={0} max={60} value={m.retentionDays} onChange={(e) => setM({ ...m, retentionDays: Math.max(0, Number(e.target.value)) })} />
          </Field>
          <Field label="Review interval (days)" hint="After this long without a correct answer, mastery lapses to review.">
            <input type="number" min={3} max={365} value={m.reviewIntervalDays} onChange={(e) => setM({ ...m, reviewIntervalDays: Math.max(3, Number(e.target.value)) })} />
          </Field>
          <label className="checkbox" style={{ alignSelf: 'end' }}>
            <input type="checkbox" checked={m.requireTransfer} onChange={(e) => setM({ ...m, requireTransfer: e.target.checked })} /> Require a transfer / interpretation item
          </label>
        </div>
        <div className="row" style={{ marginTop: '0.8rem' }}>
          <button className="btn primary" disabled={!dirty} onClick={() => mutate((s) => void (s.settings.mastery = m), 'Mastery criteria updated')}>
            Save criteria
          </button>
          <button className="btn ghost" onClick={() => setM(DEFAULT_MASTERY)}>
            Restore defaults
          </button>
        </div>
      </section>

      <section className="panel">
        <div className="panel-title">
          <h3>Your data</h3>
          <span className="tiny muted">
            {storageAvailable() ? `${(storageBytes() / 1024).toFixed(0)} KB in this browser` : 'browser storage unavailable'} · loaded from {loadedFrom === 'storage' ? 'saved data' : 'initial content'}
          </span>
        </div>
        <p className="small" style={{ marginTop: 0 }}>
          Everything is stored locally in this browser (localStorage). There is <strong>no cloud sync</strong>: clearing site data or switching browsers loses it unless you export. Export regularly and keep the file somewhere safe.
        </p>
        <div className="row">
          <button className="btn primary" onClick={() => downloadJSON(`atelier-backup-${new Date().toISOString().slice(0, 10)}.json`, makeFullExport(state))}>
            Export everything (JSON)
          </button>
          <button className="btn" onClick={() => fileRef.current?.click()}>
            Restore from backup…
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            hidden
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) onImport(f);
              e.target.value = '';
            }}
          />
          <button
            className="btn danger"
            onClick={() =>
              confirm.ask(
                'Reset The Atelier?',
                <p>This replaces all subjects, edits, progress, notes and notebook entries with the initial content. You can undo it during this session, but export first if you want a permanent copy.</p>,
                'Reset everything',
                () => replaceState(createSeedState(), 'Reset to initial content'),
              )
            }
          >
            Reset to initial content
          </button>
        </div>
      </section>

      <section className="panel">
        <div className="panel-title">
          <h3>AI integration</h3>
          <span className="chip tag">{aiProvider.available ? `Connected: ${aiProvider.name}` : 'Not connected'}</span>
        </div>
        <p className="small" style={{ marginTop: 0 }}>
          No AI service is connected, and The Atelier does not pretend otherwise. Buttons such as “Regenerate (AI)” are visibly disabled. The code defines an integration boundary (<code>src/ai/provider.ts</code>) for generating outlines, lessons and questions and for evaluating explanations. Any generated content must land in the review queue and be accepted by you before it becomes part of the curriculum, and it would be labelled as unverified.
        </p>
      </section>

      <section className="panel quiet">
        <h4 style={{ marginTop: 0 }}>About this build</h4>
        <p className="small" style={{ margin: 0 }}>
          The Atelier v0.1 · data format v{SCHEMA_VERSION}. Seed lessons are labelled “Authored · not independently verified”; curriculum structures follow the College Board course frameworks for scope only. See LIMITATIONS.md in the repository for what is implemented, partial and planned.
        </p>
      </section>
      {confirm.node}
    </div>
  );
}
