import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Project } from '../../data/models';
import { ArchitectureFlow } from '../projects/architecture-flow';
import { ProjectStatusBadge } from '../projects/project-status';
import { BentoCard } from './bento-card';

@Component({
  selector: 'app-project-card',
  imports: [RouterLink, BentoCard, ArchitectureFlow, ProjectStatusBadge],
  template: `
    <app-bento-card class="h-full" [label]="label()" [heading]="project().name">
      <app-project-status [status]="project().status" />

      @if (project().architecture; as stages) {
        <app-architecture-flow [stages]="stages" />
      }

      <p class="leading-relaxed text-muted">{{ project().summary }}</p>

      @if (project().highlights; as highlights) {
        <ul class="list-disc space-y-1 pl-5 text-sm text-muted marker:text-accent">
          @for (item of highlights; track item) {
            <li>{{ item }}</li>
          }
        </ul>
      }

      <ul class="mt-auto flex flex-wrap gap-2" aria-label="Tech stack">
        @for (tag of project().tags; track tag) {
          <li class="rounded-full bg-surface-2 px-2.5 py-0.5 font-mono text-xs text-accent">
            {{ tag }}
          </li>
        }
      </ul>

      <div class="flex gap-4 text-sm">
        <a
          [routerLink]="['/projects', project().slug]"
          class="font-medium text-accent underline decoration-border underline-offset-4 hover:decoration-accent"
          >Details<span class="sr-only"> about {{ project().name }}</span></a
        >
        @if (project().repo; as repo) {
          <a
            [href]="repo"
            class="text-text underline decoration-border underline-offset-4 hover:decoration-accent"
            >Source<span class="sr-only"> for {{ project().name }}</span></a
          >
        }
        @if (project().demo; as demo) {
          <a
            [href]="demo"
            class="text-text underline decoration-border underline-offset-4 hover:decoration-accent"
            >Live demo<span class="sr-only"> of {{ project().name }}</span></a
          >
        }
      </div>
    </app-bento-card>
  `,
})
export class ProjectCard {
  readonly project = input.required<Project>();
  readonly label = input('featured project');
}
