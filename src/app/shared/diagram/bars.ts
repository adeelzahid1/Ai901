import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { Language } from '../../core/language';
import { BarsData } from '../../data/diagrams/types';
import { Part } from './part';

/** Small bar charts next to each other, on the same scale from 0 to 100 percent. */
@Component({
  selector: 'app-diagram-bars',
  imports: [Part],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @for (group of data().groups; track $index) {
      <section [appPart]="$index">
        <h3>{{ language.pick(group.title) }}</h3>
        @if (group.text; as text) {
          <p>{{ language.pick(text) }}</p>
        }
        <ul>
          @for (bar of group.bars; track $index) {
            <li [class.off]="bar.off" [class.bad]="bar.tone === 'bad'">
              <span class="label">{{ language.pick(bar.label) }}</span>
              <span class="track" aria-hidden="true"><span [style.width.%]="bar.value"></span></span>
              <span class="value">{{ bar.value }}%</span>
            </li>
          }
        </ul>
      </section>
    }
    <p class="note">{{ language.ui().diagrams.exampleNumbers }}</p>
  `,
  styles: `
    :host {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 210px), 1fr));
      gap: 18px 24px;
    }
    h3 {
      margin: 0;
      font-size: 0.95rem;
    }
    p {
      margin: 2px 0 0;
      color: var(--muted);
      font-size: 0.88rem;
    }
    .note {
      grid-column: 1 / -1;
      margin: 0;
    }
    ul {
      display: grid;
      gap: 6px;
      margin: 10px 0 0;
      padding: 0;
      list-style: none;
    }
    li {
      display: grid;
      grid-template-columns: minmax(0, 34%) minmax(0, 1fr) 2.8em;
      gap: 10px;
      align-items: center;
      font-size: 0.92rem;
      line-height: 1.3;
    }
    .track {
      border-left: 1px solid var(--muted);
    }
    .track span {
      display: block;
      height: 14px;
      min-width: 2px;
      border-radius: 0 4px 4px 0;
      background: var(--accent);
      print-color-adjust: exact;
    }
    .is-on .track span {
      animation: grow 0.9s ease-out;
      transform-origin: left;
    }
    @keyframes grow {
      from {
        scale: 0 1;
      }
    }
    .bad .track span {
      background: var(--bad);
    }
    .value {
      font-variant-numeric: tabular-nums;
      text-align: right;
    }
    .off .label {
      color: var(--muted);
      text-decoration: line-through;
    }
    .off .track span {
      border: 1px dashed var(--muted);
      border-left: 0;
      background: none;
    }
  `,
})
export class Bars {
  protected readonly language = inject(Language);

  readonly data = input.required<BarsData>();
}
