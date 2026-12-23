import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { Language } from '../../core/language';
import { LanesData } from '../../data/diagrams/types';
import { Part } from './part';

/**
 * Messages between two or three sides, from top to bottom. With three sides on a phone the arrows
 * become a list that names both sides.
 */
@Component({
  selector: 'app-diagram-lanes',
  imports: [Part],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="lanes" [class.many]="data().actors.length > 2" [style.--n]="data().actors.length">
      <div class="actors" aria-hidden="true">
        @for (actor of data().actors; track $index) {
          <strong>{{ language.pick(actor) }}</strong>
        }
      </div>
      <ol>
        @for (m of messages(); track $index) {
          <li
            [appPart]="$index"
            [class.back]="m.to < m.from"
            [class.reply]="m.reply"
            [class.self]="m.to === m.from"
            [style.--at]="m.at"
            [style.--span]="m.span"
          >
            <span class="who">{{ m.who }}</span>
            <span class="text glow">
              @if (m.repeat) {
                <span class="again" aria-hidden="true">↺</span>
              }
              {{ language.pick(m.text) }}
            </span>
          </li>
        }
      </ol>
    </div>
  `,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    .lanes {
      position: relative;
      max-width: 860px;
      margin: 0 auto;
    }
    .actors {
      display: grid;
      grid-template-columns: repeat(var(--n), minmax(0, 1fr));
      gap: 10px;
    }
    .actors strong {
      padding: 8px 6px;
      border: 1px solid var(--accent);
      border-radius: 8px;
      background: var(--accent-soft);
      line-height: 1.3;
      text-align: center;
    }
    ol {
      margin: 0;
      padding: 12px 0;
      list-style: none;
      /* One line below the name of each side. */
      background: linear-gradient(90deg, transparent calc(50% - 1px), var(--border) calc(50% - 1px) calc(50% + 1px), transparent calc(50% + 1px)) 0 0 /
        calc(100% / var(--n)) 100%;
    }
    li {
      position: relative;
      width: calc(100% * var(--span) / var(--n));
      margin: 0 0 14px calc(100% * (var(--at) + 0.5) / var(--n));
      padding: 0 8px 6px;
      border-bottom: 2px solid var(--accent);
      font-size: 0.92rem;
      line-height: 1.35;
      text-align: center;
    }
    li:last-child {
      margin-bottom: 4px;
    }
    li::after {
      position: absolute;
      right: 0;
      bottom: -7px;
      border: solid transparent;
      border-width: 6px 0 6px 11px;
      border-left-color: var(--accent);
      content: '';
    }
    .reply {
      border-bottom-style: dashed;
    }
    .back::after {
      right: auto;
      left: 0;
      border-width: 6px 11px 6px 0;
      border-right-color: var(--accent);
      border-left-color: transparent;
    }
    .text {
      padding: 0 4px;
      border-radius: 4px;
      background: var(--surface);
    }
    .is-on .text {
      background: var(--accent-soft);
    }
    /* The message travels from the sender to the receiver. */
    .is-on:not(.self) {
      animation: travel 0.9s ease-out;
    }
    .is-on.back {
      animation-name: travel-back;
    }
    @keyframes travel {
      from {
        clip-path: inset(-4px 100% -12px 0);
      }
      to {
        clip-path: inset(-4px 0 -12px 0);
      }
    }
    @keyframes travel-back {
      from {
        clip-path: inset(-4px 0 -12px 100%);
      }
      to {
        clip-path: inset(-4px 0 -12px 0);
      }
    }
    .self {
      width: calc(100% / var(--n) - 16px);
      margin-left: calc(100% * var(--at) / var(--n) + 8px);
      padding: 6px 8px;
      border: 1px solid var(--border);
      border-radius: 8px;
      background: var(--surface-2);
    }
    .self .text {
      background: none;
    }
    .self::after {
      content: none;
    }
    .again {
      color: var(--accent);
      font-weight: 700;
    }
    .who {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }
    @container (max-width: 560px) {
      .many .actors {
        display: none;
      }
      .many ol {
        display: grid;
        gap: 8px;
        padding: 0;
        background: none;
      }
      .many li {
        display: grid;
        width: auto;
        margin: 0;
        padding: 8px 12px;
        border: 1px solid var(--border);
        border-left: 4px solid var(--accent);
        border-radius: 8px;
        background: var(--surface-2);
        text-align: left;
      }
      .many li.reply {
        border-left-style: dashed;
      }
      .many li::after {
        content: none;
      }
      /* The whole card lights up here, not only its text. */
      .many li.is-on {
        background: var(--accent-soft);
        box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent) 30%, transparent);
      }
      .many .text {
        padding: 0;
        background: none;
        box-shadow: none;
      }
      .many .who {
        position: static;
        width: auto;
        height: auto;
        clip-path: none;
        color: var(--accent);
        font-size: 0.85rem;
        font-weight: 700;
        white-space: normal;
      }
    }
  `,
})
export class Lanes {
  protected readonly language = inject(Language);

  readonly data = input.required<LanesData>();

  protected readonly messages = computed(() => {
    const { actors, messages } = this.data();
    const name = (i: number) => this.language.pick(actors[i]);
    return messages.map((m) => ({
      ...m,
      reply: m.reply ?? m.to < m.from,
      who: m.from === m.to ? name(m.from) : `${name(m.from)} → ${name(m.to)}`,
      at: Math.min(m.from, m.to),
      span: Math.abs(m.from - m.to),
    }));
  });
}
