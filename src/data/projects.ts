const projectCategoryOrder = ['Portfólio', 'E-commerce', 'Catálogos', 'Sistemas'] as const;

export type ProjectCategory = (typeof projectCategoryOrder)[number];

export interface ProjectRecord {
  previewSize: [number, number];
  mobilePreview?: string;
  scrollPreview?: { previewImage: string; previewSize: [number, number] };
  role: string;
  id: string;
  title: string;
  category: ProjectCategory;
  description: string;
  previewImage: string;
  previewAlt: string;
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
    previewAlt: 'Página da Canto e Fibra com a vitrine de produtos para aves e pets.',
    previewImage: '/projects/canto-e-fibra-preview.webp',
    previewSize: [1280, 720],
    scrollPreview: { previewImage: '/projects/canto-e-fibra-scroll.webp', previewSize: [1440, 2430] },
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
    previewAlt: 'Página do Gaby Mendanha Studio com retrato, procedimentos e botão de agendamento.',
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
      'Landing page com as especialidades de Ronaldo Leão e acesso direto ao agendamento de consultas.',
    previewAlt: 'Apresentação de Ronaldo Leão e convite para agendar uma consulta nutricional.',
    previewImage: '/projects/ronaldo-leao-preview.webp',
    previewSize: [1280, 633],
    role: 'Design e desenvolvimento da landing page',
    projectUrl: 'https://ronaldoleaonutri.online/',
    segment: 'Nutrição',
    focus: 'Ajudar o paciente a escolher o atendimento e marcar uma consulta',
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
    previewAlt: 'Catálogo da Monopólio Pods com modelos e filtros de produtos.',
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
    previewAlt: 'Vitrine da Cosme Rações com busca e categorias de produtos para pets.',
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
      'Vitrine de moda que apresenta a coleção da Nuvle e destaca cada peça com a identidade da marca.',
    previewAlt: 'Vitrine de roupas da Nuvle com destaques da coleção.',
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
      'Portfólio de nutrição infantil que apresenta o trabalho de Gabriela Mendes às famílias.',
    previewAlt: 'Página inicial com retrato da nutricionista Gabriela Mendes e botão para agendar uma consulta.',
    previewImage: '/projects/gabriela-mendes-preview.webp',
    previewSize: [1280, 800],
    role: 'Design e desenvolvimento do portfólio',
    projectUrl: 'https://nutrigabriela.vercel.app/',
    segment: 'Nutrição infantil',
    focus: 'Ajudar as famílias a conhecer o atendimento antes de agendar',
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
export const heroProject = { ...featuredProject, ...featuredProject.scrollPreview };
