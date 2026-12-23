import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  Injectable,
  afterRenderEffect,
  computed,
  effect,
  inject,
  input,
  linkedSignal,
  signal,
} from '@angular/core';
import { Language } from '../../core/language';
import { WalkStep } from '../../data/diagrams/types';
import { LessonText } from '../../data/lessons';
import { StepControls } from './step-controls';

/** Shared by all diagrams: only one plays at a time, and all show their steps in the same way. */
@Injectable({ providedIn: 'root' })
export class DiagramPlayback {
  readonly playing = signal<object | null>(null);
  /** One step at a time: later parts and other explanations stay hidden. */
  readonly single = signal(false);
}

/** Time to look at a step and read its text, in milliseconds. */
export function readingTime(text: string): number {
  return Math.min(11_000, Math.max(3_500, 1_500 + text.length * 55));
}

/**
 * Border, title and caption around every diagram, and the walk through it: which step is shown, and
 * Play, which moves on by itself. The parts of the drawing ask for their state with `appPart`.
 */
@Component({
  selector: 'app-diagram-frame',
  imports: [StepControls],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let step = at();
    <figure [class.walking]="step !== null" [class.single]="step !== null && single()">
      <figcaption>
        <strong>{{ language.pick(title()) }}</strong>
        @if (caption(); as text) {
          <span>{{ language.pick(text) }}</span>
        }
      </figcaption>
      <ng-content />
      @if (walk().length) {
        <div class="panel">
          <app-step-controls
            [count]="walk().length"
            [at]="step"
            [playing]="playing()"
            [single]="single()"
            [open]="open()"
            (toggle)="toggle()"
            (go)="go($event)"
            (all)="showAll()"
            (one)="setSingle($event)"
          />
          @if (open()) {
            <ol>
              @for (line of lines(); track $index) {
                <li [class.current]="$index === step" [attr.aria-current]="$index === step ? 'step' : null">
                  @for (part of line; track $index) {
                    @if ($odd) {
                      <code>{{ part }}</code>
                    } @else {
                      <span>{{ part }}</span>
                    }
                  }
                </li>
              }
            </ol>
          }
          <span class="sr" aria-live="polite">{{ spoken() }}</span>
        </div>
      }
    </figure>
  `,
  styles: `
    :host {
      display: block;
      margin: 20px 0 4px;
      container-type: inline-size;
      scroll-margin-block: calc(var(--topbar) + 8px) 8px;
    }
    figure {
      margin: 0;
      padding: 14px;
      border: 1px solid var(--border);
      border-radius: var(--radius);
      background: var(--surface);
      break-inside: avoid;
    }
    figcaption {
      display: grid;
      gap: 2px;
      margin-bottom: 14px;
    }
    figcaption span {
      color: var(--muted);
      font-size: 0.92rem;
    }
    .panel {
      margin: 14px -14px -14px;
      padding: 10px 14px;
      border-top: 1px solid var(--border);
      border-radius: 0 0 var(--radius) var(--radius);
      background: var(--surface);
    }
    /* During the walk the buttons and the text stay in view below a tall diagram. */
    .walking .panel {
      position: sticky;
      bottom: 0;
      z-index: 1;
    }
    ol {
      display: grid;
      gap: 2px;
      margin: 10px 0 0;
      padding: 0 0 0 1.7em;
      line-height: 1.45;
    }
    li {
      padding: 5px 10px;
      border-radius: 6px;
      transition: background-color 0.3s;
    }
    li::marker {
      color: var(--muted);
      font-weight: 700;
    }
    .current {
      background: var(--accent-soft);
    }
    code {
      padding: 1px 5px;
      border-radius: 4px;
      background: var(--surface-2);
      font-family: Consolas, 'Cascadia Code', monospace;
      font-size: 0.92em;
    }
    /* Only the current line. All lines share one cell, so the height does not change. */
    .single li {
      grid-area: 1 / 1;
    }
    .single li:not(.current) {
      visibility: hidden;
    }
    @container (max-width: 600px) {
      .walking li {
        grid-area: 1 / 1;
      }
      .walking li:not(.current) {
        visibility: hidden;
      }
    }
    @media screen and (max-height: 880px) {
      .walking li {
        grid-area: 1 / 1;
      }
      .walking li:not(.current) {
        visibility: hidden;
      }
    }
    @media print {
      .walking .panel {
        position: static;
      }
      .panel:not(:has(ol)) {
        display: none;
      }
      .walking li,
      .walking li:not(.current) {
        grid-area: auto;
        visibility: visible;
      }
    }
  `,
})
export class DiagramFrame {
  protected readonly language = inject(Language);
  private readonly playback = inject(DiagramPlayback);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  readonly title = input.required<LessonText>();
  readonly caption = input<LessonText>();
  /** What to say at each step and which parts it is about. Without it there are no buttons. */
  readonly walk = input<readonly WalkStep[]>([]);

  /** Position in the walk; null shows the whole diagram. */
  readonly at = linkedSignal<readonly WalkStep[], number | null>({ source: this.walk, computation: () => null });
  /** The explanations open with the first step and stay open. */
  protected readonly open = linkedSignal(() => (this.walk(), false));
  readonly playing = computed(() => this.playback.playing() === this);
  protected readonly single = this.playback.single.asReadonly();

  /** Every second part of a line stands between backticks and is code. */
  protected readonly lines = computed(() => this.walk().map((s) => this.language.pick(s.text).split('`')));
  protected readonly spoken = computed(() => {
    const at = this.at();
    return at === null ? '' : `${this.language.ui().diagrams.step(at + 1, this.walk().length)}: ${this.lines()[at].join('')}`;
  });

  /** The page follows the walk until the reader scrolls during Play. */
  private follow = true;

  constructor() {
    effect((onCleanup) => {
      const at = this.at();
      if (!this.playing()) return;
      if (at === null) return this.pause();
      const timer = setTimeout(() => this.tick(), readingTime(this.lines()[at].join('')));
      onCleanup(() => clearTimeout(timer));
    });
    effect((onCleanup) => {
      if (!this.playing()) return;
      const scrolled = new AbortController();
      const stop = () => (this.follow = false);
      for (const type of ['wheel', 'touchmove']) addEventListener(type, stop, { passive: true, signal: scrolled.signal });
      onCleanup(() => scrolled.abort());
    });
    afterRenderEffect(() => {
      if (this.at() === null || !this.follow) return;
      this.showActiveCell();
      this.showActiveParts();
    });
    inject(DestroyRef).onDestroy(() => this.pause());
  }

  /** Whether the step lights up a part, has done so, or will do so later. */
  stateOf(parts: readonly number[]): 'on' | 'past' | 'ahead' | null {
    const at = this.at();
    if (at === null) return null;
    const lights = (s: WalkStep) => s.on.some((p) => parts.includes(p));
    const walk = this.walk();
    if (lights(walk[at])) return 'on';
    if (walk.slice(0, at).some(lights)) return 'past';
    return walk.slice(at + 1).some(lights) ? 'ahead' : null;
  }

  protected toggle(): void {
    if (this.playing()) return this.pause();
    const at = this.at();
    if (at === null || at === this.walk().length - 1) this.show(0);
    this.follow = true;
    this.playback.playing.set(this);
  }

  protected go(step: number): void {
    this.pause();
    if (step < 0 || step >= this.walk().length) return;
    this.follow = true;
    this.show(step);
  }

  /** The whole diagram with all explanations; a second click closes them. */
  protected showAll(): void {
    this.pause();
    this.open.set(this.at() !== null || !this.open());
    this.at.set(null);
  }

  protected setSingle(on: boolean): void {
    this.playback.single.set(on);
    if (on && this.at() === null) this.show(0);
  }

  private show(step: number): void {
    this.at.set(step);
    this.open.set(true);
  }

  private pause(): void {
    if (this.playing()) this.playback.playing.set(null);
  }

  private tick(): void {
    const next = (this.at() ?? 0) + 1;
    const { top, bottom } = this.host.getBoundingClientRect();
    const inView = bottom > 0 && top < innerHeight && !document.hidden;
    if (inView && next < this.walk().length) this.show(next);
    else this.pause();
  }

  /** Scrolls only when needed: to the whole diagram if it fits below the top bar, else to the parts of the step. */
  private showActiveParts(): void {
    const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    const top = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--topbar')) + 16;
    if (this.host.offsetHeight <= innerHeight - top) return this.host.scrollIntoView({ block: 'nearest', behavior });

    // Phones do not show every line and arrow.
    const boxes = [...this.host.querySelectorAll('.is-on')].map((p) => p.getBoundingClientRect()).filter((r) => r.width || r.height);
    if (!boxes.length) return;
    const above = Math.min(...boxes.map((r) => r.top)) - top;
    // The panel stands at the bottom of the window as long as the diagram goes on below it.
    const below = Math.max(...boxes.map((r) => r.bottom)) + 16 - (innerHeight - (this.host.querySelector('.panel')?.clientHeight ?? 0));
    const by = above < 0 ? above : Math.min(above, Math.max(0, below));
    if (by) scrollBy({ top: by, behavior });
  }

  /** A wide table scrolls sideways in its own box. The names of its rows stay on the left and cover what is below them. */
  private showActiveCell(): void {
    const table = this.host.querySelector('.scroll');
    const cell = table?.querySelector('.is-on.glow')?.getBoundingClientRect();
    if (!table || !cell || table.scrollWidth <= table.clientWidth) return;
    const left = cell.left - (table.querySelector('tbody th')?.getBoundingClientRect().right ?? 0) - 5;
    const right = cell.right - table.getBoundingClientRect().right;
    table.scrollLeft += left < 0 ? left : Math.min(left, Math.max(0, right));
  }
}
