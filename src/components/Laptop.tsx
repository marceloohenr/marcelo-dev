import { ArrowUpRight } from 'lucide-react';
import { featuredProject, heroProject } from '../data/projects';
import { useLanguage } from '../i18n/LanguageContext';
import BrandMark from './BrandMark';
import ProjectPreview from './ProjectPreview';

export default function Laptop({ cinematic = false }: { cinematic?: boolean }) {
  return (
    <div className="laptop" aria-hidden="true">
      <div className="laptop-deck">
        <div className="laptop-keys" />
        <div className="laptop-trackpad" />
      </div>
      <div className="laptop-edge" />
      <div className="laptop-lid">
        <ProjectPreview project={cinematic ? heroProject : featuredProject} featured={cinematic} />
        <div className="laptop-glass" />
      </div>
      {cinematic && <div className="laptop-cover"><BrandMark /></div>}
    </div>
  );
}

export function FeaturedLink() {
  const { t } = useLanguage();
  const { id, projectUrl, title, category } = featuredProject;
  return (
    <a data-project={id} href={projectUrl} target="_blank" rel="noopener noreferrer" className="featured-caption">
      <span>{t('Em destaque')}</span> {title} <span>/</span> {t(category)} <ArrowUpRight size={15} aria-hidden="true" />
      <span className="sr-only">{t('Abre em nova aba')}</span>
    </a>
  );
}
