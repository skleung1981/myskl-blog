import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { LATEST_POST } from '../../data/posts';
import { Home } from './home';

describe('Home', () => {
  let el: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();
    el = fixture.nativeElement as HTMLElement;
  });

  it('renders the hero and every bento card', () => {
    expect(el.querySelector('h1')?.textContent).toBeTruthy();
    const headings = [...el.querySelectorAll('h2')].map((h) => h.textContent?.trim());
    expect(headings).toEqual(
      expect.arrayContaining([
        'Current Side Projects',
        'On my desk',
        'myskl.dev',
        'Private IoT Hub',
        'Lab overview',
        'Tech notes & life logs',
      ]),
    );
  });

  it('lists latest posts newest first', () => {
    const dates = [...el.querySelectorAll('#writing time')].map(
      (t) => t.getAttribute('datetime') ?? '',
    );
    expect(dates.length).toBeGreaterThan(1);
    expect(dates).toEqual([...dates].sort().reverse());
  });

  it('shows each date exactly as written, even in summer time', () => {
    for (const t of el.querySelectorAll('#writing time')) {
      expect(t.textContent?.trim()).toBe(t.getAttribute('datetime'));
    }
  });

  it('shows each post summary and reading time', () => {
    const first = el.querySelector('#writing li')?.textContent ?? '';
    expect(first).toContain(`${LATEST_POST.readingMinutes} min read`);
    expect(first).toContain(LATEST_POST.summary);
  });

  it('shows reading progress', () => {
    const percents = [...el.querySelectorAll('[data-testid="reading-percent"]')].map((p) =>
      p.textContent?.trim(),
    );
    expect(percents).toEqual(['50%', '30%', '40%']);
  });

  it('renders one homelab row per distinct device, merging the identical Picos', () => {
    const names = [...el.querySelectorAll('#homelab ul.divide-y > li span.font-medium')].map((s) =>
      s.textContent?.trim(),
    );
    expect(names).toEqual(['Saturn', 'Epimetheus', 'Janus', 'Pico 1 & 2']);
  });

  it('shows the board model for the Raspberry Pi nodes', () => {
    const rows = [...el.querySelectorAll('#homelab ul.divide-y > li')].map((li) =>
      li.textContent?.replace(/\s+/g, ' '),
    );
    expect(rows.find((r) => r?.includes('Janus'))).toContain('Raspberry Pi 3B+');
    expect(rows.find((r) => r?.includes('Epimetheus'))).toContain('Raspberry Pi 5');
  });

  it('shows each node status', () => {
    const rows = [...el.querySelectorAll('#homelab ul.divide-y > li')].map((li) =>
      li.textContent?.replace(/\s+/g, ' '),
    );
    expect(rows.find((r) => r?.includes('Epimetheus'))).toContain('active');
    expect(rows.find((r) => r?.includes('Janus'))).toContain('idle');
  });

  it('links to the full project list', () => {
    expect(el.querySelector('a[href="/projects"]')?.textContent).toContain('View all projects');
  });

  it('links each post to its own page', () => {
    expect(el.querySelector('#writing a')?.getAttribute('href')).toBe(`/posts/${LATEST_POST.slug}`);
  });
});
