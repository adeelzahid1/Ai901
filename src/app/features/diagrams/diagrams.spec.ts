import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { DIAGRAMS } from '../../data/diagrams';
import { SECTIONS } from '../../data/schema';
import { Diagrams } from './diagrams';

describe('Diagrams page', () => {
  let fixture: ComponentFixture<Diagrams>;
  const el = () => fixture.nativeElement as HTMLElement;

  beforeEach(() => {
    localStorage.removeItem('ai901-lang');
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection(), provideRouter([])] });
    fixture = TestBed.createComponent(Diagrams);
  });

  it('shows all diagrams by section, with the step flows of the notes', async () => {
    await fixture.whenStable();
    expect(el().querySelectorAll('section.group').length).toBe(SECTIONS.length);
    expect(el().querySelectorAll('app-diagram figure').length).toBe(DIAGRAMS.length);
    expect(el().querySelectorAll('app-flow-diagram figure').length).toBeGreaterThan(10);
    expect(el().querySelector('.lead')?.textContent).toContain(`${el().querySelectorAll('figure').length} diagrams`);
  });

  it('shows one section and links to the lesson and the note', async () => {
    fixture.componentRef.setInput('s', '1.2');
    await fixture.whenStable();
    expect(el().querySelectorAll('section.group').length).toBe(1);
    expect(el().querySelector('h2 a')?.getAttribute('href')).toBe('/study?s=1.2&m=lesson');
    expect(el().querySelector('article a')?.getAttribute('href')).toBe('/notes?n=genai-how');
  });

  it('puts the chosen section into the address', async () => {
    const navigate = spyOn(TestBed.inject(Router), 'navigate').and.resolveTo(true);
    await fixture.whenStable();
    const select = el().querySelector('select');
    if (!select) return fail('no section list');
    select.value = '2.4';
    select.dispatchEvent(new Event('change'));
    expect(navigate).toHaveBeenCalledWith(['/diagrams'], { queryParams: { s: '2.4' } });
    select.value = 'all';
    select.dispatchEvent(new Event('change'));
    expect(navigate).toHaveBeenCalledWith(['/diagrams'], { queryParams: { s: null } });
  });
});
