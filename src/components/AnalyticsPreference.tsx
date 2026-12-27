import { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';

declare global {
  interface Window {
    dataLayer?: unknown[];
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

function enableAnalytics(id: string) {
  window[`ga-disable-${id}`] = false;
  if (document.getElementById('ga4-script')) return;

  const queue = window.dataLayer ??= [];
  function track(...args: unknown[]) {
    // gtag.js distinguishes Arguments objects from ordinary dataLayer arrays.
    // eslint-disable-next-line prefer-rest-params
    if (args.length) queue.push(arguments);
  }
  track('js', new Date());
  track('config', id, { allow_google_signals: false, allow_ad_personalization_signals: false });
  const script = document.createElement('script');
  script.async = true;
  script.id = 'ga4-script';
  script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.appendChild(script);
}

export default function AnalyticsPreference({ id }: { id?: string }) {
  const { t } = useLanguage();
  const [enabled, setEnabled] = useState(false);
  if (!id || !/^G-[A-Z0-9]+$/.test(id)) return null;

  // Opt-in applies only to this document. Never load a tag on initial navigation.
  return (
    <label className="analytics-choice">
      <input type="checkbox" checked={enabled} onChange={event => {
        const checked = event.currentTarget.checked;
        if (checked) enableAnalytics(id);
        else window[`ga-disable-${id}`] = true;
        setEnabled(checked);
      }} />
      {t('Permitir estatísticas do Google Analytics nesta página')}
    </label>
  );
}
