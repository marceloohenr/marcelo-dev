export interface Question { id: string; question: string; answer: string }

export const serviceFaq: readonly Question[] = [
  {
    id: 'landing-page-ou-site',
    question: 'Qual a diferença entre um site e uma landing page?',
    answer: 'Um site apresenta sua empresa, seus serviços e seus canais de contato. Uma landing page concentra uma oferta e orienta o visitante a fazer algo específico, como pedir um orçamento.',
  },
  {
    id: 'desenvolvimento-react',
    question: 'O que preciso para começar e como funciona o desenvolvimento?',
    answer: 'Comece contando quem você atende e o que deseja alcançar. Definimos juntos o conteúdo e as etapas. Você acompanha o desenho das telas, os testes e a publicação.',
  },
  {
    id: 'orcamento-site',
    question: 'Quanto custa e como solicitar um orçamento?',
    answer: 'O valor depende das páginas, do conteúdo e das funções necessárias. Envie sua ideia e referências por WhatsApp ou e-mail para combinarmos o que será entregue, o prazo e o preço.',
  },
  {
    id: 'site-responsivo-seo',
    question: 'Meu site vai funcionar no celular?',
    answer: 'Sim. Adapto a leitura, os menus e os botões para celulares, tablets e computadores e testo a navegação antes de publicar.',
  },
  {
    id: 'busca-google',
    question: 'Como meu site pode aparecer no Google?',
    answer: 'Organizo o conteúdo em torno das perguntas do seu público e preparo as páginas para que o Google possa encontrá-las e incluí-las na busca. A otimização para buscas (SEO) é contínua. A indexação e a posição dependem de vários fatores e não são garantidas.',
  },
  {
    id: 'hospedagem',
    question: 'O que é hospedagem e como funciona?',
    answer: 'É o serviço que mantém os arquivos do site em um servidor conectado à internet. Para projetos que desenvolvo, posso administrar esse ambiente em um servidor virtual privado (VPS) de um provedor de hospedagem. A contratação é opcional e pode ter custo recorrente.',
  },
  {
    id: 'manutencao',
    question: 'Posso contratar manutenção ou solicitar alterações depois da entrega?',
    answer: 'Sim. A manutenção cobre as atualizações combinadas e o suporte ajuda a resolver dúvidas ou problemas. Podemos combinar um serviço recorrente ou orçar mudanças pontuais separadamente.',
  },
  {
    id: 'catalogo-digital',
    question: 'Posso apresentar produtos e receber pedidos pelo WhatsApp?',
    answer: 'Sim. Com um catálogo digital, o cliente consulta os produtos e fala com você para combinar o pedido, sem precisar pagar pelo site.',
  },
  {
    id: 'contratar-desenvolvedor',
    question: 'Você atende clientes de outras cidades e países?',
    answer: 'Sim. Atendo online quem procura um desenvolvedor web em Recife, criação de sites em outras cidades de Pernambuco ou um projeto em qualquer região do Brasil e do exterior.',
  },
];
