import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { Language } from '../../core/language';
import { Box } from '../../data/diagrams/types';
import { Part } from './part';

/** Boxes inside boxes. Each level draws the next one. */
@Component({
  selector: 'app-diagram-nest',
  imports: [NgTemplateOutlet, Part],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ng-template #box let-i>
      @if (levels()[i]; as level) {
        <div>
          <p [appPart]="i">
            <strong>{{ language.pick(level.title) }}</strong>
            @if (level.text; as text) {
              <span>{{ language.pick(text) }}</span>
            }
          </p>
          <ng-container [ngTemplateOutlet]="box" [ngTemplateOutletContext]="{ $implicit: i + 1 }" />
        </div>
      }
    </ng-template>
    <ng-container [ngTemplateOutlet]="box" [ngTemplateOutletContext]="{ $implicit: 0 }" />
  `,
  styles: `
    div {
      padding: 10px clamp(8px, 2vw, 16px) 12px;
      border: 1px solid var(--accent);
      border-radius: 10px;
      background: color-mix(in srgb, var(--accent) 7%, transparent);
    }
    /* Only the text of the other levels steps back, because the levels are inside each other. */
    div {
      transition:
        box-shadow 0.4s,
        border-width 0.2s;
    }
    div:has(> .is-on) {
      box-shadow:
        inset 0 0 0 1px var(--accent),
        0 0 0 3px color-mix(in srgb, var(--accent) 30%, transparent);
    }
    div div {
      margin-top: 8px;
    }
    p {
      display: flex;
      flex-wrap: wrap;
      gap: 0 10px;
      align-items: baseline;
      margin: 0;
    }
    span {
      color: var(--muted);
      font-size: 0.88rem;
    }
  `,
})
export class Nest {
  protected readonly language = inject(Language);

  readonly levels = input.required<Box[]>();
}
