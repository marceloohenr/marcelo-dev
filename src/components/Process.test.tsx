import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Process from './Process';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('Process', () => {
  it('keeps scrolling, the timeline and the arrows in sync in both directions', async () => {
    const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
    const { container } = render(<Process />);
    const track = container.querySelector<HTMLElement>('.process-track')!;
    const pin = container.querySelector<HTMLElement>('.process-pin')!;
    pin.style.top = '80px';
    vi.spyOn(track, 'offsetHeight', 'get').mockReturnValue(2700);
    vi.spyOn(pin, 'offsetHeight', 'get').mockReturnValue(700);
    const bounds = vi.spyOn(track, 'getBoundingClientRect');
    const scroll = async (distance: number, name: string) => {
      vi.stubGlobal('scrollY', 1000 + distance);
      bounds.mockReturnValue(new DOMRect(0, 80 - distance));
      fireEvent.scroll(window);
      await waitFor(() => expect(screen.getByLabelText(name)).toHaveAttribute('aria-current', 'step'));
    };

    // jsdom does not evaluate the motion media query that displays these controls.
    const previous = screen.getByLabelText('Etapa anterior');
    const next = screen.getByLabelText('Próxima etapa');
    fireEvent.click(previous);
    expect(scrollTo).not.toHaveBeenCalled();
    await scroll(800, 'Design');
    expect(pin.style.getPropertyValue('--journey')).toBe('0.4');
    fireEvent.click(next);
    expect(scrollTo).toHaveBeenLastCalledWith({ top: 2200, behavior: 'instant' });
    fireEvent.click(screen.getByLabelText('Publicação'));
    expect(scrollTo).toHaveBeenLastCalledWith({ top: 3000, behavior: 'instant' });
    await scroll(2400, 'Publicação');
    expect(next).toHaveAttribute('aria-disabled', 'true');
    await scroll(400, 'Planejamento');
    await scroll(-100, 'Descoberta');
    expect(pin.style.getPropertyValue('--journey')).toBe('0');
  });

  it('keeps the entire ordered process available without scroll animation', () => {
    vi.spyOn(window, 'matchMedia').mockReturnValue(Object.assign(new EventTarget(), { matches: true }) as MediaQueryList);
    const { container } = render(<Process />);
    expect(container.querySelectorAll('.process-steps li')).toHaveLength(6);
    expect(container.querySelector('.process-pin')).not.toHaveAttribute('data-visible');
    expect(screen.getByRole('heading', { name: 'Publicação' })).toBeInTheDocument();
  });
});
