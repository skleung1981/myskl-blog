import { TestBed } from '@angular/core/testing';
import { Homelab } from './homelab';

describe('Homelab', () => {
  let el: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Homelab] }).compileComponents();
    const fixture = TestBed.createComponent(Homelab);
    await fixture.whenStable();
    el = fixture.nativeElement as HTMLElement;
  });

  it('has a page heading', () => {
    expect(el.querySelector('h1')?.textContent?.trim()).toBe('Homelab');
  });

  it('shows the Saturn platform diagram with its delivery flow', () => {
    expect(el.querySelector('#platform h2')?.textContent?.trim()).toBe(
      'Self-hosted CI/CD & application platform',
    );
    expect(el.querySelector('#platform img')?.getAttribute('alt')).toContain('Saturn');
    expect(el.querySelectorAll('#platform ol > li').length).toBe(6);
  });
});
