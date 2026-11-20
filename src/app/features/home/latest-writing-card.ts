import { Component, computed, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Post } from '../../data/models';
import { BentoCard } from './bento-card';

@Component({
  selector: 'app-latest-writing-card',
  imports: [RouterLink, BentoCard, DatePipe],
  template: `
    <app-bento-card label="latest writing" heading="Tech notes & life logs">
      <ol class="divide-y divide-border/60">
        @for (post of sorted(); track post.slug) {
          <li>
            <a
              [routerLink]="['/posts', post.slug]"
              class="group flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:gap-4"
            >
              <time [attr.datetime]="post.date" class="shrink-0 font-mono text-xs text-muted">{{
                post.date | date: 'yyyy-MM-dd' : 'UTC'
              }}</time>
              <span
                class="w-fit shrink-0 rounded-md px-2 py-0.5 font-mono text-xs"
                [class]="
                  post.category === 'tech' ? 'bg-surface-2 text-accent' : 'bg-surface-2 text-warn'
                "
                >{{ post.tag }}</span
              >
              <span
                class="text-text group-hover:underline group-hover:decoration-accent group-hover:underline-offset-4"
                >{{ post.title }}</span
              >
            </a>
          </li>
        }
      </ol>
    </app-bento-card>
  `,
})
export class LatestWritingCard {
  readonly posts = input.required<readonly Post[]>();
  readonly limit = input(5);

  protected readonly sorted = computed(() =>
    [...this.posts()].sort((a, b) => b.date.localeCompare(a.date)).slice(0, this.limit()),
  );
}
