import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** What is known about the page after each stage, in the order of the panels. */
export const INVOICE_STAGES = ['characters', 'layout', 'fields'] as const;
export type InvoiceStage = (typeof INVOICE_STAGES)[number];

/** One small invoice; every stage marks something else on it. */
@Component({
  selector: 'app-invoice-picture',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'stage()', 'aria-hidden': 'true' },
  template: `
    <p class="block head" data-tag="title"><b>INVOICE</b></p>
    <p class="block pairs" data-tag="key-value pairs">
      <span><i>No.</i> <i class="field">12345</i></span>
      <span><i>Tel.</i> <i>555-0142</i></span>
    </p>
    <p class="block table" data-tag="table">
      <span><i>Paper</i> <i>2 ×</i> <i>25.00</i></span>
      <span><i>Total</i> <i class="field">50.00</i></span>
    </p>
  `,
  styles: `
    :host {
      display: grid;
      gap: 8px;
      padding: 12px;
      border: 1px solid var(--border);
      border-radius: 8px;
      background: #fff;
      color: #1b1f2a;
      font-family: Consolas, 'Cascadia Code', monospace;
      font-size: 0.85rem;
    }
    p {
      margin: 0;
    }
    span {
      display: flex;
      justify-content: space-between;
      gap: 6px;
    }
    .pairs span {
      justify-content: flex-start;
    }
    i {
      font-style: normal;
    }
    .block {
      display: grid;
      gap: 4px;
      padding: 4px;
      border: 1px solid transparent;
      border-radius: 4px;
    }
    :host(.characters) :is(i, b) {
      justify-self: start;
      outline: 1px solid #2563eb;
      outline-offset: 1px;
    }
    :host(.layout) .block {
      border: 2px dashed #2563eb;
    }
    :host(.layout) .block::before {
      color: #1d4ed8;
      font-size: 0.75rem;
      font-weight: 700;
      content: attr(data-tag);
    }
    :host(.fields) .field {
      padding: 0 4px;
      border-radius: 4px;
      background: #fde68a;
      font-weight: 700;
    }
  `,
})
export class InvoicePicture {
  readonly stage = input.required<InvoiceStage>();
}
