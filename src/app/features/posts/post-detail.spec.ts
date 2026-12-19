import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { loadPostHtml, POSTS_NEWEST_FIRST } from '../../data/posts';
import { PostDetail } from './post-detail';

describe('PostDetail', () => {
  async function render(slug: string, html?: string): Promise<HTMLElement> {
    await TestBed.configureTestingModule({
      imports: [PostDetail],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(PostDetail);
    fixture.componentRef.setInput('slug', slug);
    fixture.componentRef.setInput('html', html ?? (await loadPostHtml(slug)));
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  const moreLinks = (el: HTMLElement) =>
    [...el.querySelectorAll('nav[aria-label="More posts"] a')].map((a) =>
      [...a.children].map((span) => span.textContent?.replace(/[←→]/g, '').trim()).join(': '),
    );

  it('shows the post title, date, tag and content', async () => {
    const el = await render('learning-terraform');
    expect(el.querySelector('h1')?.textContent?.trim()).toBe('Learning Terraform');
    expect(el.querySelector('time')?.getAttribute('datetime')).toBe('2026-11-15');
    expect(el.textContent).toContain('DevOps');
    expect(el.querySelector('article p')?.textContent).toContain('Infrastructure as Code');
  });

  it('shows the reading time', async () => {
    const el = await render('learning-terraform');
    expect(el.querySelector('header')?.textContent).toContain('1 min read');
  });

  it('renders rich Markdown output such as headings and code blocks', async () => {
    const el = await render(
      'learning-terraform',
      '<h2>Setup</h2><pre class="shiki" tabindex="0"><code>terraform init</code></pre>',
    );
    expect(el.querySelector('article h2')?.textContent).toBe('Setup');
    expect(el.querySelector('article pre')?.textContent).toBe('terraform init');
  });

  it('links the newest post only to an older one', async () => {
    const [newest, older] = POSTS_NEWEST_FIRST;
    const links = moreLinks(await render(newest.slug));
    expect(links).toEqual([`Older post: ${older.title}`]);
  });

  it('links the oldest post only to a newer one', async () => {
    const oldest = POSTS_NEWEST_FIRST.at(-1)!;
    const newer = POSTS_NEWEST_FIRST.at(-2)!;
    const links = moreLinks(await render(oldest.slug));
    expect(links).toEqual([`Newer post: ${newer.title}`]);
  });

  it('shows a not-found message for an unknown slug', async () => {
    const el = await render('nope');
    expect(el.querySelector('h1')?.textContent?.trim()).toBe('Post not found');
    expect(el.querySelector('nav[aria-label="More posts"]')).toBeNull();
  });
});
