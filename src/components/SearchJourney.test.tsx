import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import SearchJourney from './SearchJourney';

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

it('types the query, submits it and allows replay without changing the accessible text', () => {
  vi.useFakeTimers();
  const { container, unmount } = render(<SearchJourney />);
  const figure = screen.getByRole('figure');
  const query = container.querySelector('.search-query')!;
  const phrase = 'criação de site profissional';
  expect(query).toHaveAttribute('aria-hidden', 'true');
  expect(screen.getByText(`Busca no Google: ${phrase}`)).toBeInTheDocument();
  expect(query).toBeEmptyDOMElement();

  for (let count = 1; count <= phrase.length; count++) {
    act(() => { vi.advanceTimersToNextTimer(); });
    expect(query.textContent).toBe(phrase.slice(0, count));
    expect(figure).toHaveAttribute('data-search', 'typing');
  }
  act(() => { vi.advanceTimersToNextTimer(); });
  expect(figure).toHaveAttribute('data-search', 'searching');
  act(() => { vi.runAllTimers(); });
  expect(figure).toHaveAttribute('data-search', 'result');
  expect(query).toHaveTextContent(phrase);

  fireEvent.click(screen.getByRole('button', { name: 'Repetir animação da busca' }));
  expect(query).toBeEmptyDOMElement();
  unmount();
  expect(vi.getTimerCount()).toBe(0);
});

it('immediately shows the full example if reduced motion is enabled while typing', () => {
  vi.useFakeTimers();
  const motion = Object.assign(new EventTarget(), { matches: false });
  vi.spyOn(window, 'matchMedia').mockReturnValue(motion as MediaQueryList);
  const { container } = render(<SearchJourney />);
  act(() => {
    motion.matches = true;
    motion.dispatchEvent(new Event('change'));
  });
  expect(screen.getByRole('figure')).toHaveAttribute('data-search', 'static');
  expect(container.querySelector('.search-query')).toHaveTextContent('criação de site profissional');
  expect(screen.queryByRole('button')).not.toBeInTheDocument();
  expect(vi.getTimerCount()).toBe(0);
});
