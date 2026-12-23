import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { Language } from '../../core/language';
import { AnatomyData } from '../../data/diagrams/types';
import { Part } from './part';

/** The named parts of a text, group by group. */
@Component({
  selector: 'app-diagram-anatomy',
  imports: [Part],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @for (group of data().groups; track $index; let g = $index) {
      <section [class]="group.tone">
        <h3>{{ language.pick(group.title) }}</h3>
        <dl>
          @for (part of group.parts; track $index) {
            <div [appPart]="starts()[g] + $index">
              <dt>{{ language.pick(part.label) }}</dt>
              <dd class="glow">{{ language.pick(part.text) }}</dd>
            </div>
          }
        </dl>
      </section>
    }
  `,
  styles: `
    :host {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: 12px;
      container-type: inline-size;
    }
    section {
      padding: 10px 12px;
      border: 1px solid var(--border);
      border-left: 4px solid var(--border);
      border-radius: 8px;
    }
    .accent {
      border-left-color: var(--accent);
    }
    .ok {
      border-left-color: var(--ok);
    }
    .warn {
      border-left-color: var(--warn);
    }
    .bad {
      border-left-color: var(--bad);
    }
    h3 {
      margin: 0 0 8px;
      font-size: 0.95rem;
    }
    dl {
      display: grid;
      gap: 6px;
      margin: 0;
    }
    dl > div {
      display: grid;
      grid-template-columns: minmax(0, 190px) minmax(0, 1fr);
      gap: 2px 12px;
      align-items: baseline;
    }
    dt {
      color: var(--muted);
      font-size: 0.88rem;
      font-weight: 600;
    }
    dd {
      margin: 0;
      padding: 5px 10px;
      border-radius: 6px;
      background: var(--surface-2);
      line-height: 1.4;
    }
    @container (max-width: 500px) {
      dl > div {
        grid-template-columns: minmax(0, 1fr);
      }
    }
  `,
})
export class Anatomy {
  protected readonly language = inject(Language);

  readonly data = input.required<AnatomyData>();
  /** Number of the first part of each group. */
  protected readonly starts = computed(() => {
    let next = 0;
    return this.data().groups.map((g) => (next += g.parts.length) - g.parts.length);
  });
}
