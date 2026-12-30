import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Globe2, MessageCircle, RotateCcw, Search } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useLanguage } from '../i18n/LanguageContext';
import GoogleSearchMark from './GoogleSearchMark';
import Reveal from './Reveal';

type SearchPhase = 'static' | 'ready' | 'typing' | 'searching' | 'result';

function keyDelay(text: string, index: number) {
  if (text[index - 1] === ' ') return 155;
  if (text[index] === 'ã' || text[index] === 'ç') return 125;
  if (text[index] === text[index - 1]) return 52;
  return [86, 58, 104, 72, 94, 63, 70][index % 7];
}

function SearchDemo() {
  const { t } = useLanguage();
  const query = t('criação de site profissional');
  const reducedMotion = useReducedMotion();
  const card = useRef<HTMLDivElement>(null);
  const animate = !reducedMotion && typeof IntersectionObserver !== 'undefined';
  const [run, setRun] = useState<number | null>(null);
  const [phase, setPhase] = useState<SearchPhase>('static');
  const [typed, setTyped] = useState('');

  useEffect(() => {
    if (!animate || !card.current) return;
    // Start with the card in view, rearming only after it has left the viewport.
    const threshold = 0.65;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) setRun(null);
      else if (entry.intersectionRatio >= threshold) setRun(current => current ?? 0);
    }, { threshold: [0, threshold] });
    observer.observe(card.current);
    return () => observer.disconnect();
  }, [animate]);

  useEffect(() => {
    if (!animate || run === null) {
      setPhase(animate ? 'ready' : 'static');
      return;
    }

    setPhase('typing');
    setTyped('');
    let index = 0;
    const type = () => {
      if (index === query.length) {
        setPhase('searching');
        timer = window.setTimeout(() => setPhase('result'), 360);
        return;
      }
      index++;
      setTyped(query.slice(0, index));
      timer = window.setTimeout(type, index === query.length ? 310 : keyDelay(query, index));
    };
    let timer = window.setTimeout(type, 500);
    return () => window.clearTimeout(timer);
  }, [animate, query, run]);

  const text = phase === 'ready' ? '' : phase === 'typing' ? typed : query;
  const replayLabel = t('Repetir animação da busca');
  return (
    <figure data-search={phase}>
      <figcaption>
        {t('Exemplo ilustrativo, não é um resultado real.')}
        {phase !== 'static' && (
          <button type="button" aria-label={replayLabel} title={replayLabel} onClick={() => setRun(current => (current ?? 0) + 1)}>
            <RotateCcw size={16} aria-hidden="true" />
          </button>
        )}
      </figcaption>
      <div className="search-example" ref={card}>
        <div className="search-field">
          <GoogleSearchMark />
          <span className="sr-only">{t('Busca no Google')}: {query}</span>
          <span className="search-query" aria-hidden="true">{text}</span>
          <span className="search-lens" aria-hidden="true"><Search size={18} /></span>
        </div>
        <div className="search-result">
          <small><Globe2 size={15} aria-hidden="true" />{t('exemplo.com')}</small>
          <strong>{t('Sites profissionais para empresas')}</strong>
          <p>{t('Conheça os projetos, veja os serviços e solicite um orçamento.')}</p>
        </div>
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
  );
}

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
        <SearchDemo />
      </Reveal>
    </section>
  );
}
