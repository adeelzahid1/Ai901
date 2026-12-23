import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Language } from '../../core/language';
import { DIAGRAMS, walkOf } from '../../data/diagrams';
import { LessonText } from '../../data/lessons';
import { Diagram } from './diagram';
import { DiagramPlayback, readingTime } from './diagram-frame';
import { FlowDiagram } from './flow-diagram';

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

  describe('step by step', () => {
    const press = async (label: string, root = el()) => {
      const button = [...root.querySelectorAll<HTMLButtonElement>('app-step-controls button')].find((b) => (b.ariaLabel || b.textContent?.trim()) === label);
      if (!button) return fail(`no button ${label}`);
      button.click();
      await fixture.whenStable();
    };
    const lit = (root = el()) => [...root.querySelectorAll('.is-on')].map((p) => p.textContent?.trim());
    const count = (root = el()) => root.querySelector('.count')?.textContent;
    const lines = (root = el()) => [...root.querySelectorAll('.panel li')];

    it('shows the whole diagram first, then one step after the other', async () => {
      await show('guardrail-path');
      expect(count()).toBe('5 steps');
      expect(lit()).toEqual([]);
      expect(lines().length).toBe(0);
      expect(el().querySelector('.walking')).toBeNull();

      await press('Next step');
      expect(count()).toBe('Step 1 of 5');
      expect(lit()).toEqual(['User input']);
      expect(lines().length).toBe(5);
      expect(lines()[0].getAttribute('aria-current')).toBe('step');

      await press('Step 5 of 5');
      expect(lit()).toEqual(['Answer']);
      expect(el().querySelectorAll('.is-past').length).toBe(4);
      expect(lines()[4].textContent).toBe('A control can also only annotate: then it reports the risk and lets the text pass.');
      expect(lines()[4].querySelector('code')?.textContent).toBe('annotate');
      expect(el().querySelector('[aria-live]')?.textContent).toContain('Step 5 of 5: A control can also only annotate');

      await press('Next step');
      expect(count()).withContext('stays at the end').toBe('Step 5 of 5');
      await press('Previous step');
      expect(count()).toBe('Step 4 of 5');

      await press('Show all');
      expect(count()).toBe('5 steps');
      expect(lit()).toEqual([]);
      expect(lines().length).withContext('explanations stay open').toBe(5);
      await press('Hide steps');
      expect(lines().length).toBe(0);
    });

    it('lights up something in every step of every diagram', async () => {
      for (const d of DIAGRAMS) {
        await show(d.id);
        const steps = walkOf(d.id).length;
        for (let i = 1; i <= steps; i++) {
          await press(`Step ${i} of ${steps}`);
          expect(lit().length).withContext(`${d.id}, step ${i}`).toBeGreaterThan(0);
        }
      }
    });

    it('starts again with the whole picture when the diagram changes', async () => {
      await show('guardrail-path');
      await press('Next step');
      await show('chat-lanes');
      expect(lit()).toEqual([]);
      expect(lines().length).toBe(0);
    });

    it('remembers "one step at a time" for the other diagrams', async () => {
      await show('guardrail-path');
      await press('One step at a time');
      expect(count()).toBe('Step 1 of 5');
      expect(el().querySelector('.single')).not.toBeNull();
      expect(getComputedStyle(lines()[1]).visibility).toBe('hidden');
      await show('chat-lanes');
      expect(el().querySelector('.single')).withContext('not before the first step').toBeNull();
      await press('Next step');
      expect(el().querySelector('.single')).not.toBeNull();
      await press('Whole diagram');
      expect(el().querySelector('.single')).toBeNull();
    });

    it('explains the flows of the notes in the same way, without buttons if there is nothing to say', async () => {
      await show('guardrail-path');
      const flow = TestBed.createComponent(FlowDiagram);
      flow.componentRef.setInput('title', 'Steps');
      flow.componentRef.setInput('steps', [{ title: 'A' }, { title: 'B' }]);
      await flow.whenStable();
      expect(flow.nativeElement.querySelector('app-step-controls')).toBeNull();
      flow.componentRef.setInput('steps', [{ title: 'A', say: 'First' }, { title: 'B', say: 'Second' }]);
      await flow.whenStable();
      await press('Step 2 of 2', flow.nativeElement);
      await flow.whenStable();
      expect(lit(flow.nativeElement)).toEqual(['B']);
    });

    describe('Play', () => {
      const click = (f: ComponentFixture<Diagram>) => {
        f.nativeElement.querySelector('.play').click();
        f.detectChanges();
      };
      const wait = (ms: number) => {
        jasmine.clock().tick(ms);
        fixture.detectChanges();
      };

      beforeEach(async () => {
        await show('guardrail-path');
        jasmine.clock().install();
      });

      afterEach(() => jasmine.clock().uninstall());

      it('gives a long text more time', () => {
        expect(readingTime('short')).toBe(3_500);
        expect(readingTime('x'.repeat(100))).toBe(7_000);
        expect(readingTime('x'.repeat(1_000))).toBe(11_000);
      });

      it('moves on by itself and stops at the last step', () => {
        const button = () => el().querySelector('.play')?.textContent?.trim();
        click(fixture);
        expect(button()).toBe('Pause');
        expect(count()).toBe('Step 1 of 5');
        wait(3_000);
        expect(count()).toBe('Step 1 of 5');
        for (let i = 2; i <= 5; i++) {
          wait(8_100);
          expect(count()).toBe(`Step ${i} of 5`);
        }
        expect(button()).toBe('Pause');
        wait(11_000);
        expect(count()).toBe('Step 5 of 5');
        expect(button()).toBe('Play again');
        click(fixture);
        expect(count()).toBe('Step 1 of 5');
      });

      it('stops when the reader takes over, when another diagram plays, and when it is closed', () => {
        const playback = TestBed.inject(DiagramPlayback);
        click(fixture);
        el().querySelector<HTMLButtonElement>('.dots button:nth-child(3)')?.click();
        fixture.detectChanges();
        expect(playback.playing()).toBeNull();
        wait(12_000);
        expect(count()).toBe('Step 3 of 5');

        click(fixture);
        const other = TestBed.createComponent(Diagram);
        other.componentRef.setInput('id', 'chat-lanes');
        other.detectChanges();
        click(other);
        wait(12_000);
        expect(count()).toBe('Step 3 of 5');
        expect(el().querySelector('.play')?.textContent).toContain('Play');
        other.destroy();
        expect(playback.playing()).toBeNull();
      });
    });
  });
});
