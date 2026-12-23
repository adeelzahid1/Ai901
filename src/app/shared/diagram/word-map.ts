import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { Language } from '../../core/language';
import { MapData } from '../../data/diagrams/types';
import { Part } from './part';

/** Words as points on a plane, in groups. */
@Component({
  selector: 'app-diagram-word-map',
  imports: [Part],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="map">
      @for (group of data().groups; track $index; let g = $index) {
        <div class="group glow" [appPart]="g" [style.left.%]="group.x" [style.top.%]="group.y">
          <strong>{{ language.pick(group.label) }}</strong>
        </div>
        @for (point of group.points; track $index) {
          <span class="point" [appPart]="g" [style.left.%]="point.x" [style.top.%]="point.y">{{ language.pick(point.label) }}</span>
        }
      }
    </div>
  `,
  styles: `
    .map {
      position: relative;
      max-width: 700px;
      height: 280px;
      margin: 0 auto;
      border: solid var(--muted);
      border-width: 0 0 1px 1px;
    }
    .group {
      position: absolute;
      width: 38%;
      height: 46%;
      border: 1px dashed var(--accent);
      border-radius: 50%;
      background: var(--accent-soft);
      transform: translate(-50%, -50%);
    }
    .group.glow.is-on {
      animation: none;
    }
    .group strong {
      position: absolute;
      right: 0;
      bottom: calc(100% + 5px);
      left: 0;
      color: var(--muted);
      font-size: 0.85rem;
      text-align: center;
    }
    .point {
      position: absolute;
      display: flex;
      gap: 6px;
      align-items: center;
      font-size: 0.92rem;
      line-height: 1;
      white-space: nowrap;
      transform: translateY(-50%);
    }
    .point.is-on::before {
      animation: drop 0.6s ease-out;
    }
    @keyframes drop {
      from {
        scale: 0;
      }
      60% {
        scale: 1.7;
      }
    }
    .point::before {
      width: 9px;
      height: 9px;
      border-radius: 50%;
      background: var(--accent);
      content: '';
    }
  `,
})
export class WordMap {
  protected readonly language = inject(Language);

  readonly data = input.required<MapData>();
}
