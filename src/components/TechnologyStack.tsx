import { technologyGroups } from '../data/profile';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { useLanguage } from '../i18n/LanguageContext';

export default function TechnologyStack() {
  const { t } = useLanguage();
  return (
    <section id="stack" className="section-shell section-anchor stack-section" aria-labelledby="stack-title" tabIndex={-1}>
      <div className="content-shell">
        <SectionHeading id="stack-title" number="03" label={t('Ferramentas de trabalho')} title={t('Tecnologia a serviço da ideia.')} description={t('Cada escolha técnica tem um objetivo: construir uma experiência bem resolvida, do que você vê ao que acontece por trás.')} />
        <div className="technology-grid">
          {technologyGroups.map((group, index) => (
            <Reveal key={group.id} delay={index * 55}>
              <article className={`technology-card tech-${group.id}`} data-spotlight>
                <div><h3>{t(group.title)}</h3><p>{t(group.description)}</p></div>
                <ul>{group.items.map(({ name, icon: Icon }) => (
                  <li key={name}>
                    <span aria-hidden="true">{typeof Icon === 'string'
                      ? <img src={Icon} loading="lazy" alt="" width={24} height={24} />
                      : <Icon size={24} />}</span>
                    <span>{t(name)}</span>
                  </li>
                ))}</ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
