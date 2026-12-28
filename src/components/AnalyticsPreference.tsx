import { useEffect, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { startMeasurement } from '../utils/analytics';

export default function AnalyticsPreference({ id }: { id?: string }) {
  const { t, language, page } = useLanguage();
  const [enabled, setEnabled] = useState(false);
  const valid = id && /^G-[A-Z0-9]+$/.test(id);
  useEffect(() => {
    if (enabled && valid) return startMeasurement(id, page, language);
  }, [enabled, valid, id, page, language]);
  if (!valid) return null;

  // Opt-in applies only to this document. Never load a tag on initial navigation.
  return (
    <label className="analytics-choice">
      <input type="checkbox" checked={enabled} onChange={event => setEnabled(event.currentTarget.checked)} />
      <span>{t('Permitir estatísticas do Google Analytics nesta página')}<small>{t('Medição opcional nesta página: visitas e cliques, sem conteúdo das mensagens. Desmarque para interromper.')}</small></span>
    </label>
  );
}
