import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { MediaIcon } from '../../data/diagrams/types';

/** Line drawings on a 24 x 24 grid. */
const PATHS: Record<MediaIcon, string> = {
  text: 'M4 6h16M4 11h16M4 16h10',
  image: 'M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6M16 9.5h.01',
  audio: 'M4 10v4M8 6v12M12 3v18M16 7v10M20 10v4',
  video: 'M3 6h12v12H3zM15 11l6-4v10l-6-4z',
  file: 'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6',
  data: 'M4 6c0-4 16-4 16 0v12c0 4-16 4-16 0zM4 6c0 4 16 4 16 0M4 12c0 4 16 4 16 0',
  numbers: 'M8 4H5v16h3M16 4h3v16h-3M9 9h.01M12 12h.01M15 15h.01',
  action: 'M13 3L5 14h6l-1 7 8-11h-6z',
};

/** Small icon for text, picture, sound and so on. The label next to it says the same. */
@Component({
  selector: 'app-media-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<svg viewBox="0 0 24 24" aria-hidden="true"><path [attr.d]="path()" /></svg>`,
  styles: `
    svg {
      display: block;
      width: 24px;
      height: 24px;
    }
    path {
      fill: none;
      stroke: var(--accent);
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
  `,
})
export class MediaIconView {
  readonly icon = input.required<MediaIcon>();
  protected readonly path = computed(() => PATHS[this.icon()]);
}
