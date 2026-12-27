import { ArrowUpRight, LockKeyhole } from 'lucide-react';
import type { ProjectRecord } from '../data/projects';
import { useLanguage } from '../i18n/LanguageContext';

export default function ProjectPreview({ project, featured = false }: { project: ProjectRecord; featured?: boolean }) {
  const { t } = useLanguage();
  const [width, height] = project.previewSize;
  return (
    <div className="project-showcase-panel">
      <div className="project-browser-bar" aria-hidden="true">
        <span /><span /><span />
        <span className="project-browser-label"><LockKeyhole size={10} />{new URL(project.projectUrl).hostname}</span>
        <ArrowUpRight size={13} />
      </div>
      <div className="project-preview">
        <img
          src={project.previewImage}
          alt={t('Tela inicial do projeto {project}, desenvolvido com {technologies}').replace('{project}', project.title).replace('{technologies}', project.technologies.join(', '))}
          style={{ objectPosition: project.imageObjectPosition ?? 'center top' }}
          draggable={false}
          loading={featured ? 'eager' : 'lazy'}
          decoding={featured ? 'auto' : 'async'}
          width={width}
          height={height}
        />
      </div>
    </div>
  );
}
