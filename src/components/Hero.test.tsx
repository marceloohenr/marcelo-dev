import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import Hero from './Hero';
import ResponsiveShowcase from './ResponsiveShowcase';
import About from './About';
import { featuredProject } from '../data/projects';
import profilePortrait from '../assets/marcelo-perfil.webp';
import illustratedLogo from '../assets/mh-avatar-seal.webp';
import { contactInfo } from '../data/contact';
import { siteMetadata } from '../data/site';
import { buildWhatsappUrl } from '../utils/contact';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('Hero', () => {
  it('reverses the laptop scene on scroll and releases it for reduced motion', async () => {
    const motion = Object.assign(new EventTarget(), { matches: false });
    vi.stubGlobal('matchMedia', () => motion);
    vi.stubGlobal('scrollY', 0);
    const { container } = render(<Hero />);
    const track = container.querySelector<HTMLElement>('.scene-track')!;
    const camera = container.querySelector<HTMLElement>('.scene-camera')!;
    const progress = () => track.style.getPropertyValue('--scene');
    vi.spyOn(track, 'offsetHeight', 'get').mockReturnValue(800);
    fireEvent.resize(window);
    await waitFor(() => expect(progress()).toBe('0.0000'));
    expect(track).toHaveAttribute('data-closed');
    for (const scrollY of [400, 900, 200]) {
      vi.stubGlobal('scrollY', scrollY);
      fireEvent.scroll(window);
      await waitFor(() => {
        expect(Number(progress())).toBe(Math.min(.5, scrollY / 800));
        expect(Number(camera.style.getPropertyValue('--browse'))).toBe(scrollY === 900 ? 1 : 0);
      });
      expect(track.hasAttribute('data-closed')).toBe(scrollY === 200);
    }
    act(() => {
      motion.matches = true;
      motion.dispatchEvent(new Event('change'));
    });
    expect(progress()).toBe('');
    expect(camera.style.getPropertyValue('--browse')).toBe('');
    expect(track).not.toHaveAttribute('data-closed');
    expect(screen.getByRole('link', { name: /Canto e Fibra/ })).toHaveAttribute('href', featuredProject.projectUrl);
  });

  it('interpolates touch scrolls, reverses and settles without a permanent frame loop', () => {
    const motion = Object.assign(new EventTarget(), { matches: false });
    vi.stubGlobal('matchMedia', (query: string) => query.includes('reduced-motion') ? motion : { matches: true });
    vi.stubGlobal('scrollY', 0);
    let pending: FrameRequestCallback | undefined;
    vi.stubGlobal('requestAnimationFrame', (cb: FrameRequestCallback) => {
      pending = cb;
      return 1;
    });
    vi.stubGlobal('cancelAnimationFrame', () => { pending = undefined; });
    const tick = (time: number) => {
      const cb = pending;
      pending = undefined;
      cb?.(time);
    };
    const { container } = render(<Hero />);
    const track = container.querySelector<HTMLElement>('.scene-track')!;
    const progress = () => Number(track.style.getPropertyValue('--scene'));
    vi.spyOn(track, 'offsetHeight', 'get').mockReturnValue(800);
    fireEvent.resize(window);
    tick(16);

    vi.stubGlobal('scrollY', 240);
    fireEvent.scroll(window);
    tick(32);
    const first = progress();
    expect(first).toBeGreaterThan(0);
    tick(48);
    expect(progress()).toBeGreaterThan(first);
    expect(progress()).toBeLessThan(.3);
    const peak = progress();
    vi.stubGlobal('scrollY', 0);
    fireEvent.scroll(window);
    tick(64);
    expect(progress()).toBeLessThan(peak);
    for (let time = 80; time <= 500; time += 16) tick(time);
    expect(progress()).toBe(0);
    expect(pending).toBeUndefined();

    vi.stubGlobal('scrollY', 200);
    fireEvent.scroll(window);
    tick(520);
    expect(pending).toBeDefined();
    act(() => {
      motion.matches = true;
      motion.dispatchEvent(new Event('change'));
    });
    expect(pending).toBeUndefined();
    expect(track.style.getPropertyValue('--scene')).toBe('');
  });

  it('also smooths the phone and laptop on touch screens and stops on unmount', () => {
    const motion = Object.assign(new EventTarget(), { matches: false });
    vi.stubGlobal('matchMedia', (query: string) => query.includes('reduced-motion') ? motion : { matches: true });
    vi.stubGlobal('innerHeight', 800);
    vi.stubGlobal('scrollY', 0);
    let pending: FrameRequestCallback | undefined;
    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
      pending = callback;
      return 1;
    });
    vi.stubGlobal('cancelAnimationFrame', () => { pending = undefined; });
    const { container, unmount } = render(<ResponsiveShowcase />);
    const stage = container.querySelector<HTMLElement>('.device-stage')!;
    vi.spyOn(stage, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 800, 360, 320));
    vi.spyOn(stage, 'offsetHeight', 'get').mockReturnValue(320);
    const progress = () => Number(stage.style.getPropertyValue('--scene'));
    fireEvent.resize(window);
    pending?.(16);
    expect(progress()).toBe(0);
    vi.stubGlobal('scrollY', 112);
    fireEvent.scroll(window);
    pending?.(32);
    const first = progress();
    expect(first).toBeGreaterThan(0);
    pending?.(48);
    expect(progress()).toBeGreaterThan(first);
    expect(progress()).toBeLessThan(.25);
    unmount();
    expect(pending).toBeUndefined();
    expect(stage.style.getPropertyValue('--scene')).toBe('');
  });

  it('keeps the real portrait and illustrated logo below the fold', () => {
    render(<About />);
    const portrait = screen.getByRole('img', { name: 'Retrato de Marcelo Henrique' });
    expect(portrait).toHaveAttribute('src', profilePortrait);
    expect(portrait).toHaveAttribute('loading', 'lazy');
    expect(portrait).toHaveAttribute('width', '640');
    expect(portrait).toHaveAttribute('height', '853');
    expect(screen.getByRole('img', { name: 'Logo ilustrada MH de Marcelo Henrique' })).toHaveAttribute('src', illustratedLogo);
  });

  it('shows the featured storefront and both conversion paths', () => {
    const { container } = render(<Hero />);
    expect(container.querySelector('.laptop-cover img')).toBeInTheDocument();
    expect(container.querySelector('.project-preview img')).toHaveAttribute('src', featuredProject.scrollPreview?.previewImage);
    expect(container.querySelector('.project-preview img')).toHaveAttribute('loading', 'eager');
    expect(container.querySelector('.phone')).toBeNull();
    expect(screen.getByRole('link', { name: /Canto e Fibra/ })).toHaveAttribute('href', featuredProject.projectUrl);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Sites e landing pages que aproximam clientes.');
    expect(screen.getByRole('link', { name: /Solicitar orçamento/ })).toHaveAttribute('href', buildWhatsappUrl(contactInfo.whatsappNumber, siteMetadata.budgetMessage));
    expect(screen.getByRole('link', { name: /Explorar projetos/ })).toHaveAttribute('href', '#projetos');
  });

  it('keeps the separate desktop and mobile previews linked to the same shop', () => {
    const { container } = render(<ResponsiveShowcase />);
    expect(container.querySelector('.project-preview img')).toHaveAttribute('src', featuredProject.previewImage);
    expect(container.querySelector('.phone img')).toHaveAttribute('src', featuredProject.mobilePreview);
    expect(screen.getByRole('link', { name: /Canto e Fibra/ })).toHaveAttribute('href', featuredProject.projectUrl);
  });
});
