import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { createRng } from '../../core/rng';

const CELL = 5;
const COLORS = ['#111827', '#6b7280', '#e5e7eb', '#ef4444', '#3b82f6', '#fbbf24'];

/** The same random pixels on every visit: one path per color. */
const NOISE = (() => {
  const rng = createRng(901);
  const paths = COLORS.map(() => '');
  for (let y = 0; y < 130; y += CELL) {
    for (let x = 0; x < 200; x += CELL) paths[Math.floor(rng() * COLORS.length)] += `M${x} ${y}h${CELL}v${CELL}h-${CELL}z`;
  }
  return paths.map((d, i) => ({ d, color: COLORS[i] }));
})();

/** A picture that appears out of noise. */
@Component({
  selector: 'app-diffusion-picture',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg viewBox="0 0 200 130" aria-hidden="true">
      <rect width="200" height="130" fill="#bfe0f7" />
      <circle cx="158" cy="32" r="16" fill="#fbbf24" />
      <path d="M0 96l52-44 40 34 34-26 74 48v22H0z" fill="#4d7c5a" />
      <rect y="106" width="200" height="24" fill="#86b06a" />
      <rect x="66" y="72" width="46" height="40" fill="#f3e3c7" />
      <path d="M60 74l29-24 29 24z" fill="#b4412f" />
      <path d="M84 92h11v20H84z" fill="#6b4226" />
      <g [attr.opacity]="noise()">
        @for (n of dots; track n.color) {
          <path [attr.d]="n.d" [attr.fill]="n.color" />
        }
      </g>
    </svg>
  `,
  styles: `
    :host {
      display: block;
      border-radius: 8px;
    }
    /* The noise fades to the amount of this step. */
    :host-context(.is-on) g {
      animation: clear-up 1.4s ease-out;
    }
    @keyframes clear-up {
      from {
        opacity: 1;
      }
    }
    svg {
      display: block;
      width: 100%;
      border-radius: 8px;
    }
  `,
})
export class DiffusionPicture {
  protected readonly dots = NOISE;

  /** 1 is only noise, 0 is the finished picture. */
  readonly noise = input.required<number>();
}
