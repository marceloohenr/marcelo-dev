import { ArrowRight, Globe2, MessageCircle, Search } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import GoogleSearchMark from './GoogleSearchMark';
import Reveal from './Reveal';

export default function SearchJourney() {
  const { t } = useLanguage();
  return (
    <section id="visibilidade" className="section-shell section-anchor" aria-labelledby="visibilidade-title">
      <Reveal className="content-shell search-journey">
        <div>
          <p className="eyebrow"><Search size={16} aria-hidden="true" />{t('Da busca ao contato')}</p>
          <h2 id="visibilidade-title">{t('Seu site preparado para ser encontrado no Google.')}</h2>
          <p>{t('Organizo os títulos, as descrições e o conteúdo de cada página para que os buscadores entendam o que você oferece e seus clientes encontrem respostas.')}</p>
        </div>
        <figure>
          <figcaption>{t('Exemplo ilustrativo, não é um resultado real.')}</figcaption>
          <div className="search-example">
            <div>
              <GoogleSearchMark />
              <span><span className="sr-only">{t('Busca no Google')}: </span>{t('criação de site profissional')}</span>
              <Search size={17} aria-hidden="true" />
            </div>
            <small><Globe2 size={14} aria-hidden="true" />{t('exemplo.com')}</small>
            <strong>{t('Sites profissionais para empresas')}</strong>
            <p>{t('Conheça os projetos, veja os serviços e solicite um orçamento.')}</p>
          </div>
          <ol aria-label={t('Da busca ao contato')}>
            {['Pesquisa', 'Resultado', 'Acesso ao site', 'Serviços', 'WhatsApp'].map((step, index) => (
              <li key={step}>
                {index > 0 && <ArrowRight size={13} aria-hidden="true" />}
                {index === 4 && <MessageCircle size={14} aria-hidden="true" />}
                {t(step)}
              </li>
            ))}
          </ol>
        </figure>
      </Reveal>
    </section>
  );
}
