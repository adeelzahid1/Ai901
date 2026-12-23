import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { Language } from '../../core/language';
import { MatrixData } from '../../data/diagrams/types';

/** A table with colored cells. It scrolls inside its own frame on phones. */
@Component({
  selector: 'app-diagram-matrix',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let d = data();
    <div class="scroll" tabindex="0" role="region" [attr.aria-label]="language.pick(d.title)">
      <table>
        <thead>
          <tr>
            <td>{{ language.pick(d.corner) }}</td>
            @for (col of d.cols; track $index) {
              <th scope="col">{{ language.pick(col) }}</th>
            }
          </tr>
        </thead>
        <tbody>
          @for (row of d.rows; track $index) {
            <tr>
              <th scope="row">
                {{ language.pick(row.head.title) }}
                @if (row.head.text; as text) {
                  <span>{{ language.pick(text) }}</span>
                }
              </th>
              @for (cell of row.cells; track $index) {
                <td [class]="cell.tone ?? 'plain'">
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
      min-width: 480px;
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
    tbody th {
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
    tbody td.accent {
      border-color: var(--accent);
      background: var(--accent-soft);
    }
    tbody td.ok {
      border-color: var(--ok);
      background: var(--ok-soft);
    }
    tbody td.warn {
      border-color: var(--warn);
      background: var(--warn-soft);
    }
    tbody td.bad {
      border-color: var(--bad);
      background: var(--bad-soft);
    }
  `,
})
export class Matrix {
  protected readonly language = inject(Language);

  readonly data = input.required<MatrixData>();
}
