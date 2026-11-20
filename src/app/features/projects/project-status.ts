import { Component, computed, input } from '@angular/core';
import { ProjectStatus } from '../../data/models';

const STATUS: Record<ProjectStatus, { readonly text: string; readonly color: string }> = {
  live: { text: 'live', color: 'text-ok' },
  'in-progress': { text: 'in progress', color: 'text-accent' },
  planned: { text: 'planned', color: 'text-off' },
};

@Component({
  selector: 'app-project-status',
  host: {
    class:
      'inline-flex w-fit items-center gap-1.5 rounded-full border border-border px-2.5 py-0.5 font-mono text-xs',
    '[class]': 'view().color',
  },
  template: `
    <span class="size-2 rounded-full bg-current" aria-hidden="true"></span>
    <span><span class="sr-only">Status: </span>{{ view().text }}</span>
  `,
})
export class ProjectStatusBadge {
  readonly status = input.required<ProjectStatus>();
  protected readonly view = computed(() => STATUS[this.status()]);
}
