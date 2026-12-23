import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** What a vision technique adds to the picture, in the order of the panels. */
export const VISION_VIEWS = ['label', 'boxes', 'pixels', 'text', 'caption', 'tags'] as const;
export type VisionView = (typeof VISION_VIEWS)[number];

/** The same street for every technique, so that only the result differs. */
@Component({
  selector: 'app-vision-picture',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'view()' },
  template: `
    <svg viewBox="0 0 200 130" aria-hidden="true">
      <rect class="sky" width="200" height="86" />
      <rect class="house" x="0" y="26" width="44" height="60" />
      <rect class="house light" x="44" y="40" width="34" height="46" />
      <path class="window" d="M8 36h10v10H8zM26 36h10v10H26zM8 56h10v10H8zM26 56h10v10H26zM54 50h8v8h-8z" />
      <rect class="road" y="86" width="200" height="44" />
      <rect class="pole" x="166" y="44" width="4" height="54" />
      <rect class="sign" x="136" y="14" width="60" height="32" rx="4" />
      <text x="166" y="36">BUS 42</text>
      <g class="car">
        <path d="M24 96V84l12-3 9-13h28l12 13 13 4v11z" />
        <path class="glass" d="M42 81l6-9h10v9zM62 72h9l8 9H62z" />
        <circle cx="42" cy="97" r="8" />
        <circle cx="82" cy="97" r="8" />
      </g>
      <g class="person">
        <circle cx="122" cy="58" r="7" />
        <path d="M113 68h18v22h-4v20h-4V92h-2v18h-4V90h-4z" />
      </g>
      @switch (view()) {
        @case ('boxes') {
          <rect class="mark" pathLength="1" x="18" y="62" width="86" height="48" />
          <rect class="mark" pathLength="1" x="107" y="46" width="30" height="68" />
        }
        @case ('text') {
          <rect class="mark" pathLength="1" x="133" y="11" width="66" height="38" />
        }
        @case ('label') {
          <rect class="mark" pathLength="1" x="3" y="3" width="194" height="124" />
        }
      }
    </svg>
  `,
  styles: `
    :host {
      display: block;
      border-radius: 8px;
    }
    svg {
      display: block;
      width: 100%;
      border-radius: 8px;
    }
    /* A photo keeps its colors in light and dark mode. */
    .sky {
      fill: #cfe3f5;
    }
    .house {
      fill: #b9a48c;
    }
    .light {
      fill: #d2c1a8;
    }
    .window,
    .glass {
      fill: #eef4fa;
    }
    .road {
      fill: #7d8590;
    }
    .pole {
      fill: #4b5563;
    }
    .sign {
      fill: #1d4ed8;
    }
    text {
      fill: #fff;
      font-size: 14px;
      font-weight: 700;
      text-anchor: middle;
    }
    .car {
      fill: #c8372d;
    }
    .car circle {
      fill: #1f2937;
    }
    .person {
      fill: #14532d;
    }
    .mark {
      fill: none;
      stroke: #facc15;
      stroke-width: 4;
    }
    /* The frame is drawn when its step starts. */
    :host-context(.is-on) .mark {
      animation: draw 1.2s ease-in-out;
    }
    @keyframes draw {
      from {
        stroke-dasharray: 1;
        stroke-dashoffset: 1;
      }
      to {
        stroke-dasharray: 1;
        stroke-dashoffset: 0;
      }
    }
    :host(.text) :is(.sky, .house, .window, .road, .car, .person) {
      opacity: 0.35;
    }
    /* Segmentation: one flat color per class. */
    :host(.pixels) :is(.house, .light, .window) {
      fill: #e8a33d;
    }
    :host(.pixels) .sky {
      fill: #7cc4f4;
    }
    :host(.pixels) .road {
      fill: #4b5563;
    }
    :host(.pixels) .car,
    :host(.pixels) .car * {
      fill: #e11d48;
    }
    :host(.pixels) .person {
      fill: #7c3aed;
    }
    :host(.pixels) :is(.sign, .pole, text) {
      fill: #0f9f6e;
    }
  `,
})
export class VisionPicture {
  readonly view = input.required<VisionView>();
}
