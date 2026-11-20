import { Component, input } from '@angular/core';
import { Profile } from '../../data/models';

@Component({
  selector: 'app-hero-card',
  host: {
    class: 'relative block overflow-hidden rounded-2xl border border-border bg-surface p-6 md:p-10',
  },
  template: `
    <section aria-labelledby="hero-heading" class="flex h-full flex-col justify-between gap-8">
      <div>
        <p class="font-mono text-sm text-muted">
          <span class="text-ok">{{ profile().handle }}&#64;saturn</span>:<span class="text-accent"
            >~</span
          >$ whoami<span
            class="cursor ml-1 inline-block h-4 w-2 translate-y-0.5 bg-accent"
            aria-hidden="true"
          ></span>
        </p>
        <h1 id="hero-heading" class="mt-4 text-3xl font-bold tracking-tight text-text md:text-4xl">
          {{ profile().name }}
        </h1>
        <p class="mt-2 font-mono text-lg text-accent md:text-xl">{{ profile().role }}</p>
        <p class="mt-6 max-w-prose leading-relaxed text-muted">{{ profile().bio }}</p>
      </div>

      <div class="flex flex-col gap-6">
        <div>
          <h2 class="font-mono text-xs tracking-wide text-muted">// tech stack</h2>
          <ul class="mt-3 flex flex-wrap gap-2">
            @for (skill of profile().stack; track skill.name) {
              <li
                class="flex items-center gap-2 rounded-lg border border-border bg-surface-2 py-1 pr-3 pl-1 text-sm text-text"
              >
                <span
                  class="grid size-6 place-items-center rounded-md bg-bg font-mono text-[0.65rem] font-bold text-accent"
                  aria-hidden="true"
                  >{{ skill.short }}</span
                >
                {{ skill.name }}
              </li>
            }
          </ul>
        </div>

        <ul class="flex flex-wrap gap-3">
          @for (link of profile().links; track link.href; let first = $first) {
            <li>
              <a
                [href]="link.href"
                class="inline-flex items-center rounded-lg px-4 py-2 text-sm font-medium transition-colors"
                [class]="
                  first
                    ? 'bg-accent text-bg hover:opacity-90'
                    : 'border border-border text-text hover:border-accent'
                "
                >{{ link.label }}</a
              >
            </li>
          }
        </ul>
      </div>
    </section>
  `,
  styles: `
    .cursor {
      animation: blink 1.1s steps(1) infinite;
    }
    @keyframes blink {
      50% {
        opacity: 0;
      }
    }
  `,
})
export class HeroCard {
  readonly profile = input.required<Profile>();
}
