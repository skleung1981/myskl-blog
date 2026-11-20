import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ProjectDetail } from './project-detail';

describe('ProjectDetail', () => {
  async function render(slug: string): Promise<HTMLElement> {
    await TestBed.configureTestingModule({
      imports: [ProjectDetail],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(ProjectDetail);
    fixture.componentRef.setInput('slug', slug);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('shows the project with its features, architecture and stack', async () => {
    const el = await render('private-iot-hub');
    expect(el.querySelector('h1')?.textContent?.trim()).toBe('Private IoT Hub');
    const sections = [...el.querySelectorAll('h2')].map((h) => h.textContent?.trim());
    expect(sections).toEqual(['Features', 'Architecture', 'Tech stack', 'Links']);
    expect(el.textContent).toContain('Status: planned');
  });

  it('shows custom sections and skips ones the project has no data for', async () => {
    const el = await render('myskl-dev');
    const sections = [...el.querySelectorAll('h2')].map((h) => h.textContent?.trim());
    expect(sections).toEqual(['Infrastructure', 'Backend', 'Tech stack', 'Links']);
    expect(el.textContent).toContain('Python 3.14');
  });

  it('shows a not-found message for an unknown slug', async () => {
    const el = await render('nope');
    expect(el.querySelector('h1')?.textContent?.trim()).toBe('Project not found');
    expect(el.querySelector('a[href="/projects"]')).toBeTruthy();
  });
});
