import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import Hero from './Hero';
import About from './About';
import { featuredProject } from '../data/projects';
import profilePortrait from '../assets/marcelo-perfil.webp';
import illustratedLogo from '../assets/mh-avatar-seal.webp';
import { contactInfo } from '../data/contact';
import { siteMetadata } from '../data/site';
import { buildWhatsappUrl } from '../utils/contact';

afterEach(cleanup);

describe('Hero', () => {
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
    expect(container.querySelector('.project-preview img')).toHaveAttribute('src', featuredProject.previewImage);
    expect(container.querySelector('.project-preview img')).toHaveAttribute('loading', 'eager');
    expect(container.querySelector('.phone img')).toHaveAttribute('src', featuredProject.mobilePreview);
    expect(screen.getByRole('link', { name: /Canto e Fibra/ })).toHaveAttribute('href', featuredProject.projectUrl);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Transformo ideias em experiências digitais que geram resultados.');
    expect(screen.getByRole('link', { name: /Solicitar orçamento/ })).toHaveAttribute('href', buildWhatsappUrl(contactInfo.whatsappNumber, siteMetadata.budgetMessage));
    expect(screen.getByRole('link', { name: /Explorar projetos/ })).toHaveAttribute('href', '#projetos');
  });
});
