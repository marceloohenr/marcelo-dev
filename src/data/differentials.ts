import type { LucideIcon } from 'lucide-react';
import { LayoutTemplate, MessageCircle, MonitorSmartphone, Sparkles } from 'lucide-react';

interface Differential {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export const differentials: Differential[] = [
  {
    id: 'atendimento-direto',
    title: 'Contato sem intermediário',
    description: 'Você fala direto comigo do início do projeto até os ajustes finais.',
    icon: MessageCircle,
  },
  {
    id: 'clareza-na-estrutura',
    title: 'Navegação simples',
    description: 'Organizo as informações para que o visitante encontre o que procura sem dar voltas.',
    icon: LayoutTemplate,
  },
  {
    id: 'visual-que-passa-confianca',
    title: 'Identidade da sua marca',
    description: 'Escolho cores, fontes e imagens que combinam com a sua marca e destacam seus serviços.',
    icon: Sparkles,
  },
  {
    id: 'desktop-e-mobile-bem-resolvidos',
    title: 'Do celular ao computador',
    description: 'Ajusto textos, imagens e botões para facilitar a leitura e o uso em cada tela.',
    icon: MonitorSmartphone,
  },
];
