import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { Language } from '../../core/language';
import { RingData } from '../../data/diagrams/types';
import { DiagramBox } from './diagram-box';
import { Part } from './part';

/** Half width and height of the ring in percent, and its size in pixels for the arrow angles. */
const RADIUS = { x: 36, y: 39 };
const SIZE = { width: 700, height: 420 };

/** Boxes around a center. Phones show them as a list. */
@Component({
  selector: 'app-diagram-ring',
  imports: [DiagramBox, Part],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let d = data();
    <div class="ring" [class.loop]="d.loop">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        @if (d.loop) {
          <!-- A piece of the way lights up with the box it leads to, the last one with the way back. -->
          @for (a of ways(); track $index) {
            <path [appPart]="a.part" [attr.d]="a.path" />
          }
        } @else {
          @for (p of places(); track $index) {
            <line [appPart]="$index" x1="50" y1="50" [attr.x2]="p.x" [attr.y2]="p.y" />
          }
        }
      </svg>
      @if (d.loop) {
        @for (a of ways(); track $index) {
          <span class="arrow" aria-hidden="true" [appPart]="a.part" [style.left.%]="a.x" [style.top.%]="a.y" [style.rotate.deg]="a.angle"></span>
        }
      }
      <div class="center"><app-diagram-box class="glow" [appPart]="n()" [box]="d.center" /></div>
      <ol>
        @for (step of d.steps; track $index) {
          <li [style.left.%]="places()[$index].x" [style.top.%]="places()[$index].y">
            <app-diagram-box class="glow" [appPart]="$index" [box]="step" />
          </li>
        }
      </ol>
    </div>
    @if (d.loop; as again) {
      <p [appPart]="n() + 2"><span aria-hidden="true">↺</span> {{ language.pick(again) }}</p>
    }
    @if (d.exit; as exit) {
      <app-diagram-box class="exit glow" [appPart]="n() + 1" [box]="exit" />
    }
  `,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    .ring {
      position: relative;
      max-width: 700px;
      height: 420px;
      margin: 0 auto;
    }
    svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
    }
    path,
    line {
      fill: none;
      stroke: var(--accent);
      stroke-width: 2;
      vector-effect: non-scaling-stroke;
    }
    line {
      stroke: var(--border);
    }
    .arrow {
      position: absolute;
      margin: -7px 0 0 -7px;
      border: solid transparent;
      border-width: 7px 0 7px 14px;
      border-left-color: var(--accent);
    }
    .arrow.is-on {
      animation: move-on 0.7s ease-out;
      scale: 1.35;
    }
    line.is-on {
      stroke: var(--accent);
    }
    @keyframes move-on {
      from {
        scale: 0.2;
      }
      60% {
        scale: 1.8;
      }
    }
    ol {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li,
    .center {
      position: absolute;
      width: 27%;
      border-radius: 8px;
      background: var(--surface);
      transform: translate(-50%, -50%);
    }
    .center {
      top: 50%;
      left: 50%;
      width: 30%;
    }
    p {
      margin: 10px 0 0;
      color: var(--accent);
      font-weight: 600;
      text-align: center;
    }
    .exit {
      max-width: 420px;
      margin: 10px auto 0;
    }
    @container (max-width: 560px) {
      .ring {
        display: grid;
        gap: 10px;
        height: auto;
      }
      svg,
      .arrow {
        display: none;
      }
      li,
      .center {
        position: static;
        width: auto;
        transform: none;
      }
      ol {
        display: grid;
        gap: 8px;
      }
      .loop ol {
        gap: 0;
      }
      .loop li:not(:first-child)::before {
        display: block;
        color: var(--accent);
        font-weight: 700;
        line-height: 26px;
        text-align: center;
        content: '↓' / '';
      }
    }
    /* With "One step at a time" an arrow comes with its box. */
    @media screen {
      :host-context(.single) li:has(> .is-ahead)::before {
        visibility: hidden;
      }
    }
  `,
})
export class Ring {
  protected readonly language = inject(Language);

  readonly data = input.required<RingData>();
  /** Parts: the boxes, then the center (n), the exit (n + 1) and the way back (n + 2). */
  protected readonly n = computed(() => this.data().steps.length);

  /** Clockwise from the top. */
  protected readonly places = computed(() => this.data().steps.map((_, i) => this.at(i)));
  /** The ways between two boxes, each with an arrow in the middle that is turned along the ring. */
  protected readonly ways = computed(() =>
    this.data().steps.map((_, i) => {
      const angle = this.angle(i + 0.5);
      const along = Math.atan2(RADIUS.y * SIZE.height * Math.cos(angle), -RADIUS.x * SIZE.width * Math.sin(angle));
      const [from, to] = [this.at(i), this.at(i + 1)];
      return {
        ...this.at(i + 0.5),
        angle: (along * 180) / Math.PI,
        path: `M${from.x} ${from.y}A${RADIUS.x} ${RADIUS.y} 0 0 1 ${to.x} ${to.y}`,
        part: i + 1 < this.n() ? i + 1 : this.n() + 2,
      };
    }),
  );

  private angle(position: number): number {
    return (position / this.data().steps.length) * 2 * Math.PI - Math.PI / 2;
  }

  private at(position: number): { x: number; y: number } {
    const angle = this.angle(position);
    return { x: 50 + RADIUS.x * Math.cos(angle), y: 50 + RADIUS.y * Math.sin(angle) };
  }
}
