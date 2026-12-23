import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { Language } from '../../core/language';
import { TracksData } from '../../data/diagrams/types';
import { DiagramBox } from './diagram-box';
import { FlowSteps } from './flow-steps';
import { Part } from './part';

/** Two flows with a shared part between them. */
@Component({
  selector: 'app-diagram-tracks',
  imports: [DiagramBox, FlowSteps, Part],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let d = data();
    @let middle = d.first.steps.length;
    <section>
      <h3>{{ language.pick(d.first.title) }}</h3>
      <app-flow-steps [steps]="d.first.steps" />
    </section>
    <span class="down" aria-hidden="true" [appPart]="middle">↓</span>
    <app-diagram-box class="glow" [appPart]="middle" [box]="d.shared" />
    <span class="down" aria-hidden="true" [appPart]="middle + 1">↓</span>
    <section>
      <h3>{{ language.pick(d.second.title) }}</h3>
      <app-flow-steps [steps]="d.second.steps" [offset]="middle + 1" />
    </section>
  `,
  styles: `
    section {
      padding: 10px 12px 12px;
      border: 1px solid var(--border);
      border-radius: 10px;
    }
    h3 {
      margin: 0 0 10px;
      font-size: 0.95rem;
    }
    .down {
      display: block;
      color: var(--accent);
      font-weight: 700;
      line-height: 26px;
      text-align: center;
    }
    app-diagram-box {
      width: min(100%, 420px);
      margin: 0 auto;
    }
  `,
})
export class Tracks {
  protected readonly language = inject(Language);

  readonly data = input.required<TracksData>();
}
