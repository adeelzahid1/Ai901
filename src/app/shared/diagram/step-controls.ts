import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';
import { Language } from '../../core/language';

/** The buttons below a diagram: Play, one step back or on, a dot per step, all steps. */
@Component({
  selector: 'app-step-controls',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'no-print', role: 'group', '[attr.aria-label]': 'language.ui().diagrams.steps' },
  template: `
    @let t = language.ui().diagrams;
    @let step = at();
    <button type="button" class="btn small play" (click)="toggle.emit()">
      <svg viewBox="0 0 12 12" aria-hidden="true"><path [attr.d]="icon()" /></svg>
      {{ playing() ? t.pause : atEnd() ? t.again : t.play }}
    </button>
    <!-- Not disabled at the ends, because a disabled button loses the keyboard focus. -->
    <button type="button" class="btn small" [attr.aria-label]="t.back" [attr.aria-disabled]="!step" (click)="go.emit((step ?? 0) - 1)">‹</button>
    <button type="button" class="btn small" [attr.aria-label]="t.next" [attr.aria-disabled]="atEnd()" (click)="go.emit((step ?? -1) + 1)">›</button>
    <span class="dots">
      @for (i of dots(); track i) {
        <button
          type="button"
          [class.past]="step !== null && i < step"
          [class.now]="i === step"
          [attr.aria-label]="t.step(i + 1, count())"
          [attr.aria-current]="i === step ? 'step' : null"
          (click)="go.emit(i)"
        ></button>
      }
    </span>
    <span class="count" aria-hidden="true">{{ step === null ? t.count(count()) : t.step(step + 1, count()) }}</span>
    <button type="button" class="link" (click)="all.emit()">{{ step === null && open() ? t.hideSteps : t.showAll }}</button>
    <button type="button" class="link last" [attr.aria-pressed]="single()" (click)="one.emit(!single())">{{ single() ? t.fullView : t.oneStep }}</button>
  `,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      gap: 6px 8px;
      align-items: center;
    }
    .btn {
      min-height: 34px;
      min-width: 34px;
    }
    .play {
      min-width: 92px;
    }
    .btn[aria-disabled='true'] {
      opacity: 0.45;
      cursor: default;
    }
    svg {
      width: 11px;
      fill: currentColor;
    }
    .dots {
      display: flex;
    }
    .dots button {
      display: grid;
      width: 20px;
      height: 28px;
      padding: 0;
      border: 0;
      background: none;
      cursor: pointer;
      place-content: center;
    }
    .dots button::before {
      width: 11px;
      height: 11px;
      border: 1.5px solid var(--muted);
      border-radius: 50%;
      transition:
        background-color 0.3s,
        scale 0.3s;
      content: '';
    }
    .dots .past::before {
      background: var(--muted);
    }
    .dots .now::before {
      border-color: var(--accent);
      background: var(--accent);
      scale: 1.25;
    }
    .count {
      color: var(--muted);
      font-size: 0.9rem;
      white-space: nowrap;
    }
    .link {
      min-height: 28px;
      padding: 0 4px;
      border: 0;
      background: none;
      color: var(--accent);
      font: inherit;
      font-size: 0.9rem;
      text-decoration: underline;
      cursor: pointer;
    }
    .last {
      margin-left: auto;
    }
    /* The dots and the number of the line already say it. */
    @container (max-width: 420px) {
      .count {
        display: none;
      }
    }
    button:focus-visible {
      border-radius: 6px;
      outline: 2px solid var(--accent);
      outline-offset: 1px;
    }
  `,
})
export class StepControls {
  protected readonly language = inject(Language);

  readonly count = input.required<number>();
  readonly at = input.required<number | null>();
  readonly playing = input.required<boolean>();
  readonly single = input.required<boolean>();
  readonly open = input.required<boolean>();

  readonly toggle = output<void>();
  readonly go = output<number>();
  readonly all = output<void>();
  readonly one = output<boolean>();

  protected readonly dots = computed(() => Array.from({ length: this.count() }, (_, i) => i));
  protected readonly atEnd = computed(() => this.at() === this.count() - 1);
  protected readonly icon = computed(() => {
    if (this.playing()) return 'M2 1h3v10H2zM7 1h3v10H7z';
    return this.atEnd() ? 'M6 1.5V0l4 2.7-4 2.7V3.4A3.2 3.2 0 1 0 9.2 6.6h1.7A4.9 4.9 0 1 1 6 1.5z' : 'M2 1l9 5-9 5z';
  });
}
