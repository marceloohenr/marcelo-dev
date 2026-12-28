import { locales, supportedLanguages, type Language } from '../i18n/locales';
import type { Question } from './serviceFaq';
import { services, type Service } from './services';
import { projects } from './projects';

interface ServiceDetail {
  paths: Record<Language, string>;
  title: string;
  description: string;
  headline: [string, string];
  introduction: string;
  projects: [string, string?];
  benefitsTitle: string;
  benefits: [string, string][];
  process: string;
  questions: Question[];
  closing: [string, string];
}

export const servicePages = {
  'sites-profissionais': {
    paths: { pt: '/criacao-de-sites/', en: '/en/business-websites/' },
    title: 'Criação de sites profissionais',
    description: 'Veja os projetos e solicite um orçamento para um site profissional com serviços, localização e contato. Desenvolvimento por Marcelo Henrique.',
    headline: ['Um site que apresenta sua empresa', 'antes da primeira conversa.'],
    introduction: 'Mostre o que você faz, para quem trabalha e como contratar seus serviços. Organizo essas informações em um site com a identidade da sua empresa, fácil de usar no celular e no computador.',
    projects: ['gaby-mendanha-studio', 'gabriela-mendes'],
    benefitsTitle: 'O que seu cliente precisa encontrar?',
    benefits: [
      ['Serviços bem explicados', 'Organizo cada serviço com exemplos e respostas para as dúvidas que costumam surgir antes da contratação.'],
      ['Uma apresentação que inspira confiança', 'Combino sua história, fotos e trabalhos reais para que as pessoas conheçam quem está por trás do negócio.'],
      ['Como chegar até você', 'Destaco os canais de atendimento e, quando faz sentido, endereço e horários de funcionamento.'],
    ],
    process: 'Começamos pelos seus serviços e materiais. Desenho a navegação, desenvolvo as páginas e revisamos juntos o conteúdo antes dos testes e da publicação.',
    questions: [
      { id: 'materiais', question: 'Preciso ter textos e fotos prontos?', answer: 'Não. Podemos começar com uma lista de serviços e referências. Antes do orçamento, combinamos quem fornece os textos, as imagens e a identidade visual.' },
      { id: 'paginas', question: 'Quantas páginas meu site precisa ter?', answer: 'Depende do que seus clientes procuram. Uma apresentação curta pode caber em uma página. Serviços com públicos diferentes podem precisar de páginas próprias.' },
      { id: 'dominio', question: 'Posso usar um domínio que já tenho?', answer: 'Sim. Verificamos onde o endereço está registrado e combinamos as configurações de publicação. A hospedagem pode ser contratada à parte.' },
    ],
    closing: ['Vamos apresentar sua empresa na internet?', 'Conte quais serviços oferece e como seus clientes costumam entrar em contato.'],
  },
  'landing-pages': {
    paths: { pt: '/criacao-de-landing-pages/', en: '/en/landing-pages/' },
    title: 'Criação de landing pages',
    description: 'Divulgue uma oferta ou serviço com uma landing page para campanhas, agendamentos e pedidos de orçamento. Conheça o trabalho de Marcelo Henrique.',
    headline: ['Uma página para sua oferta.', 'Um próximo passo claro.'],
    introduction: 'Quem chega por um anúncio, uma busca ou um link nas redes sociais precisa entender a oferta. Crio uma página focada em uma ação: agendar, pedir uma proposta ou falar com você.',
    projects: ['ronaldo-leao-nutri'],
    benefitsTitle: 'Da campanha ao primeiro contato.',
    benefits: [
      ['Uma oferta em destaque', 'Alinho a chamada da página com a mensagem que trouxe o visitante, para que ele reconheça a oferta de imediato.'],
      ['Informações para decidir', 'Apresento benefícios, para quem a oferta é indicada e como funciona o atendimento.'],
      ['Contato sem desvios', 'Posiciono a ação principal nos pontos de decisão, com uma mensagem de WhatsApp ligada à campanha.'],
    ],
    process: 'Definimos público, oferta e ação principal. Depois de aprovarmos o texto e o visual, testo a página em diferentes telas e confiro o caminho até o contato antes de publicar.',
    questions: [
      { id: 'site', question: 'Uma landing page substitui o site da empresa?', answer: 'Não necessariamente. Seu site apresenta o negócio como um todo. A landing page pode complementar esse site com uma oferta específica.' },
      { id: 'anuncios', question: 'Preciso investir em anúncios?', answer: 'Não. Você pode compartilhar a página nas redes sociais, no WhatsApp ou em um anúncio. A criação da página não inclui investimento em mídia.' },
      { id: 'interesse', question: 'Como saber se a página desperta interesse?', answer: 'Podemos combinar a medição de visitas e cliques no botão de contato. Esses cliques indicam interesse, mas não confirmam mensagens enviadas nem vendas.' },
    ],
    closing: ['Vamos falar da sua campanha?', 'Conte qual oferta quer divulgar e que ação espera de quem chega à página.'],
  },
} satisfies Partial<Record<Service['id'], ServiceDetail>>;

export type ServicePageId = keyof typeof servicePages;
export type PageId = 'home' | ServicePageId;
export function getServiceDetail(id: ServicePageId) {
  const detail = servicePages[id];
  const service = services.find(item => item.id === id);
  const [first, second] = detail.projects.map(key => projects.find(item => item.id === key));
  if (!service || !first || (detail.projects.length > 1 && !second)) {
    throw new Error('Missing service or project for ' + id);
  }
  return { detail, service, first, second };
}

export const hasDetail = (id: Service['id']): id is ServicePageId => id in servicePages;
export const pagePath = (page: PageId, language: Language) =>
  page === 'home' ? locales[language].path : servicePages[page].paths[language];

const pages: PageId[] = ['home', ...services.map(service => service.id).filter(hasDetail)];
export const routes = pages.flatMap(page => supportedLanguages.map(language => ({
  page, language, path: pagePath(page, language),
})));

export function resolveRoute(pathname: string) {
  return routes.find(({ path }) =>
    pathname === path || pathname === path + 'index.html' || pathname === path.slice(0, -1));
}
