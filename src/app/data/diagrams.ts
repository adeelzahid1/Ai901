import { D1_DIAGRAMS } from './diagrams/d1';
import { D2_DIAGRAMS } from './diagrams/d2';
import { DiagramData, WalkStep } from './diagrams/types';
import { D1_WALKS } from './diagrams/walks1';
import { D2_WALKS } from './diagrams/walks2';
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

const WALKS = new Map(
  Object.entries({ ...D1_WALKS, ...D2_WALKS }).map(([id, steps]) => [id, steps.map((s, i): WalkStep => (typeof s === 'object' && 'on' in s ? s : { text: s, on: [i] }))]),
);
const NO_WALK: readonly WalkStep[] = [];

/** The steps of a diagram with their explanations. */
export function walkOf(id: string): readonly WalkStep[] {
  return WALKS.get(id) ?? NO_WALK;
}

/** How many parts a step can light up. The numbers follow the reading order. */
export function partCount(d: DiagramData): number {
  switch (d.kind) {
    case 'flow':
      return d.steps.length;
    case 'ring':
      // The boxes, then the center, the exit and the way back.
      return d.steps.length + 3;
    case 'ladder':
      return d.rungs.length + 1;
    case 'nest':
      return d.levels.length;
    case 'fan':
      return (d.source ? 1 : 0) + d.branches.length + (d.targets?.length ?? 0);
    case 'lanes':
      return d.messages.length;
    case 'matrix':
      // The rows, then the columns.
      return d.rows.length + d.cols.length;
    case 'routes':
      return d.rows.length;
    case 'tracks':
      return d.first.steps.length + 1 + d.second.steps.length;
    case 'anatomy':
      return d.groups.reduce((sum, g) => sum + g.parts.length, 0);
    case 'bars':
    case 'map':
      return d.groups.length;
    case 'picture':
      return d.panels.length;
  }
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
