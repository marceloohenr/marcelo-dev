import { ArrowDownRight, ChevronsDown, MessageCircle } from 'lucide-react';
import { contactInfo } from '../data/contact';
import { siteMetadata } from '../data/site';
import { buildWhatsappUrl } from '../utils/contact';
import { useLanguage } from '../i18n/LanguageContext';
import { useLaptopScene } from '../hooks/useLaptopScene';
import Laptop, { FeaturedLink } from './Laptop';

export default function Hero() {
  const { t } = useLanguage();
  const stageRef = useLaptopScene();
  return (
    <section id="inicio" aria-labelledby="hero-title" className="hero home-hero section-anchor" tabIndex={-1}>
      <div className="hero-stage" ref={stageRef}>
        <div className="hero-copy content-shell">
          <p className="hero-availability hero-enter"><span className="availability-dot" />{t('Disponível para novos projetos')}</p>
          <h1 id="hero-title" className="hero-enter">
            {t('Sites e landing pages')}{' '}
            <span>{t('que aproximam clientes.')}</span>
          </h1>
          <p className="hero-description hero-enter">{t('Design e desenvolvimento sob medida, do primeiro clique ao contato.')}</p>
          <div className="hero-actions hero-enter">
            <a data-quote href={buildWhatsappUrl(contactInfo.whatsappNumber, t(siteMetadata.budgetMessage))} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <MessageCircle size={18} aria-hidden="true" />{t('Solicitar orçamento')}
            </a>
            <a href="#projetos" className="btn-secondary">{t('Explorar projetos')} <ArrowDownRight size={18} aria-hidden="true" /></a>
          </div>
        </div>
        <div className="scene-track">
          <div className="scene-pin">
            <div className="hero-waves" aria-hidden="true" />
            <div className="scene-camera">
              <Laptop cinematic />
            </div>
            <p className="scene-cue" aria-hidden="true">
              <ChevronsDown size={18} />{t('Role para abrir o notebook')}
            </p>
            <FeaturedLink />
          </div>
        </div>
      </div>
    </section>
  );
}
