import { DIAGRAMS, diagramById, diagramTexts } from './diagrams';
import { DiagramData } from './diagrams/types';
import { Lesson, loadLesson } from './lessons';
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
