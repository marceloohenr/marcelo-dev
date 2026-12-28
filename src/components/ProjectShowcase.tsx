import type { CSSProperties } from 'react';
import { ArrowUpRight, BookImage, MonitorSmartphone, ShoppingCart, UserRound } from 'lucide-react';
import type { ProjectCategory, ProjectRecord } from '../data/projects';
import { useLanguage } from '../i18n/LanguageContext';
import ProjectPreview from './ProjectPreview';

const getCategoryIcon = (category: ProjectCategory) => {
  if (category === 'E-commerce') return ShoppingCart;
  if (category.startsWith('Cat')) return BookImage;
  if (category === 'Sistemas') return MonitorSmartphone;
  return UserRound;
};

const ProjectShowcase = ({
  index,
  project,
  stackStyle,
  elementRef,
}: {
  index: number;
  project: ProjectRecord;
  stackStyle: CSSProperties;
  elementRef: (element: HTMLElement | null) => void;
}) => {
  const CategoryIcon = getCategoryIcon(project.category);
  const { t } = useLanguage();
  const isReversed = index % 2 === 1;
  return (
    <article
      className="focus-ring project-showcase project-showcase-sticky group"
      data-spotlight
      style={stackStyle}
      ref={elementRef}
    >
      <div className="project-showcase-outline" aria-hidden="true" />
      <div className={`project-card-layout ${isReversed ? 'project-card-reversed' : ''}`}>
        <div className="project-copy-panel">
          <div className="project-card-top">
            <span className="status-pill-primary"><CategoryIcon size={13} aria-hidden="true" />{t(project.category)}</span>
            <span className="project-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
          </div>
          <div className="project-card-heading">
            <p className="eyebrow">{t(project.segment)}</p>
            <h3>{project.title}</h3>
          </div>
          <p className="project-description">{t(project.description)}</p>
          <div className="project-focus">
            <p>{t('O objetivo')}</p>
            <p>{t(project.focus)}</p>
          </div>
          <ul className="project-technologies" aria-label={t('Tecnologias do projeto')}>
            {project.technologies.map(tech => <li key={tech} className="chip-base">{tech}</li>)}
          </ul>
          <p className="project-role"><span>{t('Minha atuação')}</span> {t(project.role)}</p>
          <a data-project={project.id} className="project-access-cta" href={project.projectUrl} target="_blank" rel="noopener noreferrer"
            onFocus={event => {
              if (event.currentTarget.matches(':focus-visible')) {
                event.currentTarget.closest('article')?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
              }
            }}>
            {t('Ver projeto')}<span className="sr-only"> {project.title}. {t('Abre em nova aba')}</span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
        <div className="project-media-panel">
          <ProjectPreview project={project} />
          <div className="project-media-caption"><span>{t('Preview da interface')}</span><span><span className="availability-dot" />{t('Projeto publicado')}</span></div>
        </div>
      </div>
    </article>
  );
};

export default ProjectShowcase;
