import { projects } from '../data/projects';
import { pagePath, type PageId } from '../data/pages';
import { services } from '../data/services';
import type { Language } from '../i18n/locales';
import { getWhatsappBaseUrl } from './contact';
import { contactInfo } from '../data/contact';

declare global {
  interface Window {
    dataLayer?: unknown[];
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

type ClickEvent = 'whatsapp_click' | 'budget_request_click' | 'service_cta_click' | 'portfolio_project_click';

function track(...args: unknown[]) {
  // gtag.js requires an Arguments object rather than an ordinary array.
  const queue = window.dataLayer ??= [];
  // eslint-disable-next-line prefer-rest-params
  if (args.length) queue.push(arguments);
}

export function startMeasurement(id: string, page: PageId, language: Language) {
  const disabled = `ga-disable-${id}` as const;
  window[disabled] = false;
  if (!document.getElementById('ga4-script')) {
    track('js', new Date());
    track('config', id, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: new URL(pagePath(page, language), location.origin).href,
      page_referrer: document.referrer.split(/[?#]/)[0],
    });
    const script = document.createElement('script');
    script.async = true;
    script.id = 'ga4-script';
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.appendChild(script);
  }

  function onClick(event: MouseEvent) {
    if (window[disabled] || !(event.target instanceof Element)) return;
    const link = event.target.closest('a');
    if (!link) return;
    const service = services.find(item => item.id === link.dataset.service);
    const project = projects.find(item => item.id === link.dataset.project);
    const whatsapp = link.origin + link.pathname === getWhatsappBaseUrl(contactInfo.whatsappNumber);
    const section = link.closest('section[id]')?.id;
    const placement = link.closest('header') ? 'navbar' : link.matches('.floating-whatsapp') ? 'floating' : section;
    const send = (name: ClickEvent) => track('event', name, {
      page_id: page, language, placement,
      ...(service && { service_id: service.id }),
      ...(project && { project_id: project.id }),
    });
    if (whatsapp) send('whatsapp_click');
    if (whatsapp && link.hasAttribute('data-quote')) send('budget_request_click');
    if (service && (link.hasAttribute('data-quote') || link.matches('.service-more'))) send('service_cta_click');
    if (project) send('portfolio_project_click');
  }
  document.addEventListener('click', onClick);
  return () => {
    window[disabled] = true;
    document.removeEventListener('click', onClick);
  };
}
