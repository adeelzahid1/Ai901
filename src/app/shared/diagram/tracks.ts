import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { Language } from '../../core/language';
import { TracksData } from '../../data/diagrams/types';
import { DiagramBox } from './diagram-box';
import { FlowSteps } from './flow-steps';

/** Two flows with a shared part between them. */
@Component({
  selector: 'app-diagram-tracks',
  imports: [DiagramBox, FlowSteps],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let d = data();
    <section>
      <h3>{{ language.pick(d.first.title) }}</h3>
      <app-flow-steps [steps]="d.first.steps" />
    </section>
    <span class="down" aria-hidden="true">↓</span>
    <app-diagram-box [box]="d.shared" />
    <span class="down" aria-hidden="true">↓</span>
    <section>
      <h3>{{ language.pick(d.second.title) }}</h3>
      <app-flow-steps [steps]="d.second.steps" />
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
