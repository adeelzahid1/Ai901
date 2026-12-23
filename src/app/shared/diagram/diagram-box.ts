import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { Language } from '../../core/language';
import { Box } from '../../data/diagrams/types';

/** One box of a diagram. */
@Component({
  selector: 'app-diagram-box',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'box().tone ?? "accent"' },
  template: `
    <strong>{{ language.pick(box().title) }}</strong>
    @if (box().text; as text) {
      <span>{{ language.pick(text) }}</span>
    }
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      justify-content: center;
      min-width: 0;
      padding: 8px 10px;
      border: 1px solid var(--accent);
      border-radius: 8px;
      background: var(--accent-soft);
      line-height: 1.35;
      text-align: center;
    }
    :host(.plain) {
      border-color: var(--border);
      background: var(--surface-2);
    }
    :host(.ok) {
      --glow: var(--ok);
      border-color: var(--ok);
      background: var(--ok-soft);
    }
    :host(.warn) {
      --glow: var(--warn);
      border-color: var(--warn);
      background: var(--warn-soft);
    }
    :host(.bad) {
      --glow: var(--bad);
      border-color: var(--bad);
      background: var(--bad-soft);
    }
    span {
      color: var(--muted);
      font-size: 0.85rem;
    }
  `,
})
export class DiagramBox {
  protected readonly language = inject(Language);

  readonly box = input.required<Box>();
}
