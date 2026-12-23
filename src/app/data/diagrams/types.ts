import { LessonText } from '../lessons';

/** Color of a box: accent is the normal one, the others carry a meaning. */
export type Tone = 'accent' | 'plain' | 'ok' | 'warn' | 'bad';

/** A box with a title and an optional second line. */
export interface Box {
  title: LessonText;
  text?: LessonText;
  tone?: Tone;
}

/** What goes into or comes out of a workload or model. */
export type MediaIcon = 'text' | 'image' | 'audio' | 'video' | 'file' | 'data' | 'numbers' | 'action';

/** One step of the walk through a diagram. */
export interface WalkStep {
  /** Says more than the boxes do: a reason, an example or a trap. Backticks mark code. */
  text: LessonText;
  /** The parts that light up, counted in reading order (`partCount` in diagrams.ts). */
  on: readonly number[];
}

/** The steps of one diagram. A step that is only a text lights up the part with the same number. */
export type Walk = (LessonText | WalkStep)[];

/** A step that lights up other parts than the one with its own number. */
export const at = (on: number[], en: string, ro: string): WalkStep => ({ on, text: { en, ro } });

interface DiagramBase {
  id: string;
  /** Skill whose note explains the diagram best; also decides the study section. */
  note: string;
  title: LessonText;
  /** One sentence that says what to learn from the picture. */
  caption: LessonText;
}

/** Steps from left to right. */
export interface FlowData extends DiagramBase {
  kind: 'flow';
  steps: Box[];
}

/** Boxes around a center: a loop with arrows, or parts of one thing without them. */
export interface RingData extends DiagramBase {
  kind: 'ring';
  center: Box;
  steps: Box[];
  /** Text of the way back to the first step. Without it there are no arrows. */
  loop?: LessonText;
  exit?: Box;
}

/** Questions from top to bottom; one answer leads to a result, the other one to the next question. */
export interface LadderData extends DiagramBase {
  kind: 'ladder';
  /** Answer that leads to the result of a question. */
  hit: 'yes' | 'no';
  rungs: { ask: LessonText; then: Box }[];
  last: Box;
}

/** Boxes inside boxes, from outside to inside. */
export interface NestData extends DiagramBase {
  kind: 'nest';
  levels: Box[];
}

/** One start that splits into several ways, which can meet again. */
export interface FanData extends DiagramBase {
  kind: 'fan';
  source?: Box;
  branches: { title: LessonText; text?: LessonText; steps: Box[] }[];
  targets?: Box[];
}

/** Who sends what to whom, from top to bottom. */
export interface LanesData extends DiagramBase {
  kind: 'lanes';
  actors: LessonText[];
  /**
   * `from` and `to` are positions in `actors`; the same number means work inside one actor.
   * An answer has a dashed line. Without `reply`, an arrow that points left counts as an answer.
   */
  messages: { from: number; to: number; text: LessonText; repeat?: boolean; reply?: boolean }[];
}

/** A table that is read by row and column. */
export interface MatrixData extends DiagramBase {
  kind: 'matrix';
  corner: LessonText;
  cols: LessonText[];
  rows: { head: Box; cells: Box[] }[];
}

/** Rows of input, tool and output. */
export interface RoutesData extends DiagramBase {
  kind: 'routes';
  heads: [LessonText, LessonText, LessonText];
  rows: { from: Media; via: Box; to: Media }[];
}

export interface Media {
  icon: MediaIcon;
  label: LessonText;
}

/** Two flows that share one part: the first one fills it, the second one uses it. */
export interface TracksData extends DiagramBase {
  kind: 'tracks';
  first: { title: LessonText; steps: Box[] };
  shared: Box;
  second: { title: LessonText; steps: Box[] };
}

/** The named parts of a prompt, a message or a text. */
export interface AnatomyData extends DiagramBase {
  kind: 'anatomy';
  groups: { title: LessonText; tone: Tone; parts: { label: LessonText; text: LessonText }[] }[];
}

/** Shares in percent, side by side for comparison. */
export interface BarsData extends DiagramBase {
  kind: 'bars';
  groups: {
    title: LessonText;
    text?: LessonText;
    bars: { label: LessonText; value: number; tone?: 'bad'; /** Shown, but not used. */ off?: boolean }[];
  }[];
}

/** Words as points: near means similar. Positions are percentages. */
export interface MapData extends DiagramBase {
  kind: 'map';
  groups: { label: LessonText; x: number; y: number; points: { label: LessonText; x: number; y: number }[] }[];
}

/** Drawn panels with a text below each one. */
export interface PictureData extends DiagramBase {
  kind: 'picture';
  picture: 'vision' | 'diffusion' | 'invoice';
  panels: Box[];
}

export type DiagramData =
  | FlowData
  | RingData
  | LadderData
  | NestData
  | FanData
  | LanesData
  | MatrixData
  | RoutesData
  | TracksData
  | AnatomyData
  | BarsData
  | MapData
  | PictureData;

/** Text that differs between English and Roman Urdu. */
export const tr = (en: string, ro: string): LessonText => ({ en, ro });
