# Portfólio

Este repositório reúne o meu portfólio pessoal como desenvolvedor web. Montei esse projeto para apresentar meu trabalho, mostrar alguns projetos publicados e deixar os canais de contato mais acessíveis para quem quiser conversar sobre uma ideia, site ou sistema.

A aplicação foi feita com React, TypeScript, Vite e Tailwind CSS.

## Como rodar

```bash
npm install
npm run dev
```

## Scripts disponíveis

- `npm run dev` inicia o ambiente de desenvolvimento
- `npm run build` gera e valida o HTML estático em português e inglês
- `npm run lint` verifica o código com ESLint
- `npm run typecheck` valida os tipos com TypeScript
- `npm run test` roda os testes do projeto
- `npm run preview` serve o build local para revisão

## Estrutura

Os componentes ficam em `src/components`, os dados principais em `src/data` e os estilos globais em `src/index.css`.

Sempre que eu precisar atualizar textos, links, projetos ou informações de contato, a maior parte disso está centralizada na pasta `src/data`.

## Idiomas e SEO

Português usa `/` e inglês usa `/en/`. O botão de idioma é um link real e
preserva os parâmetros e a seção atual. Não há redirecionamento por localização.

Textos em português ficam nos componentes/dados; as traduções ficam em
`src/i18n/messages.ts`. Novos textos precisam de uma tradução correspondente.
Títulos, descrições, canonical, hreflang e dados estruturados são centralizados
em `src/data/seo.ts`. O registro de páginas em `src/data/pages.ts` é a fonte
do sitemap servido pelo Vite e gerado em `dist/sitemap.xml`.

O build executa `scripts/prerender.mjs` e `scripts/verify-build.mjs`, gerando
seis documentos HTML com conteúdo legível sem JavaScript: a página inicial,
sites profissionais e landing pages em português e inglês.
React continua responsável pelos filtros, menu e animações no navegador.

O [Google G oficial](https://about.google/brand-resource-center/brand-elements/)
aparece na demonstração de pesquisa e na pergunta sobre o Google em
`npm run dev`. Por padrão, o build público usa o nome Google em texto
na busca e uma lupa na pergunta, sem exibir o símbolo oficial.
Somente com autorização de uso comercial, defina `VITE_GOOGLE_G_APPROVED=true`
no ambiente de build para habilitar o mesmo PNG em PT e EN.

## Publicação

O destino deste portfólio é `marcelodev.online`. Quando a publicação for
autorizada, servir toda a pasta `dist`, incluindo `en/index.html`, assets e
sitemap. Nenhum comando de build faz commit, push ou deploy.

Configuração de build:

- build command: `npm run build`
- output directory: `dist`

Os redirecionamentos em `vercel.json` são dos domínios legados e devem ser
preservados. Antes de publicar, verificar a resolução de diretórios e o
retorno de 404 para caminhos inexistentes. Conferir o roteiro de publicação,
Search Console e privacidade em [SEO e idiomas](docs/seo-idiomas.md).
