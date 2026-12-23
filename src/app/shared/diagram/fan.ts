import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { Language } from '../../core/language';
import { FanData } from '../../data/diagrams/types';
import { DiagramBox } from './diagram-box';
import { Part } from './part';

/** One start, several ways next to each other, and often one end. */
@Component({
  selector: 'app-diagram-fan',
  imports: [DiagramBox, Part],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let d = data();
    @let first = d.source ? 1 : 0;
    @if (d.source; as source) {
      <app-diagram-box class="end glow" [appPart]="0" [box]="source" />
    }
    <ul [class.from]="d.source" [class.to]="d.targets" [style.--n]="d.branches.length">
      @for (branch of d.branches; track $index) {
        <!-- The lines are no parts: they hold the diagram together in every step. -->
        <li>
          <div class="branch glow" [appPart]="first + $index">
            <strong>{{ language.pick(branch.title) }}</strong>
            @if (branch.text; as text) {
              <span>{{ language.pick(text) }}</span>
            }
            @for (step of branch.steps; track $index) {
              <app-diagram-box [box]="step" />
            }
          </div>
        </li>
      }
    </ul>
    @for (target of d.targets ?? []; track $index) {
      <span class="down" aria-hidden="true" [appPart]="first + d.branches.length + $index">↓</span>
      <app-diagram-box class="end glow" [appPart]="first + d.branches.length + $index" [box]="target" />
    }
  `,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
      --line: 2px solid var(--accent);
    }
    .end {
      width: min(100%, 460px);
      margin: 0 auto;
    }
    ul {
      display: grid;
      grid-template-columns: repeat(var(--n), minmax(0, 1fr));
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      position: relative;
      display: grid;
      min-width: 0;
      padding: 0 6px;
    }
    .from {
      margin-top: 14px;
    }
    .from li {
      padding-top: 16px;
    }
    .to li {
      padding-bottom: 16px;
    }
    /* The line from the start (or to the end) and the short piece above (or below) each way. */
    .from li::before,
    .to li::after {
      position: absolute;
      right: 0;
      left: 0;
      height: 16px;
      background: linear-gradient(var(--accent), var(--accent)) center / 2px 100% no-repeat;
      content: '';
    }
    .from li::before {
      top: 0;
      border-top: var(--line);
    }
    .to li::after {
      bottom: 0;
      border-bottom: var(--line);
    }
    .from li:first-child::before,
    .to li:first-child::after {
      left: calc(50% - 1px);
      background-position: left;
    }
    .from li:last-child::before,
    .to li:last-child::after {
      right: calc(50% - 1px);
      background-position: right;
    }
    .from {
      position: relative;
    }
    .from::before {
      position: absolute;
      top: -14px;
      left: calc(50% - 1px);
      height: 14px;
      border-left: var(--line);
      content: '';
    }
    .branch {
      display: grid;
      align-content: start;
      gap: 8px;
      min-width: 0;
      padding: 10px;
      border: 1px solid var(--border);
      border-radius: 10px;
      background: var(--surface-2);
      line-height: 1.35;
      text-align: center;
    }
    .branch span {
      color: var(--muted);
      font-size: 0.88rem;
    }
    .down {
      display: block;
      color: var(--accent);
      font-weight: 700;
      line-height: 24px;
      text-align: center;
    }
    @container (max-width: 560px) {
      ul {
        grid-template-columns: minmax(0, 1fr);
        gap: 10px;
      }
      .from {
        margin: 0 0 0 12px;
        padding: 12px 0 0;
        border-left: var(--line);
      }
      li,
      .from li,
      .to li {
        padding: 0;
      }
      .from li {
        padding-left: 18px;
      }
      .from::before,
      .to li::after {
        content: none;
      }
      .from li::before,
      .from li:first-child::before,
      .from li:last-child::before {
        top: 22px;
        right: auto;
        left: 0;
        width: 18px;
        height: 0;
      }
    }
    /* With "One step at a time" the lines to the end come with the end. */
    @media screen {
      :host-context(.single) .to:has(~ .is-ahead) li::after {
        visibility: hidden;
      }
    }
  `,
})
export class Fan {
  protected readonly language = inject(Language);

  readonly data = input.required<FanData>();
}
