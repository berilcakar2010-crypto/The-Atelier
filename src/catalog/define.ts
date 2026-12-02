/** Compact authoring helpers for catalog data. Pure; used only by the data files. */
import type { CatalogCourse, CourseKind, CourseRelation, DepthLevel, FrameworkMeta, OutlineSource, OutlineUnit, RelationKind } from './types';

const LEVEL_CODE: Record<string, DepthLevel> = {
  F: 'foundation',
  I: 'intermediate',
  U: 'undergraduate',
  A: 'advanced-undergraduate',
  G: 'graduate',
  R: 'research',
};

/** "IU" → ['intermediate', 'undergraduate'] */
export function levels(code: string): DepthLevel[] {
  return code.split('').map((c) => {
    const l = LEVEL_CODE[c];
    if (!l) throw new Error(`Unknown level code ${c}`);
    return l;
  });
}

/**
 * Outline lines: "Unit title" or "Unit title :: topic; topic; topic".
 */
export function outline(lines: string[]): OutlineUnit[] {
  return lines.map((line) => {
    const [title, rest] = line.split('::');
    return {
      title: title.trim(),
      topics: rest
        ? rest
            .split(';')
            .map((t) => t.trim())
            .filter(Boolean)
        : [],
    };
  });
}

/** "prerequisite:linear-algebra, applies:machine-learning" */
export function relations(spec: string): CourseRelation[] {
  if (!spec.trim()) return [];
  return spec.split(',').map((part) => {
    const [kind, to] = part.trim().split(':');
    return { kind: kind as RelationKind, to: to.trim() };
  });
}

export interface CourseOpts {
  kind?: CourseKind;
  lv: string;
  sum: string;
  units?: string[];
  src?: OutlineSource;
  rel?: string;
  tags?: string[];
  subjectId?: string;
  priority?: boolean;
  framework?: FrameworkMeta;
  alsoIn?: string[];
  topicTemplate?: string[];
}

/** Builds a course record for one department. */
export function dept(facultyId: string, departmentId: string) {
  return (id: string, title: string, o: CourseOpts): CatalogCourse => ({
    id,
    title,
    facultyId,
    departmentId,
    kind: o.kind ?? 'core',
    levels: levels(o.lv),
    summary: o.sum,
    subjectId: o.subjectId,
    outline: o.units ? outline(o.units) : [],
    outlineSource: o.src ?? (o.units?.length ? 'authored' : 'pending'),
    framework: o.framework,
    relations: relations(o.rel ?? ''),
    tags: o.tags ?? [],
    priority: o.priority,
    alsoIn: o.alsoIn,
    topicTemplate: o.topicTemplate,
  });
}
