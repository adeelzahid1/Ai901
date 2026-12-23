import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Box } from '../../data/diagrams/types';
import { DiagramBox } from './diagram-box';
import { Part } from './part';

/**
 * Boxes with arrows: side by side when there is room, in two rows when there is less, top-down on
 * phones. The arrow belongs to the box it points to, so a new row starts with one.
 */
@Component({
  selector: 'app-flow-steps',
  imports: [DiagramBox, Part],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ol [class.long]="steps().length > 4" [class.short]="steps().length < 4" [style.--n]="steps().length" [style.--half]="half()">
      @for (step of steps(); track $index) {
        <li [appPart]="offset() + $index"><app-diagram-box class="glow" [box]="step" /></li>
      }
    </ol>
  `,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    ol {
      display: grid;
      grid-template-columns: repeat(var(--n), minmax(0, 1fr));
      gap: 14px 0;
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      position: relative;
      display: grid;
      min-width: 0;
      padding-left: 26px;
    }
    li::before {
      position: absolute;
      top: 50%;
      left: 0;
      width: 26px;
      color: var(--accent);
      font-weight: 700;
      text-align: center;
      transform: translateY(-50%);
      content: '→' / '';
    }
    li:first-child::before {
      font-size: 0.7rem;
      content: '●' / '';
    }
    li.is-on::before {
      animation: arrive 0.6s ease-out;
    }
    @keyframes arrive {
      from {
        opacity: 0;
        translate: -14px 0;
      }
    }
    @container (max-width: 800px) {
      ol.long {
        grid-template-columns: repeat(var(--half), minmax(0, 1fr));
      }
    }
    @container (max-width: 600px) {
      ol:not(.short) {
        grid-template-columns: repeat(var(--half), minmax(0, 1fr));
      }
    }
    @container (max-width: 440px) {
      ol,
      ol.long,
      ol:not(.short) {
        grid-template-columns: minmax(0, 1fr);
        gap: 0;
      }
      li {
        padding-left: 0;
      }
      li::before {
        position: static;
        width: auto;
        line-height: 26px;
        transform: none;
        content: '↓' / '';
      }
      li:first-child::before {
        content: none;
      }
    }
  `,
})
export class FlowSteps {
  readonly steps = input.required<Box[]>();
  /** Number of the first box when the diagram has other parts before it. */
  readonly offset = input(0);
  protected readonly half = computed(() => Math.ceil(this.steps().length / 2));
}
