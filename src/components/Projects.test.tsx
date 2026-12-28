import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import About from './About';
import Projects from './Projects';
import { projects } from '../data/projects';

afterEach(() => { cleanup(); vi.restoreAllMocks(); });

describe('Projects', () => {
  it('scrolls the focused link into view instead of trying to fit a tall card', () => {
    render(<Projects />);
    const [link] = screen.getAllByRole('link', { name: /Ver projeto/i });
    const scroll = vi.spyOn(link, 'scrollIntoView');
    link.focus();
    expect(scroll).toHaveBeenCalledWith({ block: 'nearest', behavior: 'instant' });
  });

  it('replaces the dated timeline with one visual showcase while keeping the legacy anchor', () => {
    const { container } = render(<><About /><Projects /></>);

    expect(screen.getByRole('heading', { name: 'Projetos que transformam ideias em produtos.' })).toBeInTheDocument();
    expect(container.querySelectorAll('time, .timeline')).toHaveLength(0);
    expect(screen.queryByText(/trajetória/i)).not.toBeInTheDocument();
    expect(container.querySelector('#projetos #experiencia')).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /Ver projeto/i })).toHaveLength(projects.length);

    projects.forEach(project => {
      const link = screen.getByRole('link', { name: `Ver projeto ${project.title}. Abre em nova aba` });
      const card = link.closest('article')!;
      expect(link).toHaveAttribute('href', project.projectUrl);
      expect(within(card).getAllByRole('link')).toHaveLength(1);
      expect(within(card).getByRole('img')).toHaveAttribute('src', project.previewImage);
      expect(within(card).getByText(project.focus)).toBeInTheDocument();
      expect(within(card).getByText('Minha atuação')).toBeInTheDocument();
      project.technologies.forEach(technology => expect(within(card).getByText(technology)).toBeInTheDocument());
    });
  });

  it('shows projects in a stacked scroll showcase and filters by category', () => {
    render(<Projects />);

    expect(screen.getByRole('heading', { name: 'Monop\u00F3lio Pods' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Cosme Ra\u00E7\u00F5es' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Nuvle' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Gabriela Mendes' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Ronaldo Le\u00E3o' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Sistemas/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Projeto seguinte/i })).not.toBeInTheDocument();
    const projectLinks = screen.getAllByRole('article');

    expect(projectLinks).toHaveLength(7);
    expect(screen.getByRole('status')).toHaveTextContent('7 de 7 projetos');
    expect(projectLinks[0].style.getPropertyValue('--stack-offset')).toBe('0px');
    expect(projectLinks[1].style.getPropertyValue('--stack-offset')).toBe('12px');
    expect(projectLinks[0].style.getPropertyValue('--stack-scale')).toBe('1');
    expect(projectLinks[4].style.getPropertyValue('--stack-scale')).toBe('1');
    expect(projectLinks.every((link) => link.parentElement?.classList.contains('project-stack-list')))
      .toBe(true);

    fireEvent.click(screen.getByRole('button', { name: /Portf\u00F3lio/i }));

    expect(screen.getByRole('heading', { name: 'Gabriela Mendes' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Ronaldo Le\u00E3o' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Cosme Ra\u00E7\u00F5es' })).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Nuvle' })).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Monop\u00F3lio Pods' })).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Gaby Mendanha Studio' })).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /Ver projeto/i })).toHaveLength(3);
    expect(screen.getByRole('status')).toHaveTextContent('3 de 7 projetos');

    fireEvent.click(screen.getByRole('button', { name: /Catálogos/i }));
    expect(screen.queryByRole('heading', { name: 'Canto e Fibra' })).not.toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('3 de 7 projetos');

    fireEvent.click(screen.getByRole('button', { name: 'E-commerce' }));
    expect(screen.getByRole('heading', { name: 'Canto e Fibra' })).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('1 de 7 projetos');
    fireEvent.click(screen.getByRole('button', { name: /Todos/i }));
    expect(screen.getAllByRole('link', { name: /Ver projeto/i })).toHaveLength(7);
  });
});
