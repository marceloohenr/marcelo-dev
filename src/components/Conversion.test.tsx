import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { contactInfo } from '../data/contact';
import { services } from '../data/services';
import { LanguageContext } from '../i18n/LanguageContext';
import { translate } from '../i18n/language';
import { supportedLanguages } from '../i18n/locales';
import AnalyticsPreference from './AnalyticsPreference';
import Services from './Services';

afterEach(cleanup);

describe('commercial contact', () => {
  it.each(supportedLanguages)('offers a different WhatsApp message for every service in %s', language => {
    render(<LanguageContext.Provider value={language}><Services /></LanguageContext.Provider>);
    const cards = screen.getAllByRole('article');
    expect(cards).toHaveLength(4);
    const messages = cards.map((card, i) => {
      const link = within(card).getByRole<HTMLAnchorElement>('link', { name: translate(services[i].cta, language) });
      const url = new URL(link.href);
      expect(url.origin + url.pathname).toBe(`https://wa.me/${contactInfo.whatsappNumber}`);
      expect(url.searchParams.get('text')).toBe(translate(services[i].inquiry, language));
      return url.searchParams.get('text');
    });
    expect(new Set(messages).size).toBe(4);
  });

  it('measures intentions only after opt-in without sending contact details or counting events twice', () => {
    const { container, unmount } = render(<>
      <AnalyticsPreference id="G-TEST" />
      <Services />
      <a data-project="canto-e-fibra" href="https://cantoefibra.com/">Example</a>
    </>);
    container.addEventListener('click', event => {
      if (event.target instanceof Element && event.target.closest('a')) event.preventDefault();
    });
    const quote = screen.getByRole('link', { name: services[0].cta });
    const checkbox = screen.getByRole('checkbox');
    const events = () => (window.dataLayer ?? []).map(item => Array.from(item as ArrayLike<unknown>))
      .filter(([action]) => action === 'event');
    fireEvent.click(quote);
    expect(events()).toHaveLength(0);
    fireEvent.click(checkbox);
    fireEvent.click(quote);
    expect(events().map(event => event[1])).toEqual(['whatsapp_click', 'budget_request_click', 'service_cta_click']);
    expect(events()[0][2]).toMatchObject({ placement: 'servicos', service_id: services[0].id, language: 'pt' });
    expect(JSON.stringify(events())).not.toContain(contactInfo.whatsappNumber);
    expect(JSON.stringify(events())).not.toContain('text=');
    fireEvent.click(checkbox);
    fireEvent.click(quote);
    expect(events()).toHaveLength(3);
    fireEvent.click(checkbox);
    fireEvent.click(screen.getByText('Example'));
    expect(events()).toHaveLength(4);
    expect(events()[3][1]).toBe('portfolio_project_click');
    unmount();
    document.getElementById('ga4-script')?.remove();
    delete window['ga-disable-G-TEST'];
    delete window.dataLayer;
  });

  it('leaves analytics disabled without configuration or explicit opt-in', () => {
    const view = render(<AnalyticsPreference />);
    expect(screen.queryByRole('checkbox')).toBeNull();
    view.rerender(<AnalyticsPreference id="G-TEST" />);
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).not.toBeChecked();
    expect(document.getElementById('ga4-script')).toBeNull();
    fireEvent.click(checkbox);
    expect(document.getElementById('ga4-script')).toHaveAttribute('src', 'https://www.googletagmanager.com/gtag/js?id=G-TEST');
    fireEvent.click(checkbox);
    expect(window['ga-disable-G-TEST']).toBe(true);
    document.getElementById('ga4-script')?.remove();
    delete window['ga-disable-G-TEST'];
    delete window.dataLayer;
  });
});
