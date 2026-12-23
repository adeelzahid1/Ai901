import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { Language } from '../../core/language';
import { LadderData } from '../../data/diagrams/types';
import { DiagramBox } from './diagram-box';

/** Questions from top to bottom, each with a result at its side. */
@Component({
  selector: 'app-diagram-ladder',
  imports: [DiagramBox],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let d = data();
    @let answers = language.ui().answers;
    <ol>
      @for (rung of d.rungs; track $index) {
        <li>
          <span class="ask">{{ language.pick(rung.ask) }}</span>
          <span class="hit">{{ d.hit === 'yes' ? answers.yes : answers.no }}</span>
          <app-diagram-box [box]="rung.then" />
          <span class="miss">{{ d.hit === 'yes' ? answers.no : answers.yes }}</span>
        </li>
      }
      <li class="last"><app-diagram-box [box]="d.last" /></li>
    </ol>
  `,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    ol {
      max-width: 760px;
      margin: 0 auto;
      padding: 0;
      list-style: none;
    }
    li {
      display: grid;
      grid-template-columns: minmax(0, 1.1fr) 84px minmax(0, 1fr);
      align-items: center;
    }
    .ask {
      padding: 10px 14px;
      border: 1px solid var(--border);
      border-radius: 20px;
      background: var(--surface-2);
      font-weight: 600;
      line-height: 1.35;
      text-align: center;
    }
    .hit,
    .miss {
      color: var(--accent);
      font-size: 0.9rem;
      font-weight: 700;
      text-align: center;
    }
    .hit::after {
      content: ' →' / '';
    }
    .miss {
      grid-column: 1;
      line-height: 32px;
    }
    .miss::after {
      content: ' ↓' / '';
    }
    .last app-diagram-box {
      grid-column: 1;
    }
    @container (max-width: 500px) {
      li {
        grid-template-columns: 76px minmax(0, 1fr);
        row-gap: 6px;
      }
      .ask,
      .miss,
      .last app-diagram-box {
        grid-column: 1 / -1;
      }
      .miss {
        line-height: 26px;
      }
    }
  `,
})
export class Ladder {
  protected readonly language = inject(Language);

  readonly data = input.required<LadderData>();
}
