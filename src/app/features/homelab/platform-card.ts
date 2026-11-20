import { Component, input } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { PlatformNamespace } from '../../data/models';
import { BentoCard } from '../home/bento-card';

@Component({
  selector: 'app-platform-card',
  imports: [BentoCard, NgOptimizedImage],
  template: `
    <app-bento-card label="saturn" heading="Self-hosted CI/CD & application platform">
      <p class="text-sm text-muted">
        Single-node Kubernetes cluster on Saturn · Calico CNI · NVIDIA GPU · GitOps with Argo CD
      </p>

      <figure>
        <a
          [href]="diagram().src"
          target="_blank"
          rel="noopener"
          class="block overflow-hidden rounded-xl border border-border transition-colors hover:border-accent/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <img
            [ngSrc]="diagram().src"
            [width]="diagram().width"
            [height]="diagram().height"
            class="h-auto w-full"
            alt="Architecture diagram of the Saturn Kubernetes node: ingress-nginx in front of the saturn-cicd, saturn-gitops, saturn-frontend and saturn-backend namespaces, on top of kube-system."
          />
          <span class="sr-only">(opens full-size diagram in a new tab)</span>
        </a>
        <figcaption class="mt-1 text-right font-mono text-xs text-muted">
          Select the diagram to view it full size
        </figcaption>
      </figure>

      <div class="grid gap-6 lg:grid-cols-2">
        <div>
          <h3 class="font-mono text-xs text-muted">Delivery flow</h3>
          <ol class="mt-2 flex flex-col gap-2 text-sm">
            @for (step of flow(); track step; let i = $index) {
              <li class="flex gap-3">
                <span
                  class="flex size-5 shrink-0 items-center justify-center rounded-full border border-accent font-mono text-[10px] text-accent"
                  aria-hidden="true"
                  >{{ i + 1 }}</span
                >
                <span class="text-text">{{ step }}</span>
              </li>
            }
          </ol>
        </div>
        <div>
          <h3 class="font-mono text-xs text-muted">Namespaces</h3>
          <dl class="mt-2 flex flex-col gap-3 text-sm">
            @for (ns of namespaces(); track ns.name) {
              <div>
                <dt class="font-mono text-text">{{ ns.name }}</dt>
                <dd class="text-muted">{{ ns.services.join(' · ') }}</dd>
              </div>
            }
          </dl>
        </div>
      </div>
    </app-bento-card>
  `,
})
export class PlatformCard {
  readonly diagram = input.required<{ src: string; width: number; height: number }>();
  readonly flow = input.required<readonly string[]>();
  readonly namespaces = input.required<readonly PlatformNamespace[]>();
}
