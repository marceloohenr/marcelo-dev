import { ArrowLeft, ArrowUpRight, MessageCircle } from 'lucide-react';
import { contactInfo } from '../data/contact';
import { getServiceDetail, pagePath, type ServicePageId } from '../data/pages';
import type { ProjectRecord } from '../data/projects';
import { useLanguage } from '../i18n/LanguageContext';
import { buildWhatsappUrl } from '../utils/contact';
import ProjectPreview from './ProjectPreview';
import Reveal from './Reveal';
import ServiceFaq from './ServiceFaq';

function Example({ project, featured = false }: { project: ProjectRecord; featured?: boolean }) {
  const { t } = useLanguage();
  return (
    <a className="service-example" href={project.projectUrl} data-project={project.id}
      target="_blank" rel="noopener noreferrer" data-spotlight>
      <ProjectPreview project={project} featured={featured} />
      <span className="featured-caption">
        <span>{t('Ver projeto')}</span> {project.title} <ArrowUpRight size={15} />
        <span className="sr-only">{t('Abre em nova aba')}</span>
      </span>
    </a>
  );
}

export default function ServicePage({ id }: { id: ServicePageId }) {
  const { t, language } = useLanguage();
  const { detail, service, first, second } = getServiceDetail(id);
  const home = pagePath('home', language);
  const quote = (
    <a className="btn-primary" data-service={id} data-quote href={buildWhatsappUrl(contactInfo.whatsappNumber, t(service.inquiry))}
      target="_blank" rel="noopener noreferrer">
      <MessageCircle size={18} aria-hidden="true" />{t('Solicitar orçamento')}
    </a>
  );
  return (
    <>
      <section id="inicio" className="hero detail-hero" aria-labelledby="hero-title" tabIndex={-1}>
        <div className="content-shell hero-layout">
          <div className="hero-copy">
            <p className="eyebrow hero-enter"><a href={home}>{t('Início')}</a> / {t(detail.title)}</p>
            <h1 id="hero-title" className="hero-enter">{t(detail.headline[0])} <span>{t(detail.headline[1])}</span></h1>
            <p className="hero-description hero-enter">{t(detail.introduction)}</p>
            <div className="hero-actions hero-enter">
              {quote}
              <a className="btn-text" href={home + '#projetos'}>{t('Ver todos os projetos')}</a>
            </div>
          </div>
          <Example project={first} featured />
        </div>
      </section>
      <div className="content-shell detail-body">
        <section aria-labelledby="benefits-title">
          <p className="eyebrow"><span>01</span> / {t('O que está incluído')}</p>
          <h2 id="benefits-title">{t(detail.benefitsTitle)}</h2>
          <div className="benefits">
            {detail.benefits.map(([title, text], index) => (
              <Reveal key={title} delay={index * 60}>
                <h3>{t(title)}</h3>
                <p>{t(text)}</p>
              </Reveal>
            ))}
          </div>
        </section>
        <section className="detail-process" aria-labelledby="method-title">
          <div>
            <p className="eyebrow"><span>02</span> / {t('Como eu trabalho')}</p>
            <h2 id="method-title">{t('Da ideia à publicação')}</h2>
            <p>{t(detail.process)}</p>
          </div>
          {second ? <Example project={second} /> : (
            <div className="detail-case">
              <p className="eyebrow">{t('Exemplo do projeto')}</p>
              <h3>{first.title}</h3>
              <p>{t(first.description)}</p>
              <a className="btn-text" data-project={first.id} href={first.projectUrl} target="_blank" rel="noopener noreferrer">
                {t('Ver projeto')} <ArrowUpRight size={17} aria-hidden="true" />
                <span className="sr-only">{t('Abre em nova aba')}</span>
              </a>
            </div>
          )}
        </section>
      </div>
      <ServiceFaq questions={detail.questions} />
      <section className="content-shell detail-contact section-anchor" id="contato" aria-labelledby="contato-title" tabIndex={-1}>
        <h2 id="contato-title">{t(detail.closing[0])}</h2>
        <p>{t(detail.closing[1])}</p>
        {quote}
        <a className="btn-text" href={home + '#servicos'}><ArrowLeft size={16} aria-hidden="true" />{t('Ver outros serviços')}</a>
      </section>
    </>
  );
}
