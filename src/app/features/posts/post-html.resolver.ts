import { ResolveFn } from '@angular/router';
import { loadPostHtml } from '../../data/posts';

/** Resolves the post body before activation, so prerendered pages include it. */
export const postHtmlResolver: ResolveFn<string> = (route) =>
  loadPostHtml(route.paramMap.get('slug'));
