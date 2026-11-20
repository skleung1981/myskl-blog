import { Component, computed, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { findPost, POSTS_NEWEST_FIRST } from '../../data/posts';

@Component({
  selector: 'app-post-detail',
  imports: [RouterLink, DatePipe],
  template: `
    <main id="main" tabindex="-1" class="mx-auto max-w-3xl px-4 pb-16 outline-none sm:px-6">
      <a
        routerLink="/"
        fragment="writing"
        class="font-mono text-sm text-accent underline decoration-border underline-offset-4 hover:decoration-accent"
        ><span aria-hidden="true">← </span>Back to home</a
      >

      @if (post(); as p) {
        <article class="mt-6 rounded-2xl border border-border bg-surface p-6">
          <header>
            <div class="flex items-center gap-3">
              <time [attr.datetime]="p.date" class="font-mono text-xs text-muted">{{
                p.date | date: 'yyyy-MM-dd' : 'UTC'
              }}</time>
              <span
                class="rounded-md bg-surface-2 px-2 py-0.5 font-mono text-xs"
                [class]="p.category === 'tech' ? 'text-accent' : 'text-warn'"
                >{{ p.tag }}</span
              >
            </div>
            <h1 class="mt-3 text-3xl font-bold tracking-tight text-text">{{ p.title }}</h1>
          </header>

          <div class="mt-6 space-y-4 leading-relaxed text-text">
            @for (paragraph of paragraphs(); track $index) {
              <p>{{ paragraph }}</p>
            }
          </div>
        </article>

        @if (newer() || older()) {
          <nav aria-label="More posts" class="mt-6 grid gap-4 text-sm sm:grid-cols-2">
            @if (newer(); as n) {
              <a
                [routerLink]="['/posts', n.slug]"
                class="rounded-xl border border-border p-4 transition-colors hover:border-accent/60"
              >
                <span class="block font-mono text-xs text-muted"
                  ><span aria-hidden="true">← </span>Newer post</span
                >
                <span class="mt-1 block text-text">{{ n.title }}</span>
              </a>
            }
            @if (older(); as o) {
              <a
                [routerLink]="['/posts', o.slug]"
                class="rounded-xl border border-border p-4 text-right transition-colors hover:border-accent/60 sm:col-start-2"
              >
                <span class="block font-mono text-xs text-muted"
                  >Older post<span aria-hidden="true"> →</span></span
                >
                <span class="mt-1 block text-text">{{ o.title }}</span>
              </a>
            }
          </nav>
        }
      } @else {
        <section class="mt-6">
          <h1 class="text-3xl font-bold tracking-tight text-text">Post not found</h1>
          <p class="mt-2 text-muted">There is no post at this address.</p>
        </section>
      }
    </main>
  `,
})
export class PostDetail {
  /** Bound from the :slug route parameter. */
  readonly slug = input.required<string>();

  protected readonly post = computed(() => findPost(this.slug()));

  /** Blank lines in \`content\` separate paragraphs. */
  protected readonly paragraphs = computed(
    () =>
      this.post()
        ?.content.split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean) ?? [],
  );

  private readonly index = computed(() =>
    POSTS_NEWEST_FIRST.findIndex((p) => p.slug === this.slug()),
  );
  protected readonly newer = computed(() =>
    this.index() > 0 ? POSTS_NEWEST_FIRST[this.index() - 1] : undefined,
  );
  protected readonly older = computed(() =>
    this.index() >= 0 ? POSTS_NEWEST_FIRST[this.index() + 1] : undefined,
  );
}
