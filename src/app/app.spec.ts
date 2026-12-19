import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { LATEST_POST } from './data/posts';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('renders a skip link and main navigation', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('a[href="#main"]')?.textContent?.trim()).toBe('Skip to content');
    expect(el.querySelectorAll('nav[aria-label="Main"] a').length).toBe(3);
  });

  it('points the Writing menu item at the latest post', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const writing = [
      ...(fixture.nativeElement as HTMLElement).querySelectorAll('nav[aria-label="Main"] a'),
    ].find((a) => a.textContent?.trim() === 'Writing');
    expect(writing?.getAttribute('href')).toBe(`/posts/${LATEST_POST.slug}`);
  });

  it('shows the copyright notice in the footer', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const footer = (fixture.nativeElement as HTMLElement).querySelector('footer');
    expect(footer?.textContent).toContain('© 2026 Shu Kan Leung (Kelvin). All rights reserved.');
  });

  it('shows the environment badge outside production', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('local');
  });
});
