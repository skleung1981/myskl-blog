import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { findProject } from '../../data/projects';
import { ArchitectureFlow } from './architecture-flow';
import { ProjectStatusBadge } from './project-status';

@Component({
  selector: 'app-project-detail',
  imports: [RouterLink, ArchitectureFlow, ProjectStatusBadge],
  template: `
    <main id="main" tabindex="-1" class="mx-auto max-w-3xl px-4 pb-16 outline-none sm:px-6">
      <a
        routerLink="/projects"
        class="font-mono text-sm text-accent underline decoration-border underline-offset-4 hover:decoration-accent"
        ><span aria-hidden="true">← </span>All projects</a
      >

      @if (project(); as p) {
        <article class="mt-6 space-y-8">
          <header>
            <p class="font-mono text-sm text-accent" aria-hidden="true">// project</p>
            <h1 class="mt-1 text-3xl font-bold tracking-tight text-text">{{ p.name }}</h1>
            <app-project-status class="mt-3" [status]="p.status" />
            <p class="mt-4 max-w-prose leading-relaxed text-muted">{{ p.summary }}</p>
          </header>

          @if (p.highlights; as highlights) {
            <section aria-labelledby="features-heading">
              <h2 id="features-heading" class="text-lg font-semibold text-text">Features</h2>
              <ul class="mt-3 list-disc space-y-1.5 pl-5 text-muted marker:text-accent">
                @for (item of highlights; track item) {
                  <li>{{ item }}</li>
                }
              </ul>
            </section>
          }

          @for (section of p.sections; track section.heading; let i = $index) {
            <section [attr.aria-labelledby]="'section-heading-' + i">
              <h2 [id]="'section-heading-' + i" class="text-lg font-semibold text-text">
                {{ section.heading }}
              </h2>
              <ul class="mt-3 list-disc space-y-1.5 pl-5 text-muted marker:text-accent">
                @for (item of section.items; track item) {
                  <li>{{ item }}</li>
                }
              </ul>
            </section>
          }

          @if (p.architecture; as stages) {
            <section aria-labelledby="architecture-heading">
              <h2 id="architecture-heading" class="text-lg font-semibold text-text">
                Architecture
              </h2>
              <app-architecture-flow class="mt-3 block" [stages]="stages" />
            </section>
          }

          <section aria-labelledby="stack-heading">
            <h2 id="stack-heading" class="text-lg font-semibold text-text">Tech stack</h2>
            <ul class="mt-3 flex flex-wrap gap-2">
              @for (tag of p.tags; track tag) {
                <li class="rounded-full bg-surface-2 px-2.5 py-0.5 font-mono text-xs text-accent">
                  {{ tag }}
                </li>
              }
            </ul>
          </section>

          @if (p.repo || p.demo) {
            <section aria-labelledby="links-heading">
              <h2 id="links-heading" class="text-lg font-semibold text-text">Links</h2>
              <div class="mt-3 flex gap-4 text-sm">
                @if (p.repo; as repo) {
                  <a
                    [href]="repo"
                    class="text-text underline decoration-border underline-offset-4 hover:decoration-accent"
                    >Source code</a
                  >
                }
                @if (p.demo; as demo) {
                  <a
                    [href]="demo"
                    class="text-text underline decoration-border underline-offset-4 hover:decoration-accent"
                    >Live demo</a
                  >
                }
              </div>
            </section>
          }
        </article>
      } @else {
        <section class="mt-6">
          <h1 class="text-3xl font-bold tracking-tight text-text">Project not found</h1>
          <p class="mt-2 text-muted">There is no project at this address.</p>
        </section>
      }
    </main>
  `,
})
export class ProjectDetail {
  /** Bound from the :slug route parameter. */
  readonly slug = input.required<string>();
  protected readonly project = computed(() => findProject(this.slug()));
}
