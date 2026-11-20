import { Component } from '@angular/core';
import { PROJECTS } from '../../data/projects';
import { ProjectCard } from '../home/project-card';

@Component({
  selector: 'app-projects',
  imports: [ProjectCard],
  template: `
    <main id="main" tabindex="-1" class="mx-auto max-w-6xl px-4 pb-16 outline-none sm:px-6">
      <header class="mb-6">
        <p class="font-mono text-sm text-accent" aria-hidden="true">// projects</p>
        <h1 class="mt-1 text-3xl font-bold tracking-tight text-text">Projects</h1>
        <p class="mt-2 max-w-prose text-muted">
          Things I am building on the side, from this blog to my homelab hardware.
        </p>
      </header>

      <ul class="grid grid-cols-1 gap-4 md:grid-cols-2">
        @for (project of projects; track project.slug) {
          <li>
            <app-project-card class="h-full" label="project" [project]="project" />
          </li>
        }
      </ul>
    </main>
  `,
})
export class Projects {
  protected readonly projects = PROJECTS;
}
