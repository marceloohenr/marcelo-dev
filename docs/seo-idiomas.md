# SEO e idiomas - validacao local

## Refinamento comercial: seis URLs

Esta seção substitui as instruções anteriores sobre URLs, sitemap e medição.
O registro de páginas gera os arquivos HTML, as rotas PT/EN e o sitemap.
Os links entre idiomas mantêm o serviço, os parâmetros e a âncora.

| Intenção | Português | Inglês |
| --- | --- | --- |
| Desenvolvedor web freelancer, portfólio, catálogos digitais e sistemas web | `/` | `/en/` |
| Criação de sites profissionais para empresas | `/criacao-de-sites/` | `/en/business-websites/` |
| Criação de landing pages para campanhas e agendamentos | `/criacao-de-landing-pages/` | `/en/landing-pages/` |

Cada par tem canonical próprio por idioma, hreflang recíproco e x-default na página
equivalente em PT. O atendimento online em Recife e Pernambuco fica na FAQ em
português, não como endereço físico. Não há páginas regionais duplicadas.

### Publicação futura, somente quando autorizada

1. Confirmar o domínio e a raiz do portfólio. Verificar se o servidor resolve
   cada diretório no respectivo index.html, normaliza URLs sem barra e responde
   404 para páginas inexistentes. Não aplicar um fallback geral para a home.
2. Depois da publicação, conferir o HTML de cada rota em acesso direto, a
   URL canônica, as imagens, o idioma e as respostas de robots.txt e sitemap.xml.
3. No Search Console, confirmar a propriedade de marcelodev.online, sem remover
   registros DNS válidos. Enviar https://marcelodev.online/sitemap.xml e
   inspecionar as seis páginas. A inspeção não garante indexação nem posição.
4. Comparar períodos equivalentes por página, consulta e dispositivo. Acompanhar
   impressões, cliques, taxa de cliques e posição média. Separar termos de
   contratação, consultas regionais e buscas pela marca. Não estimar vendas
   com esses dados. Só expandir serviços ou cases com conteúdo próprio.

### Medição opcional

Sem ID válido não há controle de medição nem carregamento do GA4. Antes de
configurar `VITE_GA4_MEASUREMENT_ID` no build, revisar a informação de
privacidade, as finalidades e a retenção com o responsável pelo site.
Desativar no fluxo da Web a medição automática de cliques de saída para que
o GA4 não capture o endereço wa.me com telefone e texto. Conferir também os
parâmetros de URL e a configuração de coleta automática antes de habilitar.

O consentimento no rodapé vale somente para o documento atual. Desmarcar
desliga a medição e remove o listener; não apaga dados já enviados. Isso
limita a leitura de origem e de jornadas entre páginas. Em uma propriedade
de teste, conferir a rede e o DebugView: nenhuma tag antes da escolha,
nenhum evento depois de revogar, nenhum telefone, texto ou URL de contato.

| Evento | Significado |
| --- | --- |
| whatsapp_click | Clique para abrir o WhatsApp |
| budget_request_click | Clique explícito para solicitar orçamento |
| service_cta_click | Acesso a detalhes ou pedido vinculado a um serviço |
| portfolio_project_click | Acesso ao site externo de um projeto |

Usar page_id, language, placement e, quando houver, service_id e project_id
como dimensões. Um clique em um orçamento de serviço pode produzir três
eventos distintos. Não somá-los como leads. Não há formulário, confirmação
de envio pelo WhatsApp, venda confirmada ou medição de receita.

Referências: [páginas localizadas](https://developers.google.com/search/docs/specialty/international/localized-versions?hl=pt-br),
[medição otimizada](https://support.google.com/analytics/answer/9216061?hl=pt-BR)
e [dados pessoais no Analytics](https://support.google.com/analytics/answer/6366371?hl=pt-BR).

## Atualizacao comercial de 27/12/2026

Esta secao substitui os numeros e a regra regional do relatorio de setembro.

- Somente `/` e `/en/`, com HTML completo, um H1, canonical proprio, hreflang
  reciproco e x-default apontando para a raiz. A troca PT/EN preserva a ancora.
- A FAQ de contratacao remota em portugues menciona Recife e Pernambuco
  como regioes atendidas online. A versao inglesa, os metadados e o JSON-LD
  permanecem globais, sem endereco comercial ficticio.
- Os sete estudos de caso e os quatro servicos alimentam o ItemList e o
  OfferCatalog na mesma ordem da interface. `scripts/verify-build.mjs` verifica
  os links, os destinos internos, as imagens, o sitemap e a regra regional.
- Capas sociais PNG de 1200 x 630 com a marca MH e versao de cache v3.
  Para regenera-las no Windows, executar `scripts/generate-social-covers.ps1`
  com a imagem original disponivel. O fallback do script usa o favicon.
- O Analytics fica inativo sem `VITE_GA4_MEASUREMENT_ID`. Se houver um ID
  valido no build, o rodape permite optar explicitamente pela medicao
  naquela pagina. Nenhum script de medicao e carregado antes dessa escolha.
  Desmarcar interrompe a coleta. A permissao nao persiste entre navegacoes.
  O teste simula o carregamento sem enviar dados a uma propriedade real.
- Apos um futuro deploy autorizado, verificar a propriedade do dominio no
  Search Console, enviar https://marcelodev.online/sitemap.xml e inspecionar
  as duas URLs. Nao houve alteracao de DNS, envio de sitemap ou publicacao.

## Historico de setembro

Data: 2026-09-26. Projeto: E:/Repositorios/portifolio, dominio marcelodev.online.
Nenhum commit, push, acesso a VPS ou deploy realizado.

## Implementacao

- Conteudo comercial focado em landing pages, sites profissionais, catalogos,
  desenvolvimento web, sistemas personalizados, UI/UX e SEO tecnico.
- Removidas referencias a Recife/Pernambuco do conteudo proprio, metadados,
  schemas, manifest e capa social. Atendimento online no Brasil e no mundo.
  Previews dos projetos de clientes continuam originais.
- Portugues em `/`; ingles em `/en/`. Link PT/EN na navbar, mantendo query e
  ancora. Navegacao nativa, sem geolocalizacao ou redirecionamento automatico.
- Traducao de secoes, filtros, objetivos, descricoes, alt/aria, menu, rodape
  e mensagens pre-preenchidas no WhatsApp. Nomes proprios e tecnologias mantidos.
- Canonical proprio, hreflang pt/en/x-default reciproco, metadados sociais
  e dados estruturados por idioma. Sem endereco fisico inventado.
- HTML completo dos dois idiomas gerado no build, incluindo projetos e servicos.
  Verificador automatico confere canonical, H1, idiomas, schemas, assets,
  links atualizados e ausencia do direcionamento regional antigo.
- Sitemap com as duas URLs. Nenhuma dependencia adicionada.
- Ronaldo: https://ronaldoleaonutri.online/; Monopolio: https://monopoliopods.com/.
- Pontos da barra dos previews restaurados em vermelho, amarelo e verde.
  Tamanhos, recortes, glass, hover, escala e profundidade do stack mantidos.
- Botao de pausa removido. Efeitos ativos por padrao; preferencia de movimento
  reduzido do sistema e suspensao em aba oculta continuam respeitadas.

## Arquivos

- `src/i18n/{language,LanguageContext,messages}.ts`: idioma e traducao.
- `src/i18n/Language.test.tsx`: cobertura dos idiomas, filtros, menu e SEO.
- `src/components/LanguageSwitcher.tsx`: link PT/EN.
- `src/data/seo.ts`, `src/components/SiteHead.tsx`: metadados compartilhados.
- `src/entry-server.tsx`, `scripts/prerender.mjs`, `scripts/verify-build.mjs`,
  `vite.config.ts`, `package.json`, `index.html`: HTML estatico e validacao.
- `src/main.tsx`, `src/App.tsx`: contexto de idioma e link de acessibilidade.
- `src/components/{Navbar,Hero,About,TechnologyStack,Projects,Services,Process,
  Differentials,Contact,Footer,WhatsAppButton}.tsx`: textos e rotulos traduzidos.
- `src/data/{site,services,projects}.ts`: posicionamento global e URLs.
- `src/components/AmbientBackground.tsx`, seu teste e `Navbar.test.tsx`:
  remocao da pausa manual, preservando acessibilidade e limpeza de listeners.
- `src/index.css`: seletor de idioma, ajuste da navbar mobile e pontos coloridos.
- `public/{sitemap.xml,site.webmanifest,og-cover.svg,og-cover-en.svg}`: busca e compartilhamento.
- Removido `src/components/SeoSupportContent.tsx`, componente nao utilizado
  que ainda continha SEO regional oculto.
- `README.md` e documentacao de validacao atualizados.

## Verificacoes

- Lint e typecheck aprovados; 20 testes em 9 arquivos aprovados.
- Build e verificacao dos dois HTMLs estaticos aprovados.
- JS: 67,32 kB gzip; CSS: 9,41 kB gzip. JS +5,5% sobre a etapa imediatamente
  anterior (63,82 kB), sem ultrapassar a referencia de aumento de 20%.
- HTML final: 70.763 bytes (PT) e 69.942 bytes (EN), antes de compressao HTTP.
- Inspecao visual do build em desktop, tablet e mobile, incluindo 320 px.
- Medidas nas duas linguas em 320, 375, 390, 430, 768, 1024, 1280, 1440 e
  1920 px: sem overflow horizontal da pagina ou da navbar.
- Menu ingles, Escape e retorno do foco ao botao conferidos. Filtros e
  contadores exercitados nos testes; links dos cinco projetos preservados.
- PT/EN via link real conferido no navegador. Conteudo ingles acessivel
  com JavaScript desativado temporariamente na aba de teste.
- Reduced motion: zero animacoes, fundo sem movimento, projetos em fluxo.
- Em 844 x 390, projetos passam ao fluxo vertical e nao ha overflow horizontal.
- Console do build sem erros/warnings de runtime nos estados inspecionados.
- `git diff --check` aprovado. Avisos locais de LF/CRLF sao preexistentes.

## Limites e proximo passo

- Nenhuma garantia de indexacao, prazo ou posicao no Google. As alteracoes
  so ficam publicas depois de um deploy autorizado; a verificacao DNS da
  propriedade e a submissao do sitemap no Search Console nao foram executadas.
- Sem teste fisico em celular, Safari/iOS ou leitor de tela nesta etapa.
  Previews dos sites clientes nao foram traduzidos, pois sao capturas reais.
- Aviso preexistente de Browserslist/caniuse-lite desatualizado permanece.
- Referencias oficiais: [versoes localizadas](https://developers.google.com/search/docs/specialty/international/localized-versions)
  e [metatags suportadas](https://developers.google.com/search/docs/crawling-indexing/special-tags).
  Conteudo visivel e URLs por idioma foram priorizados, nao listas artificiais
  de palavras-chave em meta keywords.

## Complemento: buscas comerciais, somente PT e EN

Validacao complementar em 2026-09-26. Esta etapa substitui as contagens e
metricas anteriores, sem invalidar o historico de verificacoes acima.

- Apenas portugues (`/`) e ingles (`/en/`) no seletor, sitemap, hreflang,
  metadados sociais e HTML gerado. Experimentos locais com outros idiomas
  foram removidos antes da entrega; nao houve publicacao.
- Titulos e descricoes de busca mais claros sobre criacao de sites,
  landing pages e desenvolvimento web freelancer. Conteudo Sobre e Servicos
  reforca atendimento remoto para o Brasil e o mundo, sem segmentacao regional.
- Seis perguntas uteis em Servicos abordam tipo de site, orcamento,
  React/TypeScript, responsividade/SEO, catalogos com WhatsApp e contratacao
  remota. Respostas visiveis ao abrir controles nativos, disponiveis no HTML
  mesmo sem JavaScript, sem precos, prazos ou resultados inventados.
- Termos editoriais em PT: criacao de sites, landing page profissional,
  desenvolvedor web freelancer, sistemas web personalizados e orcamento de site.
  Em EN: freelance web developer, website and landing page development,
  custom web applications, responsive websites e hire a web developer.
  Sao termos alinhados aos servicos, nao uma pesquisa de volume ou promessa
  de posicao. Nao foram adicionadas listas ocultas nem meta keywords.
- Schema WebPage vinculado a WebSite/Organization; servicos apontam para
  ancoras reais de cada idioma. Canonicals proprios e alternates reciprocos
  permanecem. FAQ nao e apresentada como garantia de rich result.
- Seletor compacto com somente duas opcoes, links reais preservando query e
  ancora, fechamento externo/Escape e retorno de foco. Animacoes dos projetos
  e preferencias de movimento reduzido preservadas.

Arquivos desta etapa: `src/data/{site,services,seo,serviceFaq}.ts`,
`src/components/{About,Services,ServiceFaq,LanguageSwitcher,SiteHead,Projects,Hero}.tsx`,
`src/i18n/{locales,language,messages}.ts`, `src/i18n/Language.test.tsx`,
`src/index.css`, `src/main.tsx`, `src/entry-server.tsx`, `vite.config.ts`,
`scripts/{prerender,verify-build}.mjs`, `public/sitemap.xml`, `index.html`
e este documento. Nenhuma dependencia adicionada.

### Verificacoes complementares

- Lint, TypeScript e 24 testes em 9 arquivos aprovados.
- Build gera HTML completo somente para PT/EN; verificador cobre H1,
  canonical, hreflang, schemas, assets, links, perguntas, seletor e sitemap.
- JS: 70,54 kB gzip; CSS aproximadamente 9,73 kB gzip. Variacao em relacao
  a etapa PT/EN anterior: aproximadamente +4,8% JS e +3,4% CSS.
- Perguntas abertas em PT por clique e EN por teclado; foco visivel.
  Troca real PT para EN preservou `#duvidas`; somente duas opcoes no seletor.
- Medidas responsivas complementares em 320, 390, 768 e 1280 px: sem overflow
  horizontal da pagina; perguntas em uma coluna no mobile, duas areas no
  tablet/desktop, alvos de toque maiores que 56 px. Folga lateral adicionada
  para que o icone rotacionado da pergunta nao ultrapasse o controle.
- Console sem erros ou warnings de runtime nos estados inspecionados.
- A captura de screenshots do navegador falhou nesta rodada. As medidas DOM
  e interacoes foram verificadas, mas nao houve nova comparacao visual por
  screenshots; a inspecao visual registrada acima pertence a etapa anterior.
- Sem teste fisico em celular ou novas medicoes de Core Web Vitals reais.

### Estado publico e proximo passo

Consulta publica somente leitura: HTTPS principal responde 200; HTTP e www
redirecionam ao HTTPS sem www. Robots e sitemap respondem 200. O site publico
ainda apresenta o titulo antigo com Recife e HTML inicial com root vazio,
dependendo de JavaScript para renderizar o conteudo. Isso nao significa que o
Google seja incapaz de renderiza-lo; o build local passa a entregar o conteudo
diretamente no HTML. O sitemap publico ainda lista somente a raiz.

Nenhum commit, push, acesso SSH ou deploy feito. As melhorias locais nao alteram
o site publico nem demonstram aumento de ranking. Depois de um deploy autorizado:

1. Conferir `/` e `/en/`, seus canonicals, robots e sitemap na VPS.
2. Enviar o sitemap e inspecionar as duas URLs no Google Search Console.
3. Acompanhar consultas, impressoes e cliques reais por idioma para priorizar
   melhorias de conteudo; nao repetir pedidos de indexacao como estrategia.

Referencias: [guia de SEO do Google](https://developers.google.com/search/docs/fundamentals/seo-starter-guide),
[versoes localizadas](https://developers.google.com/search/docs/specialty/international/localized-versions)
e [politicas contra spam](https://developers.google.com/search/docs/essentials/spam-policies).
Conteudo util e rastreavel pode melhorar a descoberta; nenhuma alteracao isolada
garante indexacao ou posicoes especificas.
