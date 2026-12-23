import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { Language } from '../../core/language';
import { PictureData } from '../../data/diagrams/types';
import { DiffusionPicture } from './diffusion-picture';
import { INVOICE_STAGES, InvoicePicture } from './invoice-picture';
import { Part } from './part';
import { VISION_VIEWS, VisionPicture } from './vision-picture';

/** Drawn panels with a title and a text below each one. */
@Component({
  selector: 'app-diagram-picture',
  imports: [VisionPicture, DiffusionPicture, InvoicePicture, Part],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ol [style.--cols]="columns()" [class.pages]="data().picture === 'invoice'">
      @for (panel of panels(); track $index) {
        <li [appPart]="$index">
          @switch (data().picture) {
            @case ('vision') {
              <app-vision-picture class="glow" [view]="panel.view" />
            }
            @case ('diffusion') {
              <app-diffusion-picture class="glow" [noise]="panel.noise" />
            }
            @case ('invoice') {
              <app-invoice-picture class="glow" [stage]="panel.stage" />
            }
          }
          <strong>{{ language.pick(panel.title) }}</strong>
          @if (panel.text; as text) {
            <span>{{ language.pick(text) }}</span>
          }
        </li>
      }
    </ol>
  `,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    ol {
      display: grid;
      grid-template-columns: repeat(var(--cols), minmax(0, 1fr));
      gap: 18px;
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      display: grid;
      align-content: start;
      min-width: 0;
      line-height: 1.4;
    }
    strong {
      margin-top: 8px;
    }
    li > span {
      color: var(--muted);
      font-size: 0.9rem;
    }
    @container (max-width: 560px) {
      ol {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 14px 12px;
      }
      ol.pages {
        grid-template-columns: minmax(0, 1fr);
      }
    }
  `,
})
export class Picture {
  protected readonly language = inject(Language);

  readonly data = input.required<PictureData>();

  protected readonly columns = computed(() => (this.data().panels.length === 4 ? 4 : 3));
  protected readonly panels = computed(() => {
    const { panels } = this.data();
    return panels.map((panel, i) => ({
      ...panel,
      view: VISION_VIEWS[i % VISION_VIEWS.length],
      stage: INVOICE_STAGES[i % INVOICE_STAGES.length],
      noise: panels.length > 1 ? 1 - i / (panels.length - 1) : 0,
    }));
  });
}
