import type { CSSProperties } from 'react';
import { ArrowLeft, ArrowRight, Mouse } from 'lucide-react';
import { processSteps } from '../data/profile';
import { useProcessScroll } from '../hooks/useProcessScroll';
import { useLanguage } from '../i18n/LanguageContext';
import SectionHeading from './SectionHeading';
import ProcessArt, { ProcessPlatform } from './ProcessArt';
import HostingNote from './HostingNote';
import Differentials from './Differentials';
import './process.css';

const stepNumber = (value: number) => String(value).padStart(2, '0');

export default function Process() {
  const { t } = useLanguage();
  const { track, pin, active, goTo } = useProcessScroll(processSteps.length);

  return (
    <section id="processo" className="section-shell section-anchor process-section" aria-labelledby="processo-title" tabIndex={-1}>
      <div className="process-track" ref={track} style={{ '--steps': processSteps.length } as CSSProperties}>
        <div className="content-shell process-pin" ref={pin}>
          <SectionHeading id="processo-title" number="05" label={t('Como eu trabalho')} title={t('Boas entregas começam com um bom processo.')} description={t('Você participa das decisões e acompanha a construção. Um caminho claro, da conversa inicial aos próximos passos.')} />
          <div className="process-frame">
            <div className="process-scene">
              <div aria-hidden="true" className="process-horizon">
                <ProcessPlatform />
              </div>
              <ol className="process-steps">
                {processSteps.map(({ id, title, description, icon: Icon }, index) => (
                  <li key={id} id={'step-' + id} className="process-step" style={{ '--step': index } as CSSProperties}
                    data-position={index === active ? 'current' : index < active ? 'before' : 'after'}>
                    <div className="process-copy">
                      <div className="process-counter">
                        <Icon aria-hidden="true" size={21} />
                        {t('Etapa')} {stepNumber(index + 1)}
                        <span>/ {stepNumber(processSteps.length)}</span>
                      </div>
                      <h3>{t(title)}</h3>
                      <p>{t(description)}</p>
                    </div>
                    <div className="process-visual" aria-hidden="true">
                      <div className="process-flight">
                        <ProcessArt step={id} />
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="process-controls">
                <button type="button" aria-label={t('Etapa anterior')} aria-disabled={active === 0} onClick={() => goTo(active - 1)}>
                  <ArrowLeft aria-hidden="true" size={19} />
                </button>
                <button type="button" aria-label={t('Próxima etapa')} aria-disabled={active === processSteps.length - 1} onClick={() => goTo(active + 1)}>
                  <ArrowRight aria-hidden="true" size={19} />
                </button>
                <span><Mouse aria-hidden="true" size={16} />{t('Role para avançar')}</span>
              </div>
            </div>
            <nav className="process-timeline" aria-label={t('Como eu trabalho')}>
              <div className="process-line" aria-hidden="true"><span /></div>
              {processSteps.map(({ id, title, icon: Icon }, index) => (
                <button key={id} type="button" onClick={() => goTo(index)}
                  aria-controls={'step-' + id} aria-current={index === active ? 'step' : undefined}
                  aria-label={t(title)} data-complete={index < active}>
                  <span><Icon aria-hidden="true" size={20} /></span>
                  <strong>{t(title)}</strong>
                </button>
              ))}
            </nav>
          </div>
        </div>
      </div>
      <div className="content-shell">
        <HostingNote />
        <Differentials />
      </div>
    </section>
  );
}
