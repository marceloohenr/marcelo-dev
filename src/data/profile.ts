import type { LucideIcon } from 'lucide-react';
import { Code2, PenTool, Database, Server, Workflow, MessageSquare, Rocket, ShieldCheck, ListChecks } from 'lucide-react';
import { Css3Icon, Html5Icon, JavaScriptIcon, NextJsIcon, NodeJsIcon, ReactIcon, TailwindIcon, TypeScriptIcon } from '../components/TechIcons';

interface TechnologyGroup {
  id: string;
  title: string;
  items: { name: string; icon: LucideIcon | typeof ReactIcon | string }[];
}

export const technologyGroups: TechnologyGroup[] = [
  { id: 'frontend', title: 'Frontend', items: [
    { name: 'React', icon: ReactIcon }, { name: 'Next.js', icon: NextJsIcon },
    { name: 'TypeScript', icon: TypeScriptIcon }, { name: 'JavaScript', icon: JavaScriptIcon },
    { name: 'HTML5', icon: Html5Icon }, { name: 'CSS3', icon: Css3Icon },
    { name: 'Tailwind CSS', icon: TailwindIcon },
  ] },
  { id: 'backend', title: 'Backend', items: [
    { name: 'Node.js', icon: NodeJsIcon }, { name: 'PHP', icon: '/tech/php.svg' },
    { name: 'APIs REST', icon: Workflow },
  ] },
  { id: 'database', title: 'Banco de dados', items: [
    { name: 'SQL', icon: Database },
  ] },
  { id: 'tools', title: 'Ferramentas', items: [
    { name: 'Git', icon: '/tech/git.svg' }, { name: 'GitHub', icon: '/tech/github.svg' },
    { name: 'Vite', icon: '/tech/vitejs.svg' }, { name: 'VPS', icon: Server },
  ] },
];

interface ProcessStep { id: string; title: string; description: string; icon: LucideIcon }

export const processSteps: ProcessStep[] = [
  { id: 'descoberta', title: 'Descoberta', description: 'Conversamos sobre seu público, seus objetivos e o problema a resolver.', icon: MessageSquare },
  { id: 'planejamento', title: 'Planejamento', description: 'Definimos o escopo, as funcionalidades, as prioridades e o prazo.', icon: ListChecks },
  { id: 'design', title: 'Design', description: 'Desenho as telas e os caminhos de navegação com a identidade da sua marca.', icon: PenTool },
  { id: 'desenvolvimento', title: 'Desenvolvimento', description: 'Implemento o frontend, o backend e as integrações que o projeto pede.', icon: Code2 },
  { id: 'testes', title: 'Testes', description: 'Verifico acessibilidade, velocidade e funcionamento em diferentes telas.', icon: ShieldCheck },
  { id: 'publicacao', title: 'Publicação', description: 'Coloco o projeto no ar, valido a entrega e combinamos os próximos passos.', icon: Rocket },
];
