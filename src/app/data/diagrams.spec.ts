import { DIAGRAMS, diagramById, diagramTexts, partCount, walkOf } from './diagrams';
import { DiagramData } from './diagrams/types';
import { D1_WALKS } from './diagrams/walks1';
import { D2_WALKS } from './diagrams/walks2';
import { Lesson, LessonText, loadLesson } from './lessons';
import { Note, loadNote } from './notes';
import { DOMAINS, SECTIONS } from './schema';

const SKILLS = DOMAINS.flatMap((d) => d.subs.map((s) => s.id));

describe('diagrams', () => {
  let notes: Note[];
  let lessons: Lesson[];

  beforeAll(async () => {
    notes = (await Promise.all(SKILLS.map((id) => loadNote(id)))).filter((n) => n !== null);
    lessons = (await Promise.all(SECTIONS.map((s) => loadLesson(s.id)))).filter((l) => l !== null);
  });

  const ofKind = <K extends DiagramData['kind']>(kind: K) =>
    DIAGRAMS.filter((d): d is Extract<DiagramData, { kind: K }> => d.kind === kind);

  it('has unique ids and belongs to an existing skill', () => {
    expect(new Set(DIAGRAMS.map((d) => d.id)).size).toBe(DIAGRAMS.length);
    for (const d of DIAGRAMS) expect(SKILLS).withContext(d.id).toContain(d.note);
    expect(diagramById('generate-loop')?.kind).toBe('ring');
    expect(diagramById('unknown')).toBeNull();
  });

  it('gives every skill a main diagram and every lesson at least one', () => {
    expect(notes.length).toBe(SKILLS.length);
    expect(lessons.length).toBe(SECTIONS.length);
    for (const n of notes) expect(n.diagrams.length).withContext(n.id).toBeGreaterThan(0);
    for (const l of lessons) expect(l.diagrams.length).withContext(l.id).toBeGreaterThan(0);
  });

  it('uses only existing diagrams, and each one in its own note', () => {
    const inNote = (n: Note) => [...n.diagrams, ...(n.topics ?? []).flatMap((t) => t.diagrams ?? [])];
    for (const n of notes) {
      const ids = inNote(n);
      expect(new Set(ids).size).withContext(`${n.id} shows a diagram twice`).toBe(ids.length);
      for (const id of ids) expect(diagramById(id)).withContext(`${n.id}: ${id}`).not.toBeNull();
    }
    for (const l of lessons) {
      expect(new Set(l.diagrams).size).withContext(l.id).toBe(l.diagrams.length);
      for (const id of l.diagrams) expect(diagramById(id)).withContext(`${l.id}: ${id}`).not.toBeNull();
    }
    for (const d of DIAGRAMS) {
      const home = notes.find((n) => n.id === d.note);
      expect(home && inNote(home)).withContext(d.id).toContain(d.id);
    }
  });

  it('has every text in both languages', () => {
    for (const d of DIAGRAMS) {
      const texts = diagramTexts(d);
      expect(texts.length).withContext(d.id).toBeGreaterThan(3);
      for (const t of texts) {
        expect(typeof t === 'string' ? t : t.en && t.ro).withContext(`${d.id}: ${JSON.stringify(t)}`).toBeTruthy();
      }
      expect(typeof d.caption === 'object' && d.caption.en !== d.caption.ro).withContext(d.id).toBeTrue();
    }
  });

  /** A line for a step: in both languages, short enough to read during Play, with closed code marks. */
  const checkLine = (text: LessonText | undefined, where: string) => {
    if (typeof text !== 'object') return fail(`${where}: needs a text in both languages`);
    expect(text.en).withContext(where).not.toBe(text.ro);
    for (const t of [text.en, text.ro]) {
      expect(t.length).withContext(`${where}: ${t}`).toBeGreaterThan(20);
      expect(t.length).withContext(`${where}: ${t}`).toBeLessThan(150);
      expect(t.split('`').length % 2).withContext(`${where}: ${t}`).toBe(1);
    }
  };

  it('explains every diagram step by step, and lights up every part', () => {
    expect(Object.keys({ ...D1_WALKS, ...D2_WALKS }).sort()).toEqual(DIAGRAMS.map((d) => d.id).sort());
    for (const d of DIAGRAMS) {
      const walk = walkOf(d.id);
      expect(walk).withContext('a stable list, or the diagram would start again').toBe(walkOf(d.id));
      expect(walk.length).withContext(d.id).toBeGreaterThan(1);
      walk.forEach((s, i) => checkLine(s.text, `${d.id} ${i + 1}`));
      const lit = new Set(walk.flatMap((s) => s.on));
      for (const part of lit) expect(part >= 0 && part < partCount(d)).withContext(`${d.id}: part ${part}`).toBeTrue();
      const main = d.kind === 'ring' ? d.steps.length : d.kind === 'matrix' ? d.rows.length : partCount(d);
      for (let part = 0; part < main; part++) expect(lit.has(part)).withContext(`${d.id}: part ${part} never lights up`).toBeTrue();
      if (d.kind === 'ring') {
        const n = d.steps.length;
        expect(lit.has(n + 1)).withContext(`${d.id}: exit`).toBe(!!d.exit);
        expect(lit.has(n + 2)).withContext(`${d.id}: way back`).toBe(!!d.loop);
      }
    }
  });

  it('explains every step of the flows in the notes', () => {
    const flows = notes.flatMap((n) => [n.flow, ...(n.topics ?? []).flatMap((t) => t.flows ?? [])].map((flow) => ({ id: n.id, flow })));
    let steps = 0;
    for (const { id, flow } of flows) {
      flow?.steps.forEach((s, i) => checkLine(s.say, `${id}: ${JSON.stringify(flow.title)} ${i + 1}`));
      steps += flow?.steps.length ?? 0;
    }
    expect(steps).toBeGreaterThan(130);
  });

  it('has complete tables, arrows and numbers', () => {
    for (const d of ofKind('matrix')) {
      expect(d.rows.every((r) => r.cells.length === d.cols.length)).withContext(d.id).toBeTrue();
    }
    for (const d of ofKind('lanes')) {
      const valid = (i: number) => Number.isInteger(i) && i >= 0 && i < d.actors.length;
      expect(d.messages.every((m) => valid(m.from) && valid(m.to))).withContext(d.id).toBeTrue();
    }
    for (const g of ofKind('bars').flatMap((d) => d.groups)) {
      const sum = g.bars.reduce((s, b) => s + b.value, 0);
      expect(g.bars.every((b) => b.value > 0 && b.value <= 100)).withContext(JSON.stringify(g.title)).toBeTrue();
      // Token probabilities are parts of 100 percent; the fairness diagram compares groups instead.
      if (g.bars.length > 2) expect(sum).withContext(JSON.stringify(g.title)).toBe(100);
    }
    for (const p of ofKind('map').flatMap((d) => d.groups.flatMap((g) => g.points))) {
      expect(p.x > 0 && p.x < 100 && p.y > 0 && p.y < 100).withContext(JSON.stringify(p.label)).toBeTrue();
    }
  });
});
