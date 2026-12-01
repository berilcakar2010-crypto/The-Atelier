import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { ActivityKind, AppState, ID, NodeProgress } from '../domain/types';
import { evaluateAll, indexAttempts, type AttemptIndex, type MasteryReport } from '../engine/mastery';
import { uid } from '../lib/id';
import { loadState, saveState } from './persistence';

export interface Toast {
  id: string;
  message: string;
  undo?: boolean;
}

interface StoreValue {
  state: AppState;
  reports: Map<ID, MasteryReport>;
  attemptIndex: AttemptIndex;
  /** Apply a change to a cloned state. `undoLabel` makes it undoable and shows a toast. */
  mutate: (fn: (s: AppState) => void, undoLabel?: string) => void;
  undo: () => void;
  canUndo: boolean;
  log: (kind: ActivityKind, detail: string, nodeId?: ID, subjectId?: ID) => void;
  touchProgress: (nodeId: ID, fn: (p: NodeProgress) => void) => void;
  replaceState: (s: AppState, message: string) => void;
  toasts: Toast[];
  notify: (message: string) => void;
  dismiss: (id: string) => void;
  saveError: string | null;
  loadWarnings: string[];
  loadedFrom: 'storage' | 'seed';
}

const Ctx = createContext<StoreValue | null>(null);

export function emptyProgress(nodeId: ID): NodeProgress {
  return { nodeId, guidedCompleted: [] };
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const initial = useMemo(() => loadState(), []);
  const [state, setState] = useState<AppState>(initial.state);
  const stateRef = useRef(state);
  const undoStack = useRef<{ label: string; state: AppState }[]>([]);
  const [canUndo, setCanUndo] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [saveError, setSaveError] = useState<string | null>(null);

  const commit = useCallback((next: AppState) => {
    stateRef.current = next;
    setState(next);
  }, []);

  const notify = useCallback((message: string, undo = false) => {
    const id = uid('t');
    setToasts((t) => [...t.slice(-3), { id, message, undo }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), undo ? 9000 : 4500);
  }, []);

  const mutate = useCallback(
    (fn: (s: AppState) => void, undoLabel?: string) => {
      const prev = stateRef.current;
      const next = structuredClone(prev);
      try {
        fn(next);
      } catch (e) {
        notify((e as Error).message);
        return;
      }
      if (undoLabel) {
        undoStack.current.push({ label: undoLabel, state: prev });
        if (undoStack.current.length > 25) undoStack.current.shift();
        setCanUndo(true);
        notify(undoLabel, true);
      }
      commit(next);
    },
    [commit, notify],
  );

  const undo = useCallback(() => {
    const entry = undoStack.current.pop();
    if (!entry) return;
    // Undo restores the curriculum/content/notes snapshot but keeps any
    // learning evidence recorded since, so undo can never erase progress.
    const cur = stateRef.current;
    commit({ ...entry.state, progressData: cur.progressData });
    setCanUndo(undoStack.current.length > 0);
    notify(`Undone: ${entry.label}`);
  }, [commit, notify]);

  const log = useCallback(
    (kind: ActivityKind, detail: string, nodeId?: ID, subjectId?: ID) => {
      mutate((s) => {
        const sid = subjectId ?? (nodeId ? s.curriculum.nodes[nodeId]?.subjectId : undefined);
        s.progressData.activity.push({ id: uid('ev'), at: new Date().toISOString(), kind, nodeId, subjectId: sid, detail });
        if (s.progressData.activity.length > 5000) s.progressData.activity.splice(0, s.progressData.activity.length - 5000);
        if (nodeId) {
          const p = (s.progressData.progress[nodeId] ??= emptyProgress(nodeId));
          p.lastStudiedAt = new Date().toISOString();
        }
      });
    },
    [mutate],
  );

  const touchProgress = useCallback(
    (nodeId: ID, fn: (p: NodeProgress) => void) => {
      mutate((s) => {
        const p = (s.progressData.progress[nodeId] ??= emptyProgress(nodeId));
        fn(p);
      });
    },
    [mutate],
  );

  const replaceState = useCallback(
    (s: AppState, message: string) => {
      undoStack.current.push({ label: 'replace all data', state: stateRef.current });
      setCanUndo(true);
      commit(s);
      notify(message);
    },
    [commit, notify],
  );

  // Debounced persistence.
  useEffect(() => {
    const t = setTimeout(() => setSaveError(saveState(state)), 250);
    return () => clearTimeout(t);
  }, [state]);

  const attemptIndex = useMemo(() => indexAttempts(state.progressData.attempts), [state.progressData.attempts]);
  const reports = useMemo(
    () => evaluateAll(state, attemptIndex),
    // Mastery depends on curriculum, questions, progress and settings.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [state.curriculum.nodes, state.content, state.progressData, state.settings.mastery, attemptIndex],
  );

  const value: StoreValue = {
    state,
    reports,
    attemptIndex,
    mutate,
    undo,
    canUndo,
    log,
    touchProgress,
    replaceState,
    toasts,
    notify: (m) => notify(m),
    dismiss: (id) => setToasts((t) => t.filter((x) => x.id !== id)),
    saveError,
    loadWarnings: initial.warnings,
    loadedFrom: initial.source,
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore(): StoreValue {
  const v = useContext(Ctx);
  if (!v) throw new Error('useStore must be used inside StoreProvider');
  return v;
}
