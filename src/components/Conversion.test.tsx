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
      const link = within(card).getByRole<HTMLAnchorElement>('link');
      const url = new URL(link.href);
      expect(url.origin + url.pathname).toBe(`https://wa.me/${contactInfo.whatsappNumber}`);
      expect(url.searchParams.get('text')).toBe(translate(services[i].inquiry, language));
      return url.searchParams.get('text');
    });
    expect(new Set(messages).size).toBe(4);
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
