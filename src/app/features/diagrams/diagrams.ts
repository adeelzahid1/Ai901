import { ChangeDetectionStrategy, Component, PendingTasks, computed, inject, input, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Language } from '../../core/language';
import { DIAGRAMS } from '../../data/diagrams';
import { FlowStep, NOTE_TITLES, Note, loadNote } from '../../data/notes';
import { LessonText } from '../../data/lessons';
import { DOMAINS, SECTIONS } from '../../data/schema';
import { Diagram } from '../../shared/diagram/diagram';
import { FlowDiagram } from '../../shared/diagram/flow-diagram';

/** The step diagrams that a note stores in its own file. */
interface NoteFlow {
  note: string;
  title: LessonText;
  steps: FlowStep[];
}

const flowsOf = (note: Note): NoteFlow[] =>
  [...(note.flow ? [note.flow] : []), ...(note.topics ?? []).flatMap((t) => t.flows ?? [])].map((f) => ({ ...f, note: note.id }));

/** Every diagram of the lessons and notes on one page, by study section. */
@Component({
  selector: 'app-diagrams',
  imports: [RouterLink, Diagram, FlowDiagram],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './diagrams.html',
  styleUrl: './diagrams.css',
})
export class Diagrams {
  private readonly router = inject(Router);
  protected readonly language = inject(Language);

  /** Section id from the query string, e.g. /diagrams?s=1.2; all sections without it. */
  readonly s = input<string>();

  protected readonly titles = NOTE_TITLES;
  protected readonly nav = DOMAINS.map((d) => ({ ...d, sections: SECTIONS.filter((s) => s.domain === d.id) }));
  protected readonly section = computed(() => SECTIONS.find((s) => s.id === this.s())?.id ?? 'all');

  protected readonly flows = signal<NoteFlow[] | null>(null);
  protected readonly groups = computed(() =>
    SECTIONS.filter((s) => this.section() === 'all' || s.id === this.section()).map((s) => ({
      ...s,
      diagrams: DIAGRAMS.filter((d) => s.subs.includes(d.note)),
      flows: (this.flows() ?? []).filter((f) => s.subs.includes(f.note)),
    })),
  );
  protected readonly count = computed(() => this.groups().reduce((sum, g) => sum + g.diagrams.length + g.flows.length, 0));

  constructor() {
    inject(PendingTasks).run(async () => {
      const notes = await Promise.all(Object.keys(NOTE_TITLES).map((id) => loadNote(id)));
      this.flows.set(notes.flatMap((n) => (n ? flowsOf(n) : [])));
    });
  }

  protected open(section: string): void {
    void this.router.navigate(['/diagrams'], { queryParams: { s: section === 'all' ? null : section } });
  }
}
