import { Component, computed, input } from '@angular/core';
import { HomelabDevice, HomelabService, HomelabStatus } from '../../data/models';
import { BentoCard } from './bento-card';

interface NodeView {
  readonly hostname: string;
  readonly board: string;
  readonly spec: string;
  readonly role: string;
  readonly status: HomelabStatus;
}

const STATUS_COLOR: Record<HomelabStatus, string> = {
  active: 'text-ok',
  idle: 'text-off',
  offline: 'text-warn',
};

@Component({
  selector: 'app-homelab-card',
  imports: [BentoCard],
  template: `
    <app-bento-card label="homelab" heading="Lab overview">
      <div class="grid gap-6 lg:grid-cols-5">
        <!-- Topology sketch -->
        <figure class="lg:col-span-2">
          <svg
            viewBox="0 0 320 200"
            class="h-auto w-full font-mono"
            role="img"
            aria-labelledby="topo-title topo-desc"
          >
            <title id="topo-title">Homelab topology</title>
            <desc id="topo-desc">
              Saturn (Ryzen desktop, active), Epimetheus (Raspberry Pi 5, active) and Janus
              (Raspberry Pi 3B+, idle) connect to the home LAN. Pico 1 and Pico 2 connect to Janus.
            </desc>
            <g class="stroke-border" stroke-width="1.5" fill="none">
              <path d="M160 40 V70" />
              <path d="M60 70 H260" />
              <path d="M60 70 V95" />
              <path d="M160 70 V95" />
              <path d="M260 70 V95" />
              <path
                d="M260 125 V145 M230 145 H290 M230 145 V160 M290 145 V160"
                stroke-dasharray="3 3"
              />
            </g>
            <g class="text-[10px]">
              <rect
                x="125"
                y="14"
                width="70"
                height="26"
                rx="6"
                class="fill-surface-2 stroke-accent"
              />
              <text x="160" y="31" text-anchor="middle" class="fill-accent">LAN</text>

              <rect x="20" y="95" width="80" height="30" rx="6" class="fill-surface-2 stroke-ok" />
              <text x="60" y="108" text-anchor="middle" class="fill-text">Saturn</text>
              <text x="60" y="120" text-anchor="middle" class="fill-muted text-[8px]">
                Ryzen 7 9700X
              </text>

              <rect x="120" y="95" width="80" height="30" rx="6" class="fill-surface-2 stroke-ok" />
              <text x="160" y="108" text-anchor="middle" class="fill-text">Epimetheus</text>
              <text x="160" y="120" text-anchor="middle" class="fill-muted text-[8px]">Pi 5</text>

              <rect
                x="220"
                y="95"
                width="80"
                height="30"
                rx="6"
                class="fill-surface-2 stroke-border"
              />
              <text x="260" y="108" text-anchor="middle" class="fill-text">Janus</text>
              <text x="260" y="120" text-anchor="middle" class="fill-muted text-[8px]">Pi 3B+</text>

              <rect
                x="202"
                y="160"
                width="56"
                height="24"
                rx="6"
                class="fill-surface-2 stroke-border"
              />
              <text x="230" y="176" text-anchor="middle" class="fill-muted">Pico 1</text>

              <rect
                x="262"
                y="160"
                width="56"
                height="24"
                rx="6"
                class="fill-surface-2 stroke-border"
              />
              <text x="290" y="176" text-anchor="middle" class="fill-muted">Pico 2</text>
            </g>
          </svg>
          <figcaption class="mt-3">
            <h3 class="font-mono text-xs text-muted">Running services</h3>
            <ul class="mt-2 flex flex-wrap gap-2">
              @for (svc of services(); track svc.name) {
                <li
                  class="rounded-full border border-border px-2.5 py-0.5 font-mono text-xs text-text"
                >
                  {{ svc.name }} <span class="text-muted">&#64; {{ svc.host }}</span>
                </li>
              }
            </ul>
          </figcaption>
        </figure>

        <!-- Node list -->
        <div class="lg:col-span-3">
          <h3 class="font-mono text-xs text-muted">Nodes</h3>
          <ul class="mt-2 divide-y divide-border/60">
            @for (node of nodes(); track node.hostname) {
              <li class="grid gap-x-4 gap-y-1 py-2.5 text-sm sm:grid-cols-[7rem_1fr_auto]">
                <div class="flex items-center justify-between sm:contents">
                  <span class="font-mono font-medium text-text">{{ node.hostname }}</span>
                  <span
                    class="inline-flex items-center gap-1.5 font-mono text-xs sm:order-last"
                    [class]="statusColor[node.status]"
                  >
                    <span class="size-2 rounded-full bg-current" aria-hidden="true"></span>
                    {{ node.status }}
                  </span>
                </div>
                <div class="text-muted">
                  <p class="text-text">{{ node.board }}</p>
                  <p>{{ node.spec }}</p>
                  <p class="text-xs">{{ node.role }}</p>
                </div>
              </li>
            }
          </ul>
        </div>
      </div>
    </app-bento-card>
  `,
})
export class HomelabCard {
  readonly devices = input.required<readonly HomelabDevice[]>();
  readonly services = input.required<readonly HomelabService[]>();

  protected readonly statusColor = STATUS_COLOR;

  /** Identical devices (same board, spec and role) are merged into one row, e.g. "Pico 1 & 2". */
  protected readonly nodes = computed<NodeView[]>(() => {
    const groups = new Map<string, NodeView[]>();
    for (const d of this.devices()) {
      const view: NodeView = {
        hostname: d.hostname,
        board: d.motherboard,
        spec: [d.cpu, d.memory, d.gpu].filter(Boolean).join(' · '),
        role: d.usage[0] ?? 'Spare / experiments',
        status: d.status,
      };
      const key = [view.board, view.spec, view.role, view.status].join('|');
      groups.set(key, [...(groups.get(key) ?? []), view]);
    }
    return [...groups.values()].map((group) => ({
      ...group[0],
      hostname: mergeHostnames(group.map((n) => n.hostname)),
    }));
  });
}

/** ["Pico 1", "Pico 2"] → "Pico 1 & 2"; unrelated names are joined with " & ". */
function mergeHostnames(names: readonly string[]): string {
  if (names.length === 1) return names[0];
  const prefix = names[0].slice(0, names[0].lastIndexOf(' ') + 1);
  return prefix && names.every((n) => n.startsWith(prefix))
    ? prefix + names.map((n) => n.slice(prefix.length)).join(' & ')
    : names.join(' & ');
}
