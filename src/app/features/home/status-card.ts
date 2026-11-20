import { Component, input } from '@angular/core';
import { StatusItem } from '../../data/models';
import { BentoCard } from './bento-card';

@Component({
  selector: 'app-status-card',
  imports: [BentoCard],
  template: `
    <app-bento-card class="h-full" label="status" heading="Current Side Projects">
      <ul class="flex flex-col gap-3">
        @for (item of items(); track item.label) {
          <li class="flex items-start gap-3">
            <span class="relative mt-1.5 flex size-2.5 shrink-0" aria-hidden="true">
              <span
                class="ping absolute inline-flex size-full rounded-full bg-ok opacity-60"
              ></span>
              <span class="relative inline-flex size-2.5 rounded-full bg-ok"></span>
            </span>
            <div>
              <p class="font-medium text-text">{{ item.label }}</p>
              <p class="font-mono text-xs text-muted">{{ item.detail }}</p>
            </div>
          </li>
        }
      </ul>
    </app-bento-card>
  `,
  styles: `
    .ping {
      animation: ping 1.8s cubic-bezier(0, 0, 0.2, 1) infinite;
    }
    @keyframes ping {
      75%,
      100% {
        transform: scale(2.2);
        opacity: 0;
      }
    }
  `,
})
export class StatusCard {
  readonly items = input.required<readonly StatusItem[]>();
}
