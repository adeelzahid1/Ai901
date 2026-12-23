import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { Language } from '../../core/language';
import { LessonText } from '../../data/lessons';

/** Border, title and caption around every diagram. */
@Component({
  selector: 'app-diagram-frame',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <figure>
      <figcaption>
        <strong>{{ language.pick(title()) }}</strong>
        @if (caption(); as text) {
          <span>{{ language.pick(text) }}</span>
        }
      </figcaption>
      <ng-content />
    </figure>
  `,
  styles: `
    :host {
      display: block;
      margin: 20px 0 4px;
    }
    figure {
      margin: 0;
      padding: 14px;
      border: 1px solid var(--border);
      border-radius: var(--radius);
      background: var(--surface);
      break-inside: avoid;
    }
    figcaption {
      display: grid;
      gap: 2px;
      margin-bottom: 14px;
    }
    span {
      color: var(--muted);
      font-size: 0.92rem;
    }
  `,
})
export class DiagramFrame {
  protected readonly language = inject(Language);

  readonly title = input.required<LessonText>();
  readonly caption = input<LessonText>();
}
