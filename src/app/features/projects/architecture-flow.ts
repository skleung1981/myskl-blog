import { Component, input } from '@angular/core';

@Component({
  selector: 'app-architecture-flow',
  template: `
    <ol
      class="flex flex-wrap items-center gap-2 rounded-xl border border-dashed border-border bg-surface-2 p-4 font-mono text-xs"
      [attr.aria-label]="'Architecture: ' + stages().join(' to ')"
    >
      @for (stage of stages(); track stage; let last = $last) {
        <li class="flex items-center gap-2">
          <span class="rounded-md border border-border bg-bg px-2 py-1 text-text">{{ stage }}</span>
          @if (!last) {
            <span class="text-accent" aria-hidden="true">→</span>
          }
        </li>
      }
    </ol>
  `,
})
export class ArchitectureFlow {
  readonly stages = input.required<readonly string[]>();
}
