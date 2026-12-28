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
    const progress = () => track.style.getPropertyValue('--scene');
    vi.spyOn(track, 'offsetHeight', 'get').mockReturnValue(800);
    fireEvent.resize(window);
    await waitFor(() => expect(progress()).toBe('0.0000'));
    expect(track).toHaveAttribute('data-closed');
    for (const scrollY of [400, 900, 200]) {
      vi.stubGlobal('scrollY', scrollY);
      fireEvent.scroll(window);
      await waitFor(() => expect(Number(progress())).toBe(Math.min(1, scrollY / 800)));
      expect(track.hasAttribute('data-closed')).toBe(scrollY === 200);
    }
    act(() => {
      motion.matches = true;
      motion.dispatchEvent(new Event('change'));
    });
    expect(progress()).toBe('');
    expect(track).not.toHaveAttribute('data-closed');
    expect(screen.getByRole('link', { name: /Canto e Fibra/ })).toHaveAttribute('href', featuredProject.projectUrl);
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
