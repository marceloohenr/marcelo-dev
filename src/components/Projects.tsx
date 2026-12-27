import type { CSSProperties } from 'react';
import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import ProjectShowcase from './ProjectShowcase';
import { contactInfo } from '../data/contact';
import { buildWhatsappUrl } from '../utils/contact';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { useProjectStack } from '../hooks/useProjectStack';
import {
  getAvailableProjectCategories,
  projects,
  type ProjectCategory,
} from '../data/projects';
import { siteMetadata } from '../data/site';
import { useLanguage } from '../i18n/LanguageContext';

type ProjectFilter = 'Todos' | ProjectCategory;

const availableCategories = getAvailableProjectCategories(projects);
const filters: ProjectFilter[] = ['Todos', ...availableCategories];

const Projects = () => {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('Todos');
  const visibleProjects = activeFilter === 'Todos' ? projects : projects.filter(project => project.category === activeFilter);
  const { listRef, projectRefs, enabled } = useProjectStack(visibleProjects.length, activeFilter);

  return (
    <section id="projetos" aria-labelledby="projetos-title" className="section-shell section-anchor projects-section" tabIndex={-1}>
      <div className="content-shell">
        <div id="experiencia" className="section-anchor" tabIndex={-1}>
          <SectionHeading id="projetos-title" number="01" label={t(siteMetadata.projectsEyebrow)} title={t(siteMetadata.projectsTitle)} description={t(siteMetadata.projectsDescription)} />
        </div>
        <div className="project-toolbar">
          <div className="project-filters" role="group" aria-label={t(siteMetadata.projectsFilterLabel)}>
            {filters.map(filter => (
              <button key={filter} type="button" onClick={() => setActiveFilter(filter)} className={`filter-chip ${activeFilter === filter ? 'filter-chip-active' : ''}`} aria-pressed={activeFilter === filter}>
                {t(filter)}<small aria-hidden="true">{filter === 'Todos' ? projects.length : projects.filter(project => project.category === filter).length}</small>
              </button>
            ))}
          </div>
          <p className="project-count" role="status" aria-live="polite">{t('{visible} de {total} projetos').replace('{visible}', String(visibleProjects.length)).replace('{total}', String(projects.length))}</p>
        </div>
        {visibleProjects.length ? (
          <div ref={listRef} className={`project-stack-list ${enabled ? 'project-stack-list-layered' : 'project-stack-list-flow'} ${visibleProjects.length === 1 ? 'project-stack-list-single' : ''}`}>
            {visibleProjects.map((project, index) => (
              <ProjectShowcase
                key={project.id}
                index={index}
                project={project}
                stackStyle={{
                  '--stack-depth': index,
                  '--stack-offset': `${Math.min(index, 4) * 12}px`,
                  '--stack-scale': '1',
                  '--stack-tilt': '0deg',
                  '--stack-recede-y': '0px',
                } as CSSProperties}
                elementRef={element => { projectRefs.current[index] = element; }}
              />
            ))}
          </div>
        ) : <Reveal><p>{t('Nenhum projeto nesta categoria.')}</p></Reveal>}
        <div className="project-afterword"><p>{t('Seu negócio pode ser o próximo a ganhar uma nova experiência.')}</p><a href={buildWhatsappUrl(contactInfo.whatsappNumber, t('Olá, Marcelo! Vi seus projetos e gostaria de conversar sobre uma solução para meu negócio.'))} target="_blank" rel="noopener noreferrer" className="btn-text">{t('Vamos tirar sua ideia do papel')} <ArrowUpRight size={17} aria-hidden="true" /></a></div>
      </div>
    </section>
  );
};

export default Projects;
