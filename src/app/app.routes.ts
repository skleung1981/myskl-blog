import { Routes } from '@angular/router';
import { findPost } from './data/posts';
import { findProject } from './data/projects';
import { postHtmlResolver } from './features/posts/post-html.resolver';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
    title: 'myskl — Java Developer',
  },
  {
    path: 'projects',
    loadComponent: () => import('./features/projects/projects').then((m) => m.Projects),
    title: 'Projects — myskl',
  },
  {
    path: 'projects/:slug',
    loadComponent: () => import('./features/projects/project-detail').then((m) => m.ProjectDetail),
    title: (route) =>
      `${findProject(route.paramMap.get('slug'))?.name ?? 'Project not found'} — myskl`,
  },
  {
    path: 'homelab',
    loadComponent: () => import('./features/homelab/homelab').then((m) => m.Homelab),
    title: 'Homelab — myskl',
  },
  {
    path: 'posts/:slug',
    loadComponent: () => import('./features/posts/post-detail').then((m) => m.PostDetail),
    resolve: { html: postHtmlResolver },
    title: (route) => `${findPost(route.paramMap.get('slug'))?.title ?? 'Post not found'} — myskl`,
  },
];
