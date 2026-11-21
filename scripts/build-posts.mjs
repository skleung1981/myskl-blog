#!/usr/bin/env node
/**
 * Compiles content/posts/*.md into TypeScript modules under src/app/data/generated/.
 *
 *   node scripts/build-posts.mjs           build once
 *   node scripts/build-posts.mjs --watch   rebuild when content/posts changes
 *
 * Outputs (gitignored):
 *   posts.index.ts      metadata for every post, newest first (no bodies)
 *   posts.content.ts    slug -> lazy import of that post's HTML (one chunk per post)
 *   content/<slug>.ts   `export default '<html>'`
 *   shiki.css           classes for highlighted code (Angular's sanitizer strips inline styles)
 */
import { existsSync, readFileSync, watch } from 'node:fs';
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';
import { Marked } from 'marked';
import { bundledLanguages, createHighlighter } from 'shiki';
import { transformerStyleToClass } from '@shikijs/transformers';
import { imageSize } from 'image-size';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const CATEGORIES = ['tech', 'life'];
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
/** `yyyy-MM-dd`, optionally with a time used only to order posts on the same day. */
const DATE = /^(\d{4}-\d{2}-\d{2})(?:T(\d{2}:\d{2})(?::\d{2})?)?$/;
const WORDS_PER_MINUTE = 200;
/** Auto summaries are cut to roughly a search-snippet length. */
const SUMMARY_MAX = 160;
const THEMES = { light: 'github-light', dark: 'github-dark' };

export class PostError extends Error {
  constructor(file, message) {
    super(`${file}: ${message}`);
    this.name = 'PostError';
  }
}

/** YAML turns a bare `2026-11-15` into a Date, so accept both and normalise to a string. */
function normaliseDate(value) {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 16).replace('T00:00', '');
  }
  return typeof value === 'string' ? value.trim() : '';
}

function requireString(file, data, key) {
  const value = data[key];
  if (typeof value !== 'string' || !value.trim()) {
    throw new PostError(file, `frontmatter "${key}" is required and must be text`);
  }
  return value.trim();
}

function escapeHtml(text) {
  return text.replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
}

/** Strips Markdown down to plain text for summaries and word counts. */
function toPlainText(markdown) {
  return markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)]\([^)]*\)/g, '$1')
    .replace(/[`*_>#~|-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function truncate(text, max) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max + 1);
  const end = cut.lastIndexOf(' ');
  return `${cut.slice(0, end > max / 2 ? end : max).replace(/[\s,.;:–—-]+$/, '')}…`;
}

function firstParagraph(markdown) {
  const block = markdown
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .find((b) => b && !/^(#|```|!\[|>|[-*] |\d+\. |<)/.test(b));
  return block ? truncate(toPlainText(block), SUMMARY_MAX) : '';
}

/** Reads width/height for a local image so the browser can reserve space for it. */
function localImageSize(publicDir, href) {
  if (!href.startsWith('/')) return undefined;
  const path = join(publicDir, decodeURIComponent(href.split(/[?#]/)[0]));
  if (!existsSync(path)) return null;
  try {
    return imageSize(readFileSync(path));
  } catch {
    return undefined;
  }
}

/**
 * Compiles one post. Pure apart from reading image files from `publicDir`.
 * @returns {{ meta: object, sortKey: string, html: string }}
 */
export function compilePost(file, source, { highlighter, publicDir }) {
  const slug = basename(file, '.md');
  if (!SLUG.test(slug)) {
    throw new PostError(file, 'file name must be a lowercase-kebab-case slug');
  }

  const { data, content } = matter(source);

  const title = requireString(file, data, 'title');
  const tag = requireString(file, data, 'tag');
  const category = requireString(file, data, 'category');
  if (!CATEGORIES.includes(category)) {
    throw new PostError(
      file,
      `category must be one of ${CATEGORIES.join(', ')}, got "${category}"`,
    );
  }
  const rawDate = normaliseDate(data.date);
  const dateMatch = DATE.exec(rawDate);
  if (!dateMatch) {
    throw new PostError(file, `date must be yyyy-MM-dd (optionally THH:mm), got "${rawDate}"`);
  }
  const [, date, time = '00:00'] = dateMatch;

  if (data.summary !== undefined && typeof data.summary !== 'string') {
    throw new PostError(file, 'frontmatter "summary" must be text');
  }
  const summary = data.summary?.trim() || firstParagraph(content);
  if (!summary) {
    throw new PostError(file, 'add a "summary" or start the post with a paragraph');
  }

  const words = toPlainText(content).split(' ').filter(Boolean).length;
  const readingMinutes = Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));

  const marked = new Marked({
    gfm: true,
    renderer: {
      code({ text, lang }) {
        const language = (lang ?? '').split(/\s/)[0].toLowerCase();
        return highlighter.highlight(text, language);
      },
      image({ href, title: imageTitle, text }) {
        if (!text.trim()) {
          throw new PostError(
            file,
            `image "${href}" needs alt text: ![describe the image](${href})`,
          );
        }
        const size = localImageSize(publicDir, href);
        if (size === null) {
          throw new PostError(file, `image "${href}" was not found under public/`);
        }
        const attrs = [`src="${escapeHtml(href)}"`, `alt="${escapeHtml(text)}"`];
        if (imageTitle) attrs.push(`title="${escapeHtml(imageTitle)}"`);
        if (size?.width && size?.height) {
          attrs.push(`width="${size.width}"`, `height="${size.height}"`);
        }
        return `<img ${attrs.join(' ')}>`;
      },
    },
  });

  return {
    meta: { slug, title, date, tag, category, summary, readingMinutes },
    sortKey: `${date}T${time}`,
    html: marked.parse(content, { async: false }),
  };
}

/** Wraps a shiki highlighter: loads languages on demand and emits classes, not inline styles. */
export async function createCodeHighlighter() {
  const shiki = await createHighlighter({ themes: Object.values(THEMES), langs: [] });
  const toClass = transformerStyleToClass({ classPrefix: 'shk-' });
  return {
    async load(languages) {
      const known = [...new Set(languages)].filter((l) => l in bundledLanguages);
      await shiki.loadLanguage(...known);
    },
    highlight(code, language) {
      const lang = shiki.getLoadedLanguages().includes(language) ? language : 'text';
      return shiki.codeToHtml(code, {
        lang,
        themes: THEMES,
        defaultColor: false,
        transformers: [toClass],
      });
    },
    css: () => toClass.getCSS(),
  };
}

function codeLanguages(markdown) {
  return [...markdown.matchAll(/^\s*(?:```|~~~)\s*([\w+#-]+)/gm)].map((m) => m[1].toLowerCase());
}

const ts = (value) => JSON.stringify(value, null, 2);
const HEADER = '// Generated by scripts/build-posts.mjs from content/posts. Do not edit.\n';

export async function buildPosts({
  contentDir = join(ROOT, 'content/posts'),
  outDir = join(ROOT, 'src/app/data/generated'),
  publicDir = join(ROOT, 'public'),
} = {}) {
  const files = (await readdir(contentDir)).filter((f) => f.endsWith('.md')).sort();
  const sources = await Promise.all(
    files.map(async (f) => [f, await readFile(join(contentDir, f), 'utf8')]),
  );

  const highlighter = await createCodeHighlighter();
  await highlighter.load(sources.flatMap(([, source]) => codeLanguages(source)));

  const posts = sources
    .map(([file, source]) => compilePost(file, source, { highlighter, publicDir }))
    // Newest first; the time (if any) orders posts published on the same day.
    .sort((a, b) => b.sortKey.localeCompare(a.sortKey) || a.meta.slug.localeCompare(b.meta.slug));

  await rm(outDir, { recursive: true, force: true });
  await mkdir(join(outDir, 'content'), { recursive: true });

  await Promise.all(
    posts.map(({ meta, html }) =>
      writeFile(
        join(outDir, 'content', `${meta.slug}.ts`),
        `${HEADER}export default ${JSON.stringify(html)};\n`,
      ),
    ),
  );

  await writeFile(
    join(outDir, 'posts.index.ts'),
    `${HEADER}import type { Post } from '../models';\n\n` +
      `/** Every post, newest first. */\n` +
      `export const POST_INDEX: readonly Post[] = ${ts(posts.map((p) => p.meta))};\n`,
  );

  const loaders = posts
    .map(
      ({ meta }) =>
        `  ${JSON.stringify(meta.slug)}: () => import('./content/${meta.slug}').then((m) => m.default),`,
    )
    .join('\n');
  await writeFile(
    join(outDir, 'posts.content.ts'),
    `${HEADER}/** Lazily loads a post's compiled HTML; each post is its own chunk. */\n` +
      `export const POST_CONTENT: Readonly<Record<string, () => Promise<string>>> = {\n${loaders}\n};\n`,
  );

  await writeFile(
    join(outDir, 'shiki.css'),
    `/* ${HEADER.slice(3, -1)} */\n${highlighter.css()}\n`,
  );

  return posts.map((p) => p.meta);
}

async function main() {
  const run = async () => {
    const started = performance.now();
    try {
      const posts = await buildPosts();
      console.log(
        `build-posts: ${posts.length} posts in ${Math.round(performance.now() - started)}ms`,
      );
      return true;
    } catch (error) {
      console.error(`build-posts: ${error instanceof Error ? error.message : error}`);
      return false;
    }
  };

  const ok = await run();
  if (!process.argv.includes('--watch')) {
    process.exit(ok ? 0 : 1);
  }

  let timer;
  watch(join(ROOT, 'content/posts'), () => {
    clearTimeout(timer);
    timer = setTimeout(run, 100);
  });
  console.log('build-posts: watching content/posts');
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await main();
}
