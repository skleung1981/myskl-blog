import { Component, computed, input } from '@angular/core';
import { Book } from '../../data/models';
import { BentoCard } from './bento-card';

const clampPercent = (value: number) => Math.min(100, Math.max(0, Math.round(value)));

@Component({
  selector: 'app-reading-card',
  imports: [BentoCard],
  template: `
    <app-bento-card class="h-full" label="reading" heading="On my desk">
      <ul class="flex flex-col gap-4">
        @for (book of entries(); track book.title; let i = $index) {
          <li>
            <p class="font-medium leading-snug text-text">
              <cite class="not-italic">{{ book.title }}</cite>
            </p>
            <p class="text-sm text-muted">
              {{ book.author }}
              @if (book.publisher) {
                <span aria-hidden="true"> · </span>
                <span class="sr-only">, published by </span>{{ book.publisher }}
              }
            </p>
            <div class="mt-2 flex items-center gap-3">
              <progress
                class="h-2 w-full overflow-hidden rounded-full"
                max="100"
                [value]="book.percent"
                [attr.aria-label]="'Reading progress for ' + book.title"
              ></progress>
              <span
                class="w-9 shrink-0 text-right font-mono text-xs text-muted"
                data-testid="reading-percent"
                >{{ book.percent }}%</span
              >
            </div>
          </li>
        }
      </ul>
    </app-bento-card>
  `,
  styles: `
    progress {
      appearance: none;
      background-color: var(--color-surface-2);
      border: 0;
    }
    progress::-webkit-progress-bar {
      background-color: var(--color-surface-2);
    }
    progress::-webkit-progress-value {
      background-color: var(--color-accent);
      border-radius: 9999px;
    }
    progress::-moz-progress-bar {
      background-color: var(--color-accent);
      border-radius: 9999px;
    }
  `,
})
export class ReadingCard {
  readonly books = input.required<readonly Book[]>();
  protected readonly entries = computed(() =>
    this.books().map((book) => ({ ...book, percent: clampPercent(book.progress) })),
  );
}
