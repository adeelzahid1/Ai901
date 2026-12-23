import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { LessonText } from '../../data/lessons';
import { FlowStep } from '../../data/notes';
import { DiagramFrame } from './diagram-frame';
import { FlowSteps } from './flow-steps';

/** The simple step-by-step diagram that a note stores in its own file. */
@Component({
  selector: 'app-flow-diagram',
  imports: [DiagramFrame, FlowSteps],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-diagram-frame [title]="title()" [walk]="walk()">
      <app-flow-steps [steps]="steps()" />
    </app-diagram-frame>
  `,
})
export class FlowDiagram {
  readonly title = input.required<LessonText>();
  readonly steps = input.required<FlowStep[]>();
  protected readonly walk = computed(() => this.steps().flatMap((s, i) => (s.say ? [{ text: s.say, on: [i] }] : [])));
}
