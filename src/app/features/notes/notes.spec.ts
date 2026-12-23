import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { Language } from '../../core/language';
import { NoteProgress } from '../../core/note-progress';
import { LessonText } from '../../data/lessons';
import { NOTE_TITLES, Note, loadGlossary, loadNote } from '../../data/notes';
import { QuestionBank } from '../../data/question-bank';
import { DOMAINS, SECTIONS } from '../../data/schema';
import { Notes } from './notes';

const KEYS = ['ai901-notes', 'ai901-lang'];
const SKILLS = DOMAINS.flatMap((d) => d.subs.map((s) => s.id));

describe('Notes', () => {
  let fixture: ComponentFixture<Notes>;
  const el = () => fixture.nativeElement as HTMLElement;

  beforeEach(async () => {
    KEYS.forEach((key) => localStorage.removeItem(key));
    await TestBed.configureTestingModule({
      imports: [Notes],
      providers: [provideZonelessChangeDetection(), provideRouter([{ path: 'notes', component: Notes }])],
    }).compileComponents();
    fixture = TestBed.createComponent(Notes);
  });

  afterEach(() => KEYS.forEach((key) => localStorage.removeItem(key)));

  const prose = (n: Note): LessonText[] => [
    n.main,
    ...n.explain,
    ...n.deep,
    ...n.how,
    n.example.text,
    ...n.mistakes.flatMap((m) => [m.wrong, m.right]),
    ...n.compare.map((c) => c.text),
    ...n.exam,
  ];
  const words = (texts: LessonText[], lang: 'en' | 'ro') =>
    texts.map((t) => (typeof t === 'string' ? t : t[lang])).join(' ').split(/\s+/).length;

  it('has a detailed note in both languages for every official skill', async () => {
    expect(Object.keys(NOTE_TITLES).sort()).toEqual([...SKILLS].sort());
    for (const id of SKILLS) {
      const note = await loadNote(id);
      if (!note) {
        fail(`no note for ${id}`);
        continue;
      }
      expect(note.id).toBe(id);
      expect(words(prose(note), 'en')).withContext(`${id} English`).toBeGreaterThanOrEqual(300);
      expect(words(prose(note), 'ro')).withContext(`${id} Roman Urdu`).toBeGreaterThanOrEqual(300);
      expect(note.mistakes.length).withContext(id).toBeGreaterThanOrEqual(2);
      expect(note.exam.length).withContext(id).toBeGreaterThanOrEqual(2);
      expect(note.refs.every((r) => r.startsWith('https://learn.microsoft.com/en-us/'))).withContext(id).toBeTrue();
      for (const t of [note.main, ...note.explain, ...note.deep]) {
        expect(typeof t === 'object' && t.en !== t.ro).withContext(`${id}: ${JSON.stringify(t)}`).toBeTrue();
      }
    }
  });

  it('has complete topics in both languages', async () => {
    const both = (t: LessonText) => (typeof t === 'string' ? !!t : !!t.en && !!t.ro);
    for (const id of SKILLS) {
      for (const topic of (await loadNote(id))?.topics ?? []) {
        const texts = [
          topic.title,
          ...topic.text,
          ...(topic.terms ?? []).flatMap((c) => [c.term, c.text]),
          ...(topic.flows ?? []).flatMap((f) => [f.title, ...f.steps.flatMap((s) => (s.text ? [s.title, s.text] : [s.title]))]),
        ];
        expect(texts.every(both)).withContext(id).toBeTrue();
        expect(topic.text.every((t) => typeof t === 'object' && t.en !== t.ro)).withContext(id).toBeTrue();
        expect((topic.flows ?? []).every((f) => f.steps.length >= 3)).withContext(id).toBeTrue();
      }
    }
  });

  it('has a sorted glossary whose terms point to existing notes', async () => {
    const entries = await loadGlossary();
    const terms = entries.map((e) => e.term.toLowerCase());
    expect(entries.length).toBeGreaterThanOrEqual(60);
    expect(new Set(terms).size).toBe(terms.length);
    expect(terms).toEqual([...terms].sort((a, b) => a.localeCompare(b)));
    for (const e of entries) expect(SKILLS.includes(e.note) && !!e.en && !!e.ro).withContext(e.term).toBeTrue();
  });

  it('opens the first note, lists all skills and shows the requested one', async () => {
    await fixture.whenStable();
    expect(el().querySelector('h1')?.textContent).toContain('Fairness');
    expect(el().querySelectorAll('.sidebar a').length).toBe(SKILLS.length + 4);
    expect(el().querySelectorAll('.sidebar h3').length).toBe(SECTIONS.length);
    fixture.componentRef.setInput('n', 'genai-how');
    await fixture.whenStable();
    expect(el().querySelector('h1')?.textContent).toContain('How generative models work');
    expect(el().querySelector('app-diagram figcaption')?.textContent).toContain('one token at a time');
    expect(el().querySelector('app-flow-diagram')?.querySelectorAll('li').length).toBe(5);
    expect([...el().querySelectorAll('.topic h2')].map((h) => h.textContent?.trim())).toContain('The RAG pipeline in detail');
    expect(el().querySelector('.sidebar a.active')?.textContent).toContain('How generative models work');
  });

  it('remembers a read note', async () => {
    fixture.componentRef.setInput('n', 'prompts');
    await fixture.whenStable();
    el().querySelector<HTMLInputElement>('app-note-view input[type=checkbox]')?.click();
    await fixture.whenStable();
    expect(TestBed.inject(NoteProgress).isRead('prompts')).toBeTrue();
    expect(JSON.parse(localStorage.getItem('ai901-notes') ?? '[]')).toEqual(['prompts']);
    expect(el().querySelector('.sidebar p')?.textContent).toContain(`1 of ${SKILLS.length}`);
  });

  it('asks three questions about the skill', async () => {
    localStorage.removeItem('ai901-progress');
    fixture.componentRef.setInput('n', 'prompts');
    await fixture.whenStable();
    const start = () => [...el().querySelectorAll<HTMLButtonElement>('app-skill-check button')].find((b) => b.textContent?.trim() === 'Start');
    start()?.click();
    await TestBed.inject(QuestionBank).loadDomain('D2');
    await fixture.whenStable();
    expect(el().querySelector('app-skill-check')?.textContent).toContain('of 3');
    [...el().querySelectorAll<HTMLButtonElement>('app-skill-check button')].find((b) => b.textContent?.trim() === 'End practice')?.click();
    await fixture.whenStable();
    el().querySelector<HTMLButtonElement>('app-skill-check .confirm .btn.primary')?.click();
    await fixture.whenStable();
    expect(el().querySelector('app-skill-check [role=status]')?.textContent).toContain('0 of 3 correct.');
    fixture.componentRef.setInput('n', 'genai-how');
    await fixture.whenStable();
    expect(start()).withContext('another note starts fresh').toBeDefined();
  });

  it('moves to the next note', async () => {
    const navigate = spyOn(TestBed.inject(Router), 'navigate').and.resolveTo(true);
    await fixture.whenStable();
    el().querySelector<HTMLButtonElement>('.pager .next')?.click();
    expect(navigate).toHaveBeenCalledWith(['/notes'], { queryParams: { n: SECTIONS[0].subs[1] } });
  });

  it('searches all notes and opens a result', async () => {
    await fixture.whenStable();
    const input = el().querySelector<HTMLInputElement>('.content input[type=search]');
    if (!input) return fail('no search');
    input.value = 'operation-location';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    const results = [...el().querySelectorAll<HTMLAnchorElement>('app-note-results a.card')];
    expect(results[0].getAttribute('href')).toBe('/notes?n=cu-app');
    expect(results[0].querySelector('.hit')?.textContent).toBe('Operation-Location');
    expect(el().querySelector('app-note-view')).toBeNull();
    results[0].click();
    await fixture.whenStable();
    expect(el().querySelector('app-note-results')).toBeNull();
    // A hit inside a word stays one word.
    input.value = 'guardrail';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(el().querySelector('app-note-results a.card')?.textContent?.toLowerCase()).toContain('guardrails');
  });

  it('filters the glossary and switches to Roman Urdu', async () => {
    fixture.componentRef.setInput('n', 'glossary');
    await fixture.whenStable();
    const input = el().querySelector<HTMLInputElement>('app-glossary-view input[type=search]');
    if (!input) return fail('no filter');
    input.value = 'hallucination';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(el().querySelectorAll('app-glossary-view dt').length).toBe(1);
    TestBed.inject(Language).set('ro');
    await fixture.whenStable();
    expect(el().querySelector('app-glossary-view dd')?.textContent).toContain('yaqeen dilane wala');
  });
});
