import type { LucideIcon } from 'lucide-react';
import { Code2, PenTool, Database, Workflow, MessageSquare, Rocket, ShieldCheck, ListChecks } from 'lucide-react';
import { Css3Icon, Html5Icon, JavaScriptIcon, NextJsIcon, NodeJsIcon, ReactIcon, TailwindIcon, TypeScriptIcon } from '../components/TechIcons';

interface TechnologyGroup {
  id: string;
  title: string;
  description: string;
  items: { name: string; icon: LucideIcon | typeof ReactIcon | string }[];
}

export const technologyGroups: TechnologyGroup[] = [
  { id: 'frontend', title: 'Interfaces', description: 'O que seus clientes veem e utilizam, dos menus aos botões de contato.', items: [
    { name: 'React', icon: ReactIcon }, { name: 'Next.js', icon: NextJsIcon },
    { name: 'TypeScript', icon: TypeScriptIcon }, { name: 'JavaScript', icon: JavaScriptIcon },
    { name: 'HTML5', icon: Html5Icon }, { name: 'CSS3', icon: Css3Icon },
    { name: 'Tailwind CSS', icon: TailwindIcon },
  ] },
  { id: 'backend', title: 'Funções e integrações', description: 'As regras do sistema e as conexões com outras ferramentas por meio de APIs.', items: [
    { name: 'Node.js', icon: NodeJsIcon }, { name: 'PHP', icon: '/tech/php.svg' },
    { name: 'APIs REST', icon: Workflow },
  ] },
  { id: 'database', title: 'Organização de dados', description: 'Como o sistema guarda, encontra e atualiza informações, como produtos e pedidos.', items: [
    { name: 'SQL', icon: Database },
  ] },
  { id: 'tools', title: 'Desenvolvimento', description: 'Ferramentas para organizar o código, acompanhar alterações e preparar cada nova versão.', items: [
    { name: 'Git', icon: '/tech/git.svg' }, { name: 'GitHub', icon: '/tech/github.svg' },
    { name: 'Vite', icon: '/tech/vitejs.svg' },
  ] },
];

interface ProcessStep { id: string; title: string; description: string; icon: LucideIcon }

export const processSteps: ProcessStep[] = [
  { id: 'descoberta', title: 'Descoberta', description: 'Conversamos sobre seu público, seus objetivos e o problema a resolver.', icon: MessageSquare },
  { id: 'planejamento', title: 'Planejamento', description: 'Definimos o escopo, as funcionalidades, as prioridades e o prazo.', icon: ListChecks },
  { id: 'design', title: 'Design', description: 'Desenho as telas e os caminhos de navegação com a identidade da sua marca.', icon: PenTool },
  { id: 'desenvolvimento', title: 'Desenvolvimento', description: 'Construo as telas e as funções que combinamos, como buscas, cadastros ou pedidos.', icon: Code2 },
  { id: 'testes', title: 'Testes', description: 'Verifico acessibilidade, velocidade e funcionamento em diferentes telas.', icon: ShieldCheck },
  { id: 'publicacao', title: 'Publicação', description: 'Coloco o projeto no ar, valido a entrega e combinamos os próximos passos.', icon: Rocket },
];
