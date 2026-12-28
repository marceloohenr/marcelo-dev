import type { LucideIcon } from 'lucide-react';
import { PanelsTopLeft, Building2, ShoppingBag, PanelLeft } from 'lucide-react';

export interface Service {
  id: 'sites-profissionais' | 'landing-pages' | 'catalogos-online' | 'sistemas-web';
  cta: string;
  title: string;
  description: string;
  deliverables: string[];
  icon: LucideIcon;
  inquiry: string;
}

export const services: Service[] = [
  {
    id: 'sites-profissionais',
    title: 'Sites profissionais',
    cta: 'Quero criar meu site',
    description: 'Mostre o que sua empresa faz, apresente seus serviços e facilite o contato com novos clientes.',
    deliverables: ['Serviços e localização', 'Portfólios profissionais', 'Páginas para o Google encontrar'],
    icon: Building2,
    inquiry: 'Olá, Marcelo! Quero criar um site institucional para minha empresa. Podemos conversar sobre o orçamento?',
  },
  {
    id: 'landing-pages',
    title: 'Landing pages',
    cta: 'Preciso de uma landing page',
    description: 'Apresente sua oferta em uma página que orienta o visitante até o contato ou agendamento.',
    deliverables: ['Página de campanha', 'Botões de contato', 'Contato via WhatsApp'],
    icon: PanelsTopLeft,
    inquiry: 'Olá, Marcelo! Gostaria de um orçamento para uma landing page. Podemos conversar sobre minha campanha?',
  },
  {
    id: 'catalogos-online',
    title: 'Catálogos digitais',
    cta: 'Quero apresentar meus produtos',
    description: 'Organize produtos em uma vitrine fácil de explorar e receba pedidos pelo WhatsApp.',
    deliverables: ['Vitrines digitais', 'Catálogos por categoria', 'Busca e filtros'],
    icon: ShoppingBag,
    inquiry: 'Olá, Marcelo! Quero um catálogo digital para meus produtos com pedidos pelo WhatsApp. Quanto custaria?',
  },
  {
    id: 'sistemas-web',
    title: 'Sistemas web personalizados',
    cta: 'Quero desenvolver um sistema',
    description: 'Organize o trabalho da equipe com telas para consultar dados, acompanhar pedidos ou conectar ferramentas.',
    deliverables: ['Áreas internas', 'Painéis de controle', 'Fluxos sob medida'],
    icon: PanelLeft,
    inquiry: 'Olá, Marcelo! Preciso de um sistema web personalizado. Podemos conversar sobre os requisitos e o orçamento?',
  },
];
