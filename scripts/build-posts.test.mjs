import { before, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { compilePost, createCodeHighlighter, PostError } from './build-posts.mjs';

const post = (frontmatter, body = 'Hello world.') => `---\n${frontmatter}\n---\n\n${body}\n`;
const VALID = 'title: T\ndate: 2026-11-15\ntag: DevOps\ncategory: tech';

describe('compilePost', () => {
  let highlighter;
  const compile = (source, file = 'a-post.md') =>
    compilePost(file, source, { highlighter, publicDir: '/nonexistent' });

  before(async () => {
    highlighter = await createCodeHighlighter();
    await highlighter.load(['ts']);
  });

  it('builds metadata, a fallback summary and reading time', () => {
    const { meta, html } = compile(post(VALID, '## Heading\n\nFirst paragraph.\n\nSecond.'));
    assert.deepEqual(meta, {
      slug: 'a-post',
      title: 'T',
      date: '2026-11-15',
      tag: 'DevOps',
      category: 'tech',
      summary: 'First paragraph.',
      readingMinutes: 1,
    });
    assert.match(html, /<h2>Heading<\/h2>/);
  });

  it('cuts long auto summaries at a word boundary', () => {
    const { summary } = compile(post(VALID, 'word '.repeat(60))).meta;
    assert.ok(summary.length <= 161, summary);
    assert.match(summary, /word…$/);
  });

  it('prefers the frontmatter summary', () => {
    assert.equal(compile(post(`${VALID}\nsummary: Short.`)).meta.summary, 'Short.');
  });

  it('keeps an optional time only for sorting', () => {
    const { meta, sortKey } = compile(post(VALID.replace('2026-11-15', '2026-11-15T09:30')));
    assert.equal(meta.date, '2026-11-15');
    assert.equal(sortKey, '2026-11-15T09:30');
  });

  it('highlights code with classes instead of inline styles', () => {
    const { html } = compile(post(VALID, 'Intro.\n\n```ts\nconst x = 1;\n```'));
    assert.match(html, /<pre class="shiki/);
    assert.doesNotMatch(html, /style=/);
  });

  it('rejects an unknown category', () => {
    assert.throws(() => compile(post(VALID.replace('tech', 'food'))), PostError);
  });

  it('rejects a bad date', () => {
    assert.throws(() => compile(post(VALID.replace('2026-11-15', '15/11/2026'))), /date/);
  });

  it('rejects a missing title', () => {
    assert.throws(() => compile(post(VALID.replace('title: T\n', ''))), /title/);
  });

  it('rejects images without alt text', () => {
    assert.throws(
      () => compile(post(VALID, 'Intro.\n\n![](https://example.com/a.png)')),
      /alt text/,
    );
  });

  it('rejects local images that do not exist', () => {
    assert.throws(
      () => compile(post(VALID, 'Intro.\n\n![A cat](/posts/a-post/cat.png)')),
      /not found/,
    );
  });

  it('rejects non-slug file names', () => {
    assert.throws(() => compile(post(VALID), 'My Post.md'), /slug/);
  });
});
