import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { Language } from '../../core/language';
import { RoutesData } from '../../data/diagrams/types';
import { DiagramBox } from './diagram-box';
import { MediaIconView } from './media-icon';
import { Part } from './part';

/** Rows that show what goes in, what works on it and what comes out. */
@Component({
  selector: 'app-diagram-routes',
  imports: [DiagramBox, MediaIconView, Part],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let d = data();
    <div class="heads" aria-hidden="true">
      @for (head of d.heads; track $index) {
        <span>{{ language.pick(head) }}</span>
      }
    </div>
    <ul>
      @for (row of d.rows; track $index) {
        <li [appPart]="$index">
          <span class="media from"><app-media-icon [icon]="row.from.icon" />{{ language.pick(row.from.label) }}</span>
          <app-diagram-box class="glow" [box]="row.via" />
          <span class="media to"><app-media-icon [icon]="row.to.icon" />{{ language.pick(row.to.label) }}</span>
        </li>
      }
    </ul>
  `,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    ul {
      display: grid;
      gap: 10px;
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li,
    .heads {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr) minmax(0, 1fr);
      gap: 34px;
      align-items: center;
    }
    .heads {
      margin-bottom: 6px;
      color: var(--muted);
      font-size: 0.85rem;
      font-weight: 600;
      text-align: center;
    }
    .media {
      display: grid;
      grid-template-columns: 24px minmax(0, 1fr);
      gap: 10px;
      align-items: center;
      line-height: 1.35;
    }
    app-diagram-box,
    .to {
      position: relative;
    }
    app-diagram-box::before,
    .to::before {
      position: absolute;
      top: 50%;
      left: -34px;
      width: 34px;
      color: var(--accent);
      font-weight: 700;
      text-align: center;
      transform: translateY(-50%);
      content: '→' / '';
    }
    /* In, through, out: one after the other. */
    .is-on .media,
    .is-on app-diagram-box::before {
      animation: pass 0.5s ease-out backwards;
    }
    .is-on .to {
      animation-delay: 0.6s;
    }
    @keyframes pass {
      from {
        opacity: 0;
        translate: -18px 0;
      }
    }
    @container (max-width: 560px) {
      .heads {
        display: none;
      }
      li {
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
        gap: 8px 30px;
        padding-bottom: 10px;
        border-bottom: 1px solid var(--border);
      }
      li:last-child {
        padding-bottom: 0;
        border-bottom: 0;
      }
      app-diagram-box {
        grid-column: 1 / -1;
        grid-row: 1;
      }
      app-diagram-box::before {
        content: none;
      }
      .to::before {
        left: -30px;
        width: 30px;
      }
    }
  `,
})
export class Routes {
  protected readonly language = inject(Language);

  readonly data = input.required<RoutesData>();
}
