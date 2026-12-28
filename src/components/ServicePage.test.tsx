import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import App from '../App';
import { LanguageContext, PageContext } from '../i18n/LanguageContext';
import { translate } from '../i18n/language';
import { pagePath, resolveRoute, routes, servicePages } from '../data/pages';
import { services } from '../data/services';

afterEach(() => { cleanup(); window.history.replaceState(null, '', '/'); });

describe('service routes', () => {
  it('resolves direct entry, directory links and no unrelated routes', () => {
    expect(new Set(routes.map(route => route.path)).size).toBe(6);
    for (const route of routes) {
      expect(resolveRoute(route.path)).toEqual(route);
      expect(resolveRoute(route.path + 'index.html')).toEqual(route);
      expect(resolveRoute(route.path.slice(0, -1))).toEqual(route);
    }
    expect(resolveRoute('/not-found/')).toBeUndefined();
    expect(resolveRoute('/en/criacao-de-sites/')).toBeUndefined();
  });

  it.each(routes.filter(route => route.page !== 'home'))('renders $path with matching links and localized inquiries', ({ path, page, language }) => {
    if (page === 'home') throw new Error('Expected a service');
    window.history.replaceState(null, '', path + '?ref=demo#duvidas');
    const { container } = render(<LanguageContext.Provider value={language}>
      <PageContext.Provider value={page}><App /></PageContext.Provider>
    </LanguageContext.Provider>);
    const detail = servicePages[page];
    const service = services.find(item => item.id === page)!;
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(detail.headline.map(text => translate(text, language)).join(' '));
    expect(document.title).toContain(translate(detail.title, language));
    const other = language === 'pt' ? 'en' : 'pt';
    expect(container.querySelector('[hreflang="' + other + '"]')).toHaveAttribute('href', pagePath(page, other) + '?ref=demo#duvidas');
    expect(within(screen.getByRole('main')).getByRole('link', { name: translate('Ver todos os projetos', language) }))
      .toHaveAttribute('href', pagePath('home', language) + '#projetos');
    for (const link of container.querySelectorAll<HTMLAnchorElement>('a[href^="https://wa.me/"]')) {
      expect(new URL(link.href).searchParams.get('text')).toBe(translate(service.inquiry, language));
    }
    expect(container.querySelectorAll('.service-faq-list details')).toHaveLength(3);
  });
});
