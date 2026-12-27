import { ArrowUpRight } from 'lucide-react';
import { projects, getAvailableProjectCategories } from '../data/projects';
import { contactInfo } from '../data/contact';
import profilePortrait from '../assets/marcelo-perfil.webp';
import illustratedLogo from '../assets/mh-avatar-seal.webp';
import Reveal from './Reveal';
import { useLanguage } from '../i18n/LanguageContext';

export default function About() {
  const { t } = useLanguage();
  return (
    <section id="sobre" className="section-shell section-anchor about-section" aria-labelledby="sobre-title" tabIndex={-1}>
      <div className="content-shell about-layout">
        <Reveal className="portrait-frame">
          <div className="portrait-photo">
            <img src={profilePortrait} alt={t('Retrato de Marcelo Henrique')} width={640} height={853} loading="lazy" decoding="async" />
          </div>
          <img className="hero-brand-seal" src={illustratedLogo} alt={t('Logo ilustrada MH de Marcelo Henrique')} width={192} height={192} loading="lazy" decoding="async" />
        </Reveal>
        <Reveal className="about-copy" delay={80}>
          <p className="eyebrow"><span>04</span> / {t('Quem está por trás')}</p>
          <h2 id="sobre-title">{t('Sou Marcelo Henrique.')}</h2>
          <p>{t('Desenvolvedor web freelancer com atuação em desenvolvimento Full Stack, interfaces digitais e soluções personalizadas.')}</p>
          <p>{t('Meu trabalho combina tecnologia, design e experiência do usuário para desenvolver soluções digitais que atendam às necessidades de cada negócio.')}</p>
          <p>{t('Atuo desde a concepção visual até a implementação técnica, buscando entregar projetos responsivos, organizados, rápidos e preparados para crescer.')}</p>
          <div className="about-facts">
            <span><strong>{projects.length}</strong>{t('projetos publicados')}</span>
            <span><strong>{getAvailableProjectCategories(projects).length}</strong>{t('categorias de projetos')}</span>
          </div>
          <a href={contactInfo.linkedinUrl} target="_blank" rel="noopener noreferrer" className="btn-text">{t('Meu perfil profissional')} <ArrowUpRight size={17} aria-hidden="true" /></a>
        </Reveal>
      </div>
    </section>
  );
}
