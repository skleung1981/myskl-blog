import { RenderMode, ServerRoute } from '@angular/ssr';
import { POSTS } from './data/posts';
import { PROJECTS } from './data/projects';

export const serverRoutes: ServerRoute[] = [
  {
    // One static page per project, e.g. projects/private-iot-hub/index.html
    path: 'projects/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => PROJECTS.map((p) => ({ slug: p.slug })),
  },
  {
    // One static page per post, e.g. posts/learning-terraform/index.html
    path: 'posts/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => POSTS.map((p) => ({ slug: p.slug })),
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
