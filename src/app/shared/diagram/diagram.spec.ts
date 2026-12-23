import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Language } from '../../core/language';
import { DIAGRAMS } from '../../data/diagrams';
import { LessonText } from '../../data/lessons';
import { Diagram } from './diagram';

describe('Diagram', () => {
  let fixture: ComponentFixture<Diagram>;
  const el = () => fixture.nativeElement as HTMLElement;
  const show = async (id: string) => {
    fixture.componentRef.setInput('id', id);
    await fixture.whenStable();
  };

  beforeEach(() => {
    localStorage.removeItem('ai901-lang');
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    fixture = TestBed.createComponent(Diagram);
  });

  afterEach(() => localStorage.removeItem('ai901-lang'));

  it('draws every diagram in both languages, with title, caption and content', async () => {
    for (const lang of ['en', 'ro'] as const) {
      const pick = (t: LessonText) => (typeof t === 'string' ? t : t[lang]);
      TestBed.inject(Language).set(lang);
      for (const d of DIAGRAMS) {
        await show(d.id);
        const text = el().querySelector('figure')?.textContent ?? '';
        expect(text).withContext(d.id).toContain(pick(d.title));
        expect(text).withContext(d.id).toContain(pick(d.caption));
        expect(text.length).withContext(`${d.id} has no content`).toBeGreaterThan(pick(d.title).length + pick(d.caption).length + 20);
      }
    }
  });

  it('shows nothing for an unknown id', async () => {
    await show('unknown');
    expect(el().querySelector('figure')).toBeNull();
  });

  it('names both sides of a message for screen readers and marks answers', async () => {
    await show('function-calling');
    const items = [...el().querySelectorAll('li')];
    expect(items[0].querySelector('.who')?.textContent).toBe('Your app → Agent');
    expect(items.map((li) => li.classList.contains('reply'))).toEqual([false, true, false, true, false, true]);
  });

  it('gives a table row and column headers', async () => {
    await show('deployment-matrix');
    expect(el().querySelectorAll('th[scope=col]').length).toBe(3);
    expect(el().querySelectorAll('th[scope=row]').length).toBe(3);
  });
});
