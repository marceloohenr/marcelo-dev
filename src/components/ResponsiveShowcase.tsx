import { ArrowDown, PanelsTopLeft } from 'lucide-react';
import { heroProofs } from '../data/hero';
import { featuredProject } from '../data/projects';
import { useLanguage } from '../i18n/LanguageContext';
import { useLaptopScene } from '../hooks/useLaptopScene';
import Laptop from './Laptop';
import Reveal from './Reveal';

export default function ResponsiveShowcase() {
  const { t } = useLanguage();
  const devicesRef = useLaptopScene('devices');
  return (
    <section id="responsividade" className="content-shell section-anchor" aria-labelledby="responsividade-title">
      <div className="responsive-layout">
        <Reveal className="responsive-copy">
          <p className="eyebrow"><PanelsTopLeft size={16} aria-hidden="true" />{t('Design responsivo')}</p>
          <h2 id="responsividade-title">{t('Do celular ao computador')}.</h2>
          <p>{t('No celular, o menu se recolhe e os botões ficam ao alcance do polegar. No computador, os produtos ganham espaço lado a lado. Ajusto textos e imagens para cada tela.')}</p>
        </Reveal>
        <div className="device-stage" ref={devicesRef}>
          <a className="hero-visual" data-spotlight data-tilt data-project={featuredProject.id}
            href={featuredProject.projectUrl} target="_blank" rel="noopener noreferrer">
            <div className="devices" aria-hidden="true">
              <Laptop />
              {featuredProject.mobilePreview && (
                <div className="phone">
                  <img src={featuredProject.mobilePreview} alt="" width={255} height={554} loading="lazy" decoding="async" />
                </div>
              )}
            </div>
            <span className="sr-only">{t('Ver projeto')}: {featuredProject.title}. {t('Abre em nova aba')}</span>
          </a>
        </div>
      </div>
      <Reveal className="hero-bottom">
        {heroProofs.map(({ label, description, icon: Icon }) => (
          <div className="hero-pillar" key={label}><Icon size={26} aria-hidden="true" /><div><strong>{t(label)}</strong><p>{t(description)}</p></div></div>
        ))}
        <a href="#projetos" className="explore-link" aria-label={t('Ir para projetos')}><ArrowDown size={20} /></a>
      </Reveal>
    </section>
  );
}
