import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { Language } from '../../core/language';
import { MatrixData } from '../../data/diagrams/types';
import { Part } from './part';

/** A table with colored cells. A step lights up a row or a column. It scrolls inside its own frame on phones. */
@Component({
  selector: 'app-diagram-matrix',
  imports: [Part],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let d = data();
    @let rows = d.rows.length;
    <div class="scroll" tabindex="0" role="region" [attr.aria-label]="language.pick(d.title)">
      <table>
        <thead>
          <tr>
            <td>{{ language.pick(d.corner) }}</td>
            @for (col of d.cols; track $index) {
              <th scope="col" [appPart]="rows + $index">{{ language.pick(col) }}</th>
            }
          </tr>
        </thead>
        <tbody>
          @for (row of d.rows; track $index; let r = $index) {
            <tr>
              <th scope="row" [appPart]="r">
                {{ language.pick(row.head.title) }}
                @if (row.head.text; as text) {
                  <span>{{ language.pick(text) }}</span>
                }
              </th>
              @for (cell of row.cells; track $index) {
                <td class="glow" [appPart]="[r, rows + $index]" [class]="cell.tone ?? 'plain'">
                  <strong>{{ language.pick(cell.title) }}</strong>
                  @if (cell.text; as text) {
                    <span>{{ language.pick(text) }}</span>
                  }
                </td>
              }
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
  styles: `
    .scroll {
      overflow-x: auto;
    }
    .scroll:focus-visible {
      outline: 2px solid var(--accent);
      outline-offset: 2px;
    }
    table {
      width: 100%;
      min-width: 540px;
      border-collapse: separate;
      border-spacing: 5px;
      table-layout: fixed;
      line-height: 1.35;
      overflow-wrap: break-word;
    }
    thead td,
    thead th,
    span {
      color: var(--muted);
      font-size: 0.86rem;
    }
    thead td {
      font-style: italic;
    }
    th,
    thead td {
      padding: 6px 8px;
      text-align: center;
      vertical-align: bottom;
    }
    /* The name of the row stays in view when the table scrolls sideways. */
    tbody th {
      position: sticky;
      z-index: 1;
      left: 0;
      padding-inline: 4px;
      background: var(--surface);
      text-align: left;
      vertical-align: middle;
    }
    span {
      display: block;
      font-weight: 400;
    }
    tbody td {
      padding: 10px 8px;
      border: 1px solid var(--border);
      border-radius: 8px;
      background: var(--surface-2);
      text-align: center;
    }
    /* The heads stay readable in every step, because the cells mean nothing without them. */
    th.part.is-past,
    th.part.is-ahead {
      visibility: visible;
      opacity: 1;
      color: var(--muted);
    }
    th.is-on {
      color: var(--accent);
    }
    tbody td.accent {
      border-color: var(--accent);
      background: var(--accent-soft);
    }
    tbody td.ok {
      --glow: var(--ok);
      border-color: var(--ok);
      background: var(--ok-soft);
    }
    tbody td.warn {
      --glow: var(--warn);
      border-color: var(--warn);
      background: var(--warn-soft);
    }
    tbody td.bad {
      --glow: var(--bad);
      border-color: var(--bad);
      background: var(--bad-soft);
    }
  `,
})
export class Matrix {
  protected readonly language = inject(Language);

  readonly data = input.required<MatrixData>();
}
