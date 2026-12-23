import { Directive, computed, inject, input } from '@angular/core';
import { DiagramFrame } from './diagram-frame';

/**
 * A part of a drawing that a step can light up, by its number (or numbers) in reading order. The
 * looks are in styles.css: `is-on`, and a glow around the element with the class `glow`.
 */
@Directive({
  selector: '[appPart]',
  host: {
    class: 'part',
    '[class.is-on]': 'state() === "on"',
    '[class.is-past]': 'state() === "past"',
    '[class.is-ahead]': 'state() === "ahead"',
  },
})
export class Part {
  private readonly frame = inject(DiagramFrame, { optional: true });

  readonly appPart = input.required<number | readonly number[]>();

  protected readonly state = computed(() => {
    const parts = this.appPart();
    return this.frame?.stateOf(typeof parts === 'number' ? [parts] : parts) ?? null;
  });
}
