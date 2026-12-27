import type { LucideIcon } from 'lucide-react';
import { PanelsTopLeft, Building2, ShoppingBag, PanelLeft } from 'lucide-react';

interface Service {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
  icon: LucideIcon;
  inquiry: string;
}

export const services: Service[] = [
  {
    id: 'landing-pages',
    title: 'Landing pages',
    description: 'Apresente sua oferta em uma página que orienta o visitante até o contato ou agendamento.',
    deliverables: ['Página de campanha', 'Chamadas para ação', 'Contato via WhatsApp'],
    icon: PanelsTopLeft,
    inquiry: 'Olá, Marcelo! Gostaria de um orçamento para uma landing page. Podemos conversar sobre minha campanha?',
  },
  {
    id: 'sites-profissionais',
    title: 'Sites institucionais',
    description: 'Mostre o que sua empresa faz, apresente seus serviços e facilite o contato com novos clientes.',
    deliverables: ['Presença digital', 'Portfólios profissionais', 'SEO técnico'],
    icon: Building2,
    inquiry: 'Olá, Marcelo! Quero criar um site institucional para minha empresa. Podemos conversar sobre o orçamento?',
  },
  {
    id: 'catalogos-online',
    title: 'Catálogos digitais',
    description: 'Organize produtos em uma vitrine fácil de explorar e receba pedidos pelo WhatsApp.',
    deliverables: ['Vitrines digitais', 'Catálogos por categoria', 'Busca e filtros'],
    icon: ShoppingBag,
    inquiry: 'Olá, Marcelo! Quero um catálogo digital para meus produtos com pedidos pelo WhatsApp. Quanto custaria?',
  },
  {
    id: 'sistemas-web',
    title: 'Sistemas web personalizados',
    description: 'Simplifique o dia a dia da equipe com aplicações, painéis e integrações sob medida.',
    deliverables: ['Áreas internas', 'Dashboards', 'Fluxos sob medida'],
    icon: PanelLeft,
    inquiry: 'Olá, Marcelo! Preciso de um sistema web personalizado. Podemos conversar sobre os requisitos e o orçamento?',
  },
];
