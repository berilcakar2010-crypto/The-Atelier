/**
 * Domain model for The Atelier.
 *
 * The model is deliberately subject-agnostic: AP Biology, AP Calculus BC and
 * AP Statistics are just seed data that use these same shapes. Nothing in the
 * UI is allowed to depend on a particular subject id.
 *
 * Storage is split into independent slices (curriculum, content, progress,
 * notes, settings) so that, for example, a curriculum edit can never overwrite
 * learning progress and vice versa.
 */

import type { SubjectPlacement } from '../catalog/types';

export type ID = string;
export type ISODate = string;

/* ------------------------------------------------------------------ */
/* Provenance: where a piece of academic content came from             */
/* ------------------------------------------------------------------ */

/**
 * - `scope-reference`: structure follows an official framework (e.g. a College
 *   Board Course and Exam Description). Titles only; explanations are not
 *   taken from the framework.
 * - `authored`: written for The Atelier's seed content. Carefully checked, but
 *   NOT independently verified by a subject-matter reviewer.
 * - `user`: created or edited by the learner.
 * - `draft`: produced by a generator (outline parser or a future AI service)
 *   and still waiting in the review queue. Never shown as curriculum until
 *   accepted.
 */
export type Provenance = 'scope-reference' | 'authored' | 'user' | 'draft';

export interface Reference {
  id: ID;
  title: string;
  author?: string;
  url?: string;
  note?: string;
}

/* ------------------------------------------------------------------ */
/* Curriculum                                                          */
/* ------------------------------------------------------------------ */

export type AcademicLevel =
  | 'Foundational'
  | 'High school'
  | 'AP / first-year university'
  | 'University (upper division)'
  | 'Graduate'
  | 'Independent research';

export type SubjectCategory =
  | 'Life sciences'
  | 'Mathematics'
  | 'Statistics & data'
  | 'Physical sciences'
  | 'Computing'
  | 'Humanities'
  | 'Social sciences'
  | 'Engineering'
  | 'Languages'
  | 'Interdisciplinary'
  | 'Other';

/** Names of the hand-drawn emblems in components/illustrations. */
export type EmblemKey =
  | 'atom'
  | 'flasks'
  | 'microscope'
  | 'helix'
  | 'curve'
  | 'bell'
  | 'compass'
  | 'book'
  | 'leaf'
  | 'owl'
  | 'lattice'
  | 'gear'
  | 'scales'
  | 'quill';

export interface Subject {
  id: ID;
  name: string;
  shortName: string;
  description: string;
  level: AcademicLevel;
  category: SubjectCategory;
  objectives: string[];
  scope: string;
  priorKnowledge: string;
  targetProficiency: string;
  weeklyHours: number;
  references: Reference[];
  /** Top-level nodes (normally courses), in order. */
  rootIds: ID[];
  emblem: EmblemKey;
  provenance: Provenance;
  /** Where this subject sits in the academic catalog (faculty, department, levels). Optional: older saves have none. */
  catalog?: SubjectPlacement;
  createdAt: ISODate;
  updatedAt: ISODate;
}

/**
 * Hierarchy: Academy → Subject → Course → Unit → Chapter → Topic → Subtopic.
 * Learning objectives, activities and assessments hang off any node.
 */
export type NodeKind = 'course' | 'unit' | 'chapter' | 'topic' | 'subtopic';

export const NODE_KINDS: NodeKind[] = ['course', 'unit', 'chapter', 'topic', 'subtopic'];

export const CHILD_KIND: Record<NodeKind, NodeKind | null> = {
  course: 'unit',
  unit: 'chapter',
  chapter: 'topic',
  topic: 'subtopic',
  subtopic: null,
};

export interface Objective {
  id: ID;
  text: string;
  code?: string;
}

export interface CurriculumNode {
  id: ID;
  subjectId: ID;
  parentId: ID | null;
  kind: NodeKind;
  /** Display code, e.g. "3.2". Optional and user-editable. */
  code?: string;
  title: string;
  summary: string;
  childIds: ID[];
  /** Nodes that should be understood before this one (any level, same or other subject). */
  prerequisiteIds: ID[];
  optional: boolean;
  /** University-level extension beyond the AP scope. */
  advanced: boolean;
  objectives: Objective[];
  /** Key vocabulary introduced at this node. */
  terminology: string[];
  estMinutes: number;
  references: Reference[];
  notes: string;
  /** Why this node sits where it does in the sequence. */
  rationale: string;
  lessonId?: ID;
  simulationIds: string[];
  questionIds: ID[];
  provenance: Provenance;
  /** Manually dragged position in the learning-path graph. */
  position?: { x: number; y: number };
  createdAt: ISODate;
  updatedAt: ISODate;
}

/* ------------------------------------------------------------------ */
/* Lesson content                                                      */
/* ------------------------------------------------------------------ */

export type FigureKey =
  | 'enzyme-active-site'
  | 'energy-profile'
  | 'secant-tangent'
  | 'riemann-plate'
  | 'sampling-plate'
  | 'membrane'
  | 'plant-habit'
  | 'plant-cell'
  | 'tissue-systems'
  | 'root-section'
  | 'stem-sections'
  | 'leaf-section'
  | 'stomata'
  | 'flower-section'
  | 'seed-fruit'
  | 'transport-plate'
  | 'land-plant-tree'
  | 'life-cycle'
  | 'pathways-plate'
  | 'foxglove'
  | 'willow'
  | 'belladonna'
  | 'poppy-capsule'
  | 'lookalikes'
  | 'branches-tree'
  | 'argument-map'
  | 'cave-allegory'
  | 'square-of-opposition'
  | 'kant-grid'
  | 'dialectic-triad'
  | 'ship-theseus'
  | 'jtb-venn'
  | 'mind-body'
  | 'trolley'
  | 'veil-of-ignorance'
  | 'philosophers-timeline';

export type LessonBlock =
  | { type: 'heading'; text: string }
  | { type: 'text'; md: string }
  | { type: 'math'; tex: string; caption?: string }
  | { type: 'definition'; term: string; md: string }
  | { type: 'derivation'; title: string; steps: { tex: string; note: string }[] }
  | { type: 'example'; title: string; md: string; solution: string }
  | { type: 'misconception'; claim: string; md: string }
  | { type: 'advanced'; title: string; md: string }
  | { type: 'figure'; figure: FigureKey; caption: string }
  | { type: 'assumption'; md: string }
  /** Safety notice, e.g. on poisonous plants: educational content, not medical advice. */
  | { type: 'safety'; md: string }
  | { type: 'connection'; md: string; nodeIds: ID[] };

export interface GuidedStep {
  prompt: string;
  hint: string;
  check: AnswerCheck;
  explanation: string;
}

export interface GuidedActivity {
  id: ID;
  title: string;
  intro: string;
  steps: GuidedStep[];
}

export interface Lesson {
  id: ID;
  nodeId: ID;
  title: string;
  blocks: LessonBlock[];
  guided: GuidedActivity[];
  references: Reference[];
  provenance: Provenance;
  updatedAt: ISODate;
}

/* ------------------------------------------------------------------ */
/* Assessment                                                          */
/* ------------------------------------------------------------------ */

export type QuestionType = 'mcq' | 'numeric' | 'explain';
export type Skill = 'concept' | 'application' | 'interpretation' | 'transfer';

export type AnswerCheck =
  | { kind: 'choice'; correctId: string; options: { id: string; text: string }[] }
  | { kind: 'numeric'; value: number; tolerance: number; unit?: string };

export interface Option {
  id: string;
  text: string;
  /** Why this option is right or wrong. Shown after answering. */
  why: string;
}

export interface Question {
  id: ID;
  nodeIds: ID[];
  type: QuestionType;
  skill: Skill;
  difficulty: 1 | 2 | 3;
  stem: string;
  options?: Option[];
  correctOptionId?: string;
  answer?: number;
  tolerance?: number;
  unit?: string;
  /** Worked solution (markdown + $math$). */
  solution: string;
  concept: string;
  misconception?: string;
  /** For `explain` questions: points a complete answer must make. */
  rubric?: string[];
  /** For `explain` questions: terms whose presence is checked deterministically. */
  keyTerms?: string[];
  /** For `explain` questions used in oral examination. */
  followUps?: string[];
  provenance: Provenance;
}

export type AttemptMode = 'guided' | 'independent' | 'cumulative' | 'oral';

export interface Attempt {
  id: ID;
  questionId: ID;
  nodeId: ID;
  at: ISODate;
  mode: AttemptMode;
  /** 0..1 */
  score: number;
  correct: boolean;
  response: string;
  /** True when the learner graded themselves against a rubric. */
  selfAssessed: boolean;
}

/* ------------------------------------------------------------------ */
/* Progress & mastery                                                  */
/* ------------------------------------------------------------------ */

export type MasteryState =
  | 'not-started'
  | 'exploring'
  | 'learning'
  | 'practicing'
  | 'under-review'
  | 'mastered';

export const MASTERY_ORDER: MasteryState[] = [
  'not-started',
  'exploring',
  'learning',
  'practicing',
  'under-review',
  'mastered',
];

export const MASTERY_LABEL: Record<MasteryState, string> = {
  'not-started': 'Not started',
  exploring: 'Exploring',
  learning: 'Learning',
  practicing: 'Practicing',
  'under-review': 'Under review',
  mastered: 'Mastered',
};

export interface NodeProgress {
  nodeId: ID;
  theoryOpenedAt?: ISODate;
  exploredAt?: ISODate;
  /** Learner says they finished reading the lesson. Not the same as mastery. */
  lessonCompletedAt?: ISODate;
  guidedCompleted: ID[];
  /** Learner marked the topic complete in the curriculum editor. */
  markedComplete?: boolean;
  /** Learner says they already know this; recommendations treat it as satisfied. */
  prerequisiteWaived?: boolean;
  override?: { state: MasteryState; note: string; at: ISODate };
  lastStudiedAt?: ISODate;
}

export interface MasteryCriteria {
  /** Minimum independently-answered questions before mastery is possible. */
  minIndependent: number;
  /** Accuracy needed on the most recent independent attempts. */
  accuracy: number;
  /** Require at least one correct `transfer` or `interpretation` question. */
  requireTransfer: boolean;
  /** A successful attempt must come at least this many days after the first qualifying one. */
  retentionDays: number;
  /** After this many days without a correct answer a mastered topic goes back to review. */
  reviewIntervalDays: number;
}

export type ActivityKind =
  | 'theory'
  | 'explore'
  | 'guided'
  | 'assessment'
  | 'lab'
  | 'notebook'
  | 'curriculum'
  | 'library';

export interface ActivityEvent {
  id: ID;
  at: ISODate;
  kind: ActivityKind;
  nodeId?: ID;
  subjectId?: ID;
  detail: string;
}

/* ------------------------------------------------------------------ */
/* Goals, notebook, library, drafts                                    */
/* ------------------------------------------------------------------ */

export type GoalKind = 'long-term' | 'subject' | 'milestone' | 'research';

export interface Goal {
  id: ID;
  title: string;
  kind: GoalKind;
  subjectId?: ID;
  targetDate?: string;
  notes: string;
  done: boolean;
  createdAt: ISODate;
}

export interface NotebookEntry {
  id: ID;
  title: string;
  simulationId?: string;
  nodeId?: ID;
  researchQuestion: string;
  hypothesis: string;
  background: string;
  design: string;
  independentVars: string;
  dependentVars: string;
  controlledVars: string;
  procedure: string;
  /** CSV text so it survives export and can be pasted into a spreadsheet. */
  rawData: string;
  calculations: string;
  observations: string;
  results: string;
  discussion: string;
  limitations: string;
  uncertainty: string;
  conclusion: string;
  reflections: string;
  createdAt: ISODate;
  updatedAt: ISODate;
}

export interface LibraryEntry {
  id: ID;
  title: string;
  definition: string;
  body: string;
  equations: string[];
  tags: string[];
  relatedNodeIds: ID[];
  relatedEntryIds: ID[];
  references: Reference[];
  notes: string;
  createdAt: ISODate;
  updatedAt: ISODate;
}

/** Outline the learner typed (or a future AI produced), waiting for review. */
export interface DraftNode {
  title: string;
  kind: NodeKind;
  children: DraftNode[];
}

export interface CurriculumDraft {
  id: ID;
  subjectId: ID;
  parentId: ID | null;
  source: 'outline' | 'ai';
  createdAt: ISODate;
  roots: DraftNode[];
  note: string;
}

/* ------------------------------------------------------------------ */
/* Whole application state                                             */
/* ------------------------------------------------------------------ */

export interface CurriculumSlice {
  subjects: Record<ID, Subject>;
  subjectOrder: ID[];
  nodes: Record<ID, CurriculumNode>;
  drafts: CurriculumDraft[];
}

export interface ContentSlice {
  lessons: Record<ID, Lesson>;
  questions: Record<ID, Question>;
  /** Version of the built-in content that has been merged into this data. */
  pack?: number;
}

export interface ProgressSlice {
  progress: Record<ID, NodeProgress>;
  attempts: Attempt[];
  activity: ActivityEvent[];
}

export interface NotesSlice {
  goals: Goal[];
  notebook: NotebookEntry[];
  library: LibraryEntry[];
  bookmarks: ID[];
}

export interface SettingsSlice {
  mastery: MasteryCriteria;
  learnerName: string;
}

export interface AppState {
  schemaVersion: number;
  curriculum: CurriculumSlice;
  content: ContentSlice;
  progressData: ProgressSlice;
  notes: NotesSlice;
  settings: SettingsSlice;
}
