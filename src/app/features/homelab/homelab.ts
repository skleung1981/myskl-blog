import { Component } from '@angular/core';
import { SATURN_DIAGRAM, SATURN_FLOW, SATURN_NAMESPACES } from '../../data/platform';
import { PlatformCard } from './platform-card';

@Component({
  selector: 'app-homelab',
  imports: [PlatformCard],
  template: `
    <main id="main" tabindex="-1" class="mx-auto max-w-6xl px-4 pb-16 outline-none sm:px-6">
      <header class="mb-6">
        <p class="font-mono text-sm text-accent" aria-hidden="true">// homelab</p>
        <h1 class="mt-1 text-3xl font-bold tracking-tight text-text">Homelab</h1>
        <p class="mt-2 max-w-prose text-muted">
          What runs on Saturn: the CI/CD pipeline, GitOps delivery, and the services behind my apps.
        </p>
      </header>

      <app-platform-card
        id="platform"
        [diagram]="diagram"
        [flow]="flow"
        [namespaces]="namespaces"
      />
    </main>
  `,
})
export class Homelab {
  protected readonly diagram = SATURN_DIAGRAM;
  protected readonly flow = SATURN_FLOW;
  protected readonly namespaces = SATURN_NAMESPACES;
}
