import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import Projects from '../components/Projects';
import { projects } from '../data/projects';

afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });

describe('adaptive project stack', () => {
  it('responds to reduced motion changes without losing projects or the selected filter', async () => {
    let reduced = false;
    const query = new EventTarget() as MediaQueryList;
    Object.defineProperty(query, 'matches', { get: () => reduced });
    const subscribe = vi.spyOn(query, 'addEventListener');
    const unsubscribe = vi.spyOn(query, 'removeEventListener');
    vi.spyOn(window, 'matchMedia').mockReturnValue(query);
    const { container, unmount } = render(<Projects />);
    fireEvent.click(screen.getByRole('button', { name: /Portfólio/i }));
    await waitFor(() => expect(container.querySelector('.project-stack-list')).toHaveClass('project-stack-list-layered'));
    act(() => { reduced = true; query.dispatchEvent(new Event('change')); });
    expect(container.querySelector('.project-stack-list')).toHaveClass('project-stack-list-flow');
    const portfolioCount = projects.filter(project => project.category === 'Portfólio').length;
    expect(screen.getByRole('status')).toHaveTextContent(`${portfolioCount} de ${projects.length} projetos`);
    expect(screen.getAllByRole('link', { name: /Ver projeto/ })).toHaveLength(portfolioCount);
    act(() => { reduced = false; query.dispatchEvent(new Event('change')); });
    await waitFor(() => expect(container.querySelector('.project-stack-list')).toHaveClass('project-stack-list-layered'));
    unmount();
    expect(unsubscribe).toHaveBeenCalledTimes(subscribe.mock.calls.length);
  });

  it('keeps the stack when the browser bars change the visible height or the phone rotates', async () => {
    const viewport = Object.assign(new EventTarget(), { height: 734 });
    vi.stubGlobal('visualViewport', viewport);
    vi.stubGlobal('innerHeight', 874);
    const unsubscribe = vi.spyOn(viewport, 'removeEventListener');
    const { container, unmount } = render(<Projects />);
    const [first, second] = screen.getAllByRole('article');
    first.style.scrollMarginTop = '92px';
    second.style.scrollMarginTop = '98px';
    vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockImplementation(function (this: HTMLElement) {
      return this === second ? 654 : 609;
    });
    const inset = (card: HTMLElement) => card.style.getPropertyValue('--sticky-top');
    await waitFor(() => expect(inset(second)).toBe('64px'));
    expect(inset(first)).toBe('92px');

    viewport.height = 858;
    viewport.dispatchEvent(new Event('resize'));
    await waitFor(() => expect(inset(second)).toBe('98px'));
    viewport.height = 367;
    fireEvent.scroll(window);
    await waitFor(() => expect(inset(second)).toBe('-303px'));
    viewport.height = 858;
    vi.stubGlobal('innerHeight', 402);
    fireEvent(window, new Event('resize'));
    await waitFor(() => expect(inset(second)).toBe('-268px'));
    expect(container.querySelector('.project-stack-list')).toHaveClass('project-stack-list-layered');
    expect(screen.getAllByRole('link', { name: /Ver projeto/ })).toHaveLength(projects.length);
    unmount();
    expect(unsubscribe).toHaveBeenCalledWith('resize', expect.any(Function));
  });

  it('interpolates touch depth without remeasuring cards between scrolls', () => {
    const motion = Object.assign(new EventTarget(), { matches: false });
    vi.stubGlobal('matchMedia', (query: string) => query.includes('reduced-motion') ? motion : { matches: true });
    vi.stubGlobal('innerHeight', 800);
    let pending: FrameRequestCallback | undefined;
    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
      pending = callback;
      return 1;
    });
    vi.stubGlobal('cancelAnimationFrame', () => { pending = undefined; });
    const tick = (time: number) => {
      const callback = pending;
      pending = undefined;
      callback?.(time);
    };
    render(<Projects />);
    const [first, second, ...rest] = screen.getAllByRole('article');
    const scale = () => Number(first.style.getPropertyValue('--stack-scale'));
    const next = vi.spyOn(second, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 800));
    rest.forEach(card => vi.spyOn(card, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 1600)));
    tick(16);
    next.mockReturnValue(new DOMRect(0, 540));
    fireEvent.scroll(window);
    tick(32);
    const initialScale = scale();
    expect(initialScale).toBeLessThan(1);
    expect(initialScale).toBeGreaterThan(.997);
    next.mockClear();
    tick(48);
    expect(scale()).toBeLessThan(initialScale);
    for (let time = 64; time < 600; time += 16) tick(time);
    expect(scale()).toBe(.997);
    expect(next).not.toHaveBeenCalled();
    expect(pending).toBeUndefined();
  });

  it('recedes on scroll in a short viewport and restores depth on the way back', async () => {
    vi.stubGlobal('innerHeight', 568);
    vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(640);
    const { container } = render(<Projects />);
    const [first, second, ...others] = screen.getAllByRole('article');
    const rectAt = (y: number) => new DOMRect(0, y, 290, 640);
    const next = vi.spyOn(second, 'getBoundingClientRect').mockReturnValue(rectAt(620));
    others.forEach(card => vi.spyOn(card, 'getBoundingClientRect').mockReturnValue(rectAt(1200)));
    const scale = () => Number(first.style.getPropertyValue('--stack-scale'));
    await waitFor(() => expect(first.style.getPropertyValue('--sticky-top')).toBe('-88px'));
    expect(scale()).toBe(1);
    next.mockReturnValue(rectAt(250));
    fireEvent.scroll(window);
    await waitFor(() => expect(scale()).toBeLessThan(1));
    next.mockReturnValue(rectAt(620));
    fireEvent.scroll(window);
    await waitFor(() => expect(scale()).toBe(1));

    fireEvent.click(screen.getByRole('button', { name: 'E-commerce' }));
    expect(container.querySelector('.project-stack-list')).toHaveClass('project-stack-list-flow');
    expect(first.style.getPropertyValue('--sticky-top')).toBe('');
  });
});
