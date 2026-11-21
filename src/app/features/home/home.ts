import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROFILE } from '../../data/profile';
import { CURRENTLY_BUILDING } from '../../data/status';
import { CURRENTLY_READING } from '../../data/reading';
import { FEATURED_PROJECTS } from '../../data/projects';
import { HOMELAB_DEVICES, HOMELAB_SERVICES } from '../../data/homelab';
import { POSTS_NEWEST_FIRST } from '../../data/posts';
import { HeroCard } from './hero-card';
import { StatusCard } from './status-card';
import { ReadingCard } from './reading-card';
import { ProjectCard } from './project-card';
import { HomelabCard } from './homelab-card';
import { LatestWritingCard } from './latest-writing-card';

@Component({
  selector: 'app-home',
  imports: [
    RouterLink,
    HeroCard,
    StatusCard,
    ReadingCard,
    ProjectCard,
    HomelabCard,
    LatestWritingCard,
  ],
  template: `
    <main id="main" tabindex="-1" class="mx-auto max-w-6xl px-4 pb-16 outline-none sm:px-6">
      <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
        <app-hero-card class="md:col-span-2 md:row-span-2" [profile]="profile" />
        <app-status-card [items]="building" />
        <app-reading-card [books]="reading" />

        <app-homelab-card
          id="homelab"
          class="scroll-mt-20 md:col-span-3"
          [devices]="devices"
          [services]="services"
        />
        <app-latest-writing-card id="writing" class="scroll-mt-20 md:col-span-3" [posts]="posts" />

        @for (project of projects; track project.name; let i = $index, first = $first) {
          <app-project-card
            class="scroll-mt-20"
            [class]="i % 2 === 0 ? 'md:col-span-1' : 'md:col-span-2'"
            [attr.id]="first ? 'projects' : null"
            [project]="project"
          />
        }

        <p class="text-right md:col-span-3">
          <a
            routerLink="/projects"
            class="font-mono text-sm text-accent underline decoration-border underline-offset-4 hover:decoration-accent"
            >View all projects <span aria-hidden="true">→</span></a
          >
        </p>
      </div>
    </main>
  `,
})
export class Home {
  protected readonly profile = PROFILE;
  protected readonly building = CURRENTLY_BUILDING;
  protected readonly reading = CURRENTLY_READING;
  protected readonly projects = FEATURED_PROJECTS;
  protected readonly devices = HOMELAB_DEVICES;
  protected readonly services = HOMELAB_SERVICES;
  protected readonly posts = POSTS_NEWEST_FIRST;
}
