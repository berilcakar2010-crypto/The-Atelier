/**
 * The academic catalog: Academy → Faculty → Department → Course.
 *
 * The catalog is data, not pages. A faculty, department or course is added by
 * adding a record here (or, for the learner's own courses, by placing a
 * subject in a department), never by writing a new component.
 *
 * Catalog courses describe *what can be studied*. A course becomes an editable
 * curriculum (course → unit → chapter → topic, with objectives, prerequisites,
 * lessons and assessments) once it is a `Subject` in My Academy: the five
 * built-in subjects already are, and any other course is copied into My
 * Academy from its outline with one click. Ids are stable slugs and never the
 * visible title.
 */
import type { EmblemKey, ID } from '../domain/types';

/** Six pedagogical depth settings. They describe depth of treatment, not accredited degree equivalence. */
export type DepthLevel = 'foundation' | 'intermediate' | 'undergraduate' | 'advanced-undergraduate' | 'graduate' | 'research';

export const DEPTH_LEVELS: DepthLevel[] = ['foundation', 'intermediate', 'undergraduate', 'advanced-undergraduate', 'graduate', 'research'];

export const DEPTH_LABEL: Record<DepthLevel, string> = {
  foundation: 'Foundation',
  intermediate: 'Intermediate',
  undergraduate: 'Undergraduate',
  'advanced-undergraduate': 'Advanced Undergraduate',
  graduate: 'Graduate',
  research: 'Research Level',
};

export interface Faculty {
  id: ID;
  numeral: string;
  name: string;
  motto: string;
  description: string;
  emblem: EmblemKey;
  /** Specialised laboratories this faculty will host (see the laboratory roadmap). */
  laboratories: string[];
}

export interface Department {
  id: ID;
  facultyId: ID;
  name: string;
  description: string;
  /** Departmental motif, so subjects are not all drawn with the same plate. */
  emblem: EmblemKey;
}

/**
 * - `core`: a numbered course of the faculty.
 * - `pathway`: an advanced pathway (graduate/research-oriented).
 * - `ap`: an Advanced Placement course; also listed in the AP Academy.
 */
export type CourseKind = 'core' | 'pathway' | 'ap';

export type RelationKind =
  /** Should be studied before this course. */
  | 'prerequisite'
  /** Same underlying ideas at a different level (e.g. AP ↔ university). Linked, never merged. */
  | 'counterpart'
  /** Takes this course further. */
  | 'extends'
  /** Uses this course's ideas in another discipline. */
  | 'applies'
  /** Reverse of `applies`: this course uses that course's ideas. Derived, not authored. */
  | 'draws-on'
  | 'related';

export const RELATION_LABEL: Record<RelationKind, string> = {
  prerequisite: 'Prerequisite',
  counterpart: 'Counterpart at another level',
  extends: 'Goes further',
  applies: 'Applied in',
  'draws-on': 'Draws on',
  related: 'Related',
};

export interface CourseRelation {
  to: ID;
  kind: RelationKind;
  note?: string;
}

/**
 * Where a unit list came from.
 * - `official`: unit titles of an official framework (AP CED), checked.
 * - `official-unverified`: official unit titles supplied in the brief, not yet checked against the document.
 * - `authored`: an outline written for The Atelier (not taken from any syllabus); review before relying on it.
 * - `pending`: official framework not yet retrieved; intentionally no outline so no outdated units are imported.
 */
export type OutlineSource = 'official' | 'official-unverified' | 'authored' | 'pending';

export interface FrameworkMeta {
  /** e.g. "AP Statistics Course and Exam Description" */
  name: string;
  /** e.g. "2026–27 (revised, five units)" */
  version: string;
  url?: string;
  /** Exam weighting by unit title, where known. */
  weights?: Record<string, string>;
  note?: string;
}

export interface OutlineUnit {
  title: string;
  topics: string[];
}

export interface CatalogCourse {
  id: ID;
  title: string;
  facultyId: ID;
  departmentId: ID;
  kind: CourseKind;
  /** Depth range this course covers, lowest first. */
  levels: DepthLevel[];
  summary: string;
  /** Built-in subject in My Academy that implements this course. */
  subjectId?: ID;
  outline: OutlineUnit[];
  outlineSource: OutlineSource;
  framework?: FrameworkMeta;
  relations: CourseRelation[];
  tags: string[];
  /** Priority course of the first milestone: outline goes down to topics. */
  priority?: boolean;
  /** Also listed in these departments (one course identity, several homes). */
  alsoIn?: ID[];
  /**
   * Lenses every topic of this course is studied through (e.g. World
   * History's "Political systems", "Primary sources" …). They become each
   * topic's learning objectives when the course is copied into My Academy.
   */
  topicTemplate?: string[];
}

/** A concept studied in several courses: one identity, many interpretations. */
export interface ConceptBridge {
  id: ID;
  name: string;
  summary: string;
  views: { courseId: ID; angle: string }[];
}

/** Placement of a learner-created or catalog-copied subject in the catalog. Stored on the subject. */
export interface SubjectPlacement {
  facultyId: ID;
  departmentId: ID;
  /** Built-in catalog course this subject was copied from. */
  courseId?: ID;
  levels: DepthLevel[];
}
