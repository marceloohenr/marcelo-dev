const projectCategoryOrder = ['Portfólio', 'E-commerce', 'Catálogos', 'Sistemas'] as const;

export type ProjectCategory = (typeof projectCategoryOrder)[number];

export interface ProjectRecord {
  previewSize: [number, number];
  mobilePreview?: string;
  role: string;
  id: string;
  title: string;
  category: ProjectCategory;
  description: string;
  previewImage: string;
  projectUrl: string;
  segment: string;
  focus: string;
  technologies: string[];
  date: string;
  imageObjectPosition?: string;
}

const projectRecords: ProjectRecord[] = [
  {
    id: 'canto-e-fibra',
    title: 'Canto e Fibra',
    category: 'E-commerce',
    description: 'Loja online de alimentos e acessórios para aves e pets, com catálogo por espécie e Portal do Criador.',
    previewImage: '/projects/canto-e-fibra-preview.webp',
    previewSize: [1280, 720],
    role: 'Design e desenvolvimento da loja e do portal',
    mobilePreview: '/projects/canto-e-fibra-mobile.jpg',
    projectUrl: 'https://cantoefibra.com/',
    segment: 'Loja de aves e pets',
    focus: 'Facilitar a descoberta de produtos e reunir informações para criadores',
    technologies: ['React', 'TypeScript', 'TanStack Start'],
    date: '2026-12-04',
  },
  {
    id: 'gaby-mendanha-studio',
    title: 'Gaby Mendanha Studio',
    category: 'Portfólio',
    description: 'Site profissional de um estúdio de estética, com apresentação dos procedimentos, localização e agendamento pelo WhatsApp.',
    previewImage: '/projects/gaby-mendanha-preview.webp',
    previewSize: [1280, 720],
    role: 'Design e desenvolvimento do site',
    projectUrl: 'https://studio-gaby-mendanha.vercel.app/',
    segment: 'Estética e beleza',
    focus: 'Apresentar os procedimentos e facilitar o agendamento',
    technologies: ['Astro', 'TypeScript', 'SEO'],
    date: '2026-12-04',
  },
  {
    id: 'ronaldo-leao-nutri',
    title: 'Ronaldo Leão',
    category: 'Portfólio',
    description:
      'Landing page profissional criada para apresentar atendimento nutricional, especialidades e caminho direto para agendamento.',
    previewImage: '/projects/ronaldo-leao-preview.webp',
    previewSize: [1280, 633],
    role: 'Design e desenvolvimento da landing page',
    projectUrl: 'https://ronaldoleaonutri.online/',
    segment: 'Nutrição',
    focus: 'Transmitir autoridade profissional e facilitar novos agendamentos',
    technologies: ['React', 'TypeScript', 'SEO'],
    date: '2026-07-22',
    imageObjectPosition: 'center top',
  },
  {
    id: 'monopolio-pods',
    title: 'Monopólio Pods',
    category: 'Catálogos',
    description:
      'Catálogo online criado para organizar os modelos, destacar sabores e facilitar o pedido direto pelo WhatsApp.',
    previewImage: '/projects/monopolio-preview.webp',
    previewSize: [1088, 680],
    role: 'Design e desenvolvimento do catálogo',
    projectUrl: 'https://monopoliopods.com/',
    segment: 'Pods e acessórios',
    focus: 'Deixar a consulta mais rápida e simplificar o contato para pedido',
    technologies: ['React', 'Tailwind', 'Vite'],
    date: '2026-03-31',
    imageObjectPosition: 'center center',
  },
  {
    id: 'cosme-racoes',
    title: 'Cosme Rações',
    category: 'Catálogos',
    description:
      'Catálogo com navegação simples para apresentar produtos, separar categorias e agilizar o contato comercial.',
    previewImage: '/projects/cosme-preview.webp',
    previewSize: [1280, 800],
    role: 'Design e desenvolvimento do catálogo',
    projectUrl: 'https://cosme-racoes.vercel.app',
    segment: 'Pet shop',
    focus: 'Organizar os produtos para a busca ficar mais direta',
    technologies: ['React', 'TypeScript', 'Vite'],
    date: '2026-03-11',
    imageObjectPosition: 'center top',
  },
  {
    id: 'nuvle',
    title: 'Nuvle',
    category: 'Catálogos',
    description:
      'Vitrine digital pensada para valorizar as peças, reforçar identidade visual e deixar a navegação mais fluida.',
    previewImage: '/projects/nuvle-preview.webp',
    previewSize: [1280, 800],
    role: 'Design e desenvolvimento da vitrine',
    projectUrl: 'https://nuvle.vercel.app',
    segment: 'Moda streetwear',
    focus: 'Valorizar produto e facilitar a compra',
    technologies: ['React', 'TypeScript', 'Tailwind'],
    date: '2026-02-14',
    imageObjectPosition: 'center 18%',
  },
  {
    id: 'gabriela-mendes',
    title: 'Gabriela Mendes',
    category: 'Portfólio',
    description:
      'Portfólio profissional desenvolvido para apresentar o trabalho com mais clareza e transmitir confiança já no primeiro acesso.',
    previewImage: '/projects/gabriela-preview.webp',
    previewSize: [1280, 800],
    role: 'Design e desenvolvimento do portfólio',
    projectUrl: 'https://portifoliogabriela.vercel.app',
    segment: 'Nutrição infantil',
    focus: 'Fortalecer a presença profissional e incentivar novos agendamentos',
    technologies: ['React', 'TypeScript', 'SEO'],
    date: '2025-11-08',
    imageObjectPosition: 'left top',
  },
];

export const projects = projectRecords.sort((a, b) => b.date.localeCompare(a.date));

export const getAvailableProjectCategories = (items: ProjectRecord[]) =>
  projectCategoryOrder.filter((category) =>
    items.some((project) => project.category === category)
  );

export const featuredProject = projects.find(project => project.id === 'canto-e-fibra') ?? projects[0];
