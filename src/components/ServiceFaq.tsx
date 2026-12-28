import { Plus, Search } from 'lucide-react';
import { serviceFaq, type Question } from '../data/serviceFaq';
import { useLanguage } from '../i18n/LanguageContext';
import GoogleSearchMark from './GoogleSearchMark';

export default function ServiceFaq({ questions = serviceFaq }: { questions?: readonly Question[] }) {
  const { t, page } = useLanguage();
  return (
    <section id="duvidas" className="section-anchor content-shell service-faq" aria-labelledby="duvidas-title" tabIndex={-1}>
      <div className="service-faq-heading">
        <p className="eyebrow"><span>{page === 'home' ? '06' : '03'}</span> / {t('Antes de começar')}</p>
        <h2 id="duvidas-title">{t('Seu próximo projeto, sem dúvidas.')}</h2>
        <p>{t('Respostas para quem procura desenvolvimento web sob medida.')}</p>
        <a className="btn-text" href="#contato">{t('Conversar sobre meu projeto')}</a>
      </div>
      <div className="service-faq-list">
        {questions.map(item => (
          <details key={item.id} id={item.id} className="section-anchor">
            <summary>
              <span>
                {item.id === 'busca-google' && (
                  <GoogleSearchMark>
                    <Search className="faq-search-icon" size={17} aria-hidden="true" />
                  </GoogleSearchMark>
                )}
                {t(item.question)}
              </span>
              <Plus size={18} aria-hidden="true" />
            </summary>
            <p>{t(item.answer)}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
