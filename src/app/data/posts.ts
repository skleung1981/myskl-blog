import { Post } from './models';
import { POST_INDEX } from './generated/posts.index';
import { POST_CONTENT } from './generated/posts.content';

// Posts are written as Markdown in content/posts and compiled by scripts/build-posts.mjs.

export const POSTS: readonly Post[] = POST_INDEX;

/** Newest first; the build script already sorts the index. */
export const POSTS_NEWEST_FIRST: readonly Post[] = POST_INDEX;

export const LATEST_POST: Post = POSTS_NEWEST_FIRST[0];

export function findPost(slug: string | null): Post | undefined {
  return POSTS.find((p) => p.slug === slug);
}

/** Loads a post's compiled HTML (its own lazy chunk), or '' for an unknown slug. */
export async function loadPostHtml(slug: string | null): Promise<string> {
  const load = slug ? POST_CONTENT[slug] : undefined;
  return load ? load() : '';
}
