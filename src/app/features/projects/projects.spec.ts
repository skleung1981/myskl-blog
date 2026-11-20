import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PROJECTS } from '../../data/projects';
import { Projects } from './projects';

describe('Projects', () => {
  let el: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Projects],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(Projects);
    await fixture.whenStable();
    el = fixture.nativeElement as HTMLElement;
  });

  it('has a page heading', () => {
    expect(el.querySelector('h1')?.textContent?.trim()).toBe('Projects');
  });

  it('lists every project, featured or not', () => {
    const names = [...el.querySelectorAll('h2')].map((h) => h.textContent?.trim());
    expect(names).toEqual(PROJECTS.map((p) => p.name));
  });

  it('shows a status badge on each project', () => {
    const text = el.textContent?.replace(/\s+/g, ' ') ?? '';
    expect(text).toContain('Status: live');
    expect(text).toContain('Status: planned');
  });

  it('links each card to its detail page', () => {
    const hrefs = [...el.querySelectorAll('a')]
      .map((a) => a.getAttribute('href'))
      .filter((h) => h?.startsWith('/projects/'));
    expect(hrefs).toEqual(['/projects/myskl-dev', '/projects/private-iot-hub']);
  });
});
