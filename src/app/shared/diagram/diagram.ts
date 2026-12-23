import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { diagramById, walkOf } from '../../data/diagrams';
import { Anatomy } from './anatomy';
import { Bars } from './bars';
import { DiagramFrame } from './diagram-frame';
import { Fan } from './fan';
import { FlowSteps } from './flow-steps';
import { Ladder } from './ladder';
import { Lanes } from './lanes';
import { Matrix } from './matrix';
import { Nest } from './nest';
import { Picture } from './picture';
import { Ring } from './ring';
import { Routes } from './routes';
import { Tracks } from './tracks';
import { WordMap } from './word-map';

/** Shows one diagram of `data/diagrams.ts` by its id. */
@Component({
  selector: 'app-diagram',
  imports: [Anatomy, Bars, DiagramFrame, Fan, FlowSteps, Ladder, Lanes, Matrix, Nest, Picture, Ring, Routes, Tracks, WordMap],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (diagram(); as d) {
      <app-diagram-frame [title]="d.title" [caption]="d.caption" [walk]="walk()">
        @switch (d.kind) {
          @case ('flow') {
            <app-flow-steps [steps]="d.steps" />
          }
          @case ('ring') {
            <app-diagram-ring [data]="d" />
          }
          @case ('ladder') {
            <app-diagram-ladder [data]="d" />
          }
          @case ('nest') {
            <app-diagram-nest [levels]="d.levels" />
          }
          @case ('fan') {
            <app-diagram-fan [data]="d" />
          }
          @case ('lanes') {
            <app-diagram-lanes [data]="d" />
          }
          @case ('matrix') {
            <app-diagram-matrix [data]="d" />
          }
          @case ('routes') {
            <app-diagram-routes [data]="d" />
          }
          @case ('tracks') {
            <app-diagram-tracks [data]="d" />
          }
          @case ('anatomy') {
            <app-diagram-anatomy [data]="d" />
          }
          @case ('bars') {
            <app-diagram-bars [data]="d" />
          }
          @case ('map') {
            <app-diagram-word-map [data]="d" />
          }
          @case ('picture') {
            <app-diagram-picture [data]="d" />
          }
        }
      </app-diagram-frame>
    }
  `,
})
export class Diagram {
  readonly id = input.required<string>();
  protected readonly diagram = computed(() => diagramById(this.id()));
  protected readonly walk = computed(() => walkOf(this.id()));
}
