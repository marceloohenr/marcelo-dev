import { Plus } from 'lucide-react';
import { serviceFaq, type Question } from '../data/serviceFaq';
import { useLanguage } from '../i18n/LanguageContext';
import GoogleSearchMark from './GoogleSearchMark';
import Reveal from './Reveal';

export default function ServiceFaq({ questions = serviceFaq }: { questions?: readonly Question[] }) {
  const { t, page } = useLanguage();
  return (
    <section id="duvidas" className="section-anchor content-shell service-faq" aria-labelledby="duvidas-title" tabIndex={-1}>
      <Reveal className="service-faq-heading">
        <p className="eyebrow"><span>{page === 'home' ? '06' : '03'}</span> / {t('Antes de começar')}</p>
        <h2 id="duvidas-title">{t('Seu próximo projeto, sem dúvidas.')}</h2>
        <p>{t('Respostas para quem procura desenvolvimento web sob medida.')}</p>
        <a className="btn-text" href="#contato">{t('Conversar sobre meu projeto')}</a>
      </Reveal>
      <Reveal className="service-faq-list" delay={90}>
        {questions.map(item => (
          <details key={item.id} id={item.id} className="section-anchor">
            <summary>
              <span>
                {item.id === 'busca-google' && <GoogleSearchMark />}
                {t(item.question)}
              </span>
              <Plus size={18} aria-hidden="true" />
            </summary>
            <p>{t(item.answer)}</p>
          </details>
        ))}
      </Reveal>
    </section>
  );
}
