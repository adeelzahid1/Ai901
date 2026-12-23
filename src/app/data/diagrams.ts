import { D1_DIAGRAMS } from './diagrams/d1';
import { D2_DIAGRAMS } from './diagrams/d2';
import { DiagramData } from './diagrams/types';
import { LessonText } from './lessons';

/**
 * Every diagram of the portal, in the order of the study sections. Lessons, notes and note topics
 * name the ones they show in their `diagrams` list.
 */
export const DIAGRAMS: readonly DiagramData[] = [...D1_DIAGRAMS, ...D2_DIAGRAMS];

const BY_ID = new Map(DIAGRAMS.map((d) => [d.id, d]));

export function diagramById(id: string): DiagramData | null {
  return BY_ID.get(id) ?? null;
}

function isText(value: object): value is { en: string; ro: string } {
  return 'en' in value && 'ro' in value;
}

const NOT_TEXT = new Set(['id', 'note', 'kind', 'tone', 'icon', 'hit', 'picture']);

/** Every text inside a diagram, for the search and the tests. */
export function diagramTexts(diagram: DiagramData): LessonText[] {
  const collect = (value: unknown): LessonText[] => {
    if (typeof value === 'string') return [value];
    if (Array.isArray(value)) return value.flatMap(collect);
    if (typeof value !== 'object' || value === null) return [];
    if (isText(value)) return [value];
    return Object.entries(value).flatMap(([key, v]) => (NOT_TEXT.has(key) ? [] : collect(v)));
  };
  return collect(diagram);
}
