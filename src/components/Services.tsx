import { ArrowUpRight } from 'lucide-react';
import { hasDetail, pagePath } from '../data/pages';
import SearchJourney from './SearchJourney';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { services } from '../data/services';
import { contactInfo } from '../data/contact';
import { buildWhatsappUrl } from '../utils/contact';
import { useLanguage } from '../i18n/LanguageContext';

export default function Services() {
  const { language, t } = useLanguage();
  return (
    <section id="servicos" aria-labelledby="servicos-title" className="section-shell section-anchor services-section" tabIndex={-1}>
      <div className="content-shell">
        <SectionHeading id="servicos-title" number="02" label={t('Como posso ajudar')} title={t('O que você precisa criar?')} description={t('Escolha o que mais se aproxima do seu objetivo. Se estiver em dúvida, conte sua ideia e eu ajudo a definir o melhor formato.')} />
        <div className="service-grid">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.id} delay={index * 65}>
                <article id={service.id} className="service-card section-anchor" data-spotlight>
                  <div className="service-card-top"><Icon size={27} aria-hidden="true" /><span>0{index + 1}</span></div>
                  <h3>{t(service.title)}</h3>
                  <p>{t(service.description)}</p>
                  <ul>{service.deliverables.map(item => <li key={item}>{t(item)}</li>)}</ul>
                  {hasDetail(service.id) && (
                    <a className="service-more" data-service={service.id} href={pagePath(service.id, language)}>
                      {t('Conhecer o serviço')}<span className="sr-only">: {t(service.title)}</span>
                    </a>
                  )}
                  <a data-service={service.id} data-quote href={buildWhatsappUrl(contactInfo.whatsappNumber, t(service.inquiry))} target="_blank" rel="noopener noreferrer" className="service-link">
                    {t(service.cta)}<ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>
        <SearchJourney />
      </div>
    </section>
  );
}
