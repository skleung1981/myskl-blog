import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { environment } from '../environments/environment';
import { LATEST_POST } from './data/posts';

interface NavItem {
  readonly label: string;
  readonly path: string;
  /** Section on the target page; omit for a standalone page. */
  readonly fragment?: string;
}

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly siteLabel = environment.label;
  protected readonly isProd = environment.name === 'prod';
  protected readonly nav: readonly NavItem[] = [
    { label: 'Projects', path: '/projects' },
    { label: 'Homelab', path: '/homelab' },
    { label: 'Writing', path: `/posts/${LATEST_POST.slug}` },
  ];
}
