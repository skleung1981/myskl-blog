import { Component, input } from '@angular/core';

let nextId = 0;

@Component({
  selector: 'app-bento-card',
  host: {
    class:
      'block rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/60',
  },
  template: `
    <section [attr.aria-labelledby]="headingId" class="flex h-full flex-col gap-4">
      <header>
        <p class="font-mono text-xs tracking-wide text-accent" aria-hidden="true">
          // {{ label() }}
        </p>
        <h2 [id]="headingId" class="mt-1 text-lg font-semibold text-text">{{ heading() }}</h2>
      </header>
      <ng-content />
    </section>
  `,
})
export class BentoCard {
  readonly label = input.required<string>();
  readonly heading = input.required<string>();
  protected readonly headingId = `bento-heading-${nextId++}`;
}
