import { ArrowDown, ArrowDownRight, ArrowUpRight, MessageCircle } from 'lucide-react';
import { ReactIcon, TypeScriptIcon, NodeJsIcon } from './TechIcons';
import ProjectPreview from './ProjectPreview';
import { contactInfo } from '../data/contact';
import { heroProofs } from '../data/hero';
import { featuredProject as project } from '../data/projects';
import { siteMetadata } from '../data/site';
import { buildWhatsappUrl } from '../utils/contact';
import { useLanguage } from '../i18n/LanguageContext';

function FeaturedWork() {
  const { t } = useLanguage();
  return (
    <a data-project={project.id} className="hero-visual hero-enter" href={project.projectUrl} target="_blank" rel="noopener noreferrer"
      data-spotlight data-tilt>
      <div className="hero-tech-strip" aria-hidden="true">
        <ReactIcon size={39} /><TypeScriptIcon size={28} /><NodeJsIcon size={34} />
      </div>
      <div className="devices" aria-hidden="true">
        <div className="laptop">
          <ProjectPreview project={project} featured />
          <div className="laptop-base" aria-hidden="true" />
        </div>
        {project.mobilePreview && (
          <div className="phone" aria-hidden="true">
            <img src={project.mobilePreview} alt="" width={255} height={554} decoding="async" />
          </div>
        )}
      </div>
      <span className="featured-caption">
        <span>{t('Em destaque')}</span> {project.title} <span>/</span> {t(project.category)} <ArrowUpRight size={15} />
        <span className="sr-only">{t('Abre em nova aba')}</span>
      </span>
    </a>
  );
}

export default function Hero() {
  const { t } = useLanguage();
  return (
    <section id="inicio" aria-labelledby="hero-title" className="hero section-anchor" tabIndex={-1}>
      <div className="hero-waves" aria-hidden="true">
        <svg viewBox="0 0 1200 780" preserveAspectRatio="none">
          <defs>
            <linearGradient id="wave" x2="1" y2="0">
              <stop stopColor="#2563EB" stopOpacity="0" />
              <stop offset=".46" stopColor="#2563EB" />
              <stop offset=".71" stopColor="#38BDF8" />
              <stop offset="1" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
          <g fill="none" stroke="url(#wave)" strokeWidth=".85">
            {Array.from({ length: 38 }, (_, i) => (
              <path key={i} d={`M0 ${530+i*6} C420 ${900-i*9} 545 ${190+i*11} 790 ${340+i*4} S1090 ${450-i*12} 1230 ${80+i*7}`} />
            ))}
          </g>
        </svg>
      </div>
      <div className="content-shell">
        <div className="hero-layout">
          <div className="hero-copy">
            <p className="hero-availability hero-enter"><span className="availability-dot" />{t('Disponível para novos projetos')}</p>
            <p className="hero-name hero-enter">{siteMetadata.personName} <span>/</span> {t(siteMetadata.role)}</p>
            <h1 id="hero-title" className="hero-enter">
              {t('Sites e landing pages que facilitam')}{' '}
              <span>{t('o contato com seus clientes.')}</span>
            </h1>
            <p className="hero-description hero-enter">{t('Desenvolvo sites profissionais, landing pages, catálogos digitais e sistemas personalizados para empresas e profissionais que querem apresentar melhor seu negócio e conquistar novas oportunidades.')}</p>
            <div className="hero-actions hero-enter">
              <a data-quote href={buildWhatsappUrl(contactInfo.whatsappNumber, t(siteMetadata.budgetMessage))} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <MessageCircle size={18} aria-hidden="true" />{t('Solicitar orçamento')}
              </a>
              <a href="#projetos" className="btn-secondary">{t('Explorar projetos')} <ArrowDownRight size={18} aria-hidden="true" /></a>
            </div>
          </div>
          <FeaturedWork />
        </div>
        <div className="hero-bottom hero-enter">
          {heroProofs.map(({ label, description, icon: Icon }) => (
            <div className="hero-pillar" key={label}><Icon size={26} aria-hidden="true" /><div><strong>{t(label)}</strong><p>{t(description)}</p></div></div>
          ))}
          <a href="#projetos" className="explore-link" aria-label={t('Ir para projetos')}><ArrowDown size={20} /></a>
        </div>
      </div>
    </section>
  );
}
