import type { ComponentType } from 'react';
import type { EmblemKey } from '../domain/types';

/** What a simulation hands to the research notebook when the learner records a run. */
export interface SimRecord {
  title: string;
  params: Record<string, string | number>;
  /** CSV with a header row. */
  csv: string;
  observations: string;
  calculations: string;
}

export interface SimProps {
  /** Called on the first meaningful interaction (counts as "exploration" evidence). */
  onInteract: () => void;
  /** Send the current run to the research notebook. */
  onRecord: (r: SimRecord) => void;
}

export type Discipline = 'Biology' | 'Botany' | 'Chemistry' | 'Mathematics' | 'Statistics' | 'Philosophy' | 'Physics' | 'Computing' | 'Research' | 'History';

export interface SimulationMeta {
  id: string;
  title: string;
  discipline: Discipline;
  emblem: EmblemKey;
  summary: string;
  researchQuestion: string;
  hypothesisPrompt: string;
  independent: string;
  dependent: string;
  controlled: string;
  procedure: string[];
  /** Simplifications and idealisations the model makes. Always displayed. */
  assumptions: string[];
  component: ComponentType<SimProps>;
  /** A step-by-step bench game rather than a free-form explorer. */
  handsOn?: boolean;
}
