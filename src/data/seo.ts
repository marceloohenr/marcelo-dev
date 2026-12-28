import { contactInfo } from './contact';
import { getServiceDetail, hasDetail, pagePath, type PageId } from './pages';
import { projects, featuredProject } from './projects';
import { services } from './services';
import { siteMetadata } from './site';
import { translate, type Language } from '../i18n/language';
import { locales, supportedLanguages } from '../i18n/locales';

const baseUrl = siteMetadata.canonicalUrl;
const absolute = (path: string) => new URL(path, baseUrl).href;
const searchCopy: Record<Language, { title: string; description: string; shareTitle: string; shareDescription: string; role: string; catalog: string; portfolio: string }> = {
  pt: {
    title: siteMetadata.title,
    description: siteMetadata.description,
    shareTitle: 'Marcelo Henrique | Desenvolvedor Full Stack & UI/UX',
    shareDescription: 'Conheça os sites, landing pages, catálogos digitais e sistemas web que desenvolvo para empresas. Veja os projetos e solicite um orçamento.',
    role: siteMetadata.role,
    catalog: 'Serviços de desenvolvimento web',
    portfolio: 'Portfólio de projetos web',
  },
  en: {
    title: 'Freelance Full Stack Web Developer | Marcelo Henrique',
    description: 'Hire a freelance web developer for business websites, landing pages, digital catalogs and custom web applications. Explore my work and request a quote.',
    shareTitle: 'Marcelo Henrique | Full Stack Developer & UI/UX',
    shareDescription: 'Explore my websites, landing pages, digital catalogs and web apps for businesses worldwide. Get a quote for your project.',
    role: 'Full Stack Developer & UI/UX', catalog: 'Web development services', portfolio: 'Web project portfolio',
  },
};

export function getSeo(language: Language, page: PageId = 'home') {
  const t = (text: string) => translate(text, language);
  const url = absolute(pagePath(page, language));
  const home = absolute(pagePath('home', language));
  const servicePage = page === 'home' ? null : getServiceDetail(page);
  const detail = servicePage?.detail;
  const copy = searchCopy[language];
  const { role, catalog, portfolio } = copy;
  const title = detail ? t(detail.title) + ' | ' + siteMetadata.personName : copy.title;
  const description = detail ? t(detail.description) : copy.description;
  const shareTitle = detail ? title : copy.shareTitle;
  const shareDescription = detail ? description : copy.shareDescription;
  const preview = servicePage?.first ?? featuredProject;
  const image = absolute(language === 'pt' ? '/og-cover.png?v=3' : `/og-cover-${language}.png?v=3`);
  const imageAlt = `${siteMetadata.personName} - ${role}`;
  const lang = locales[language].htmlLang;
  const sameAs = [contactInfo.githubUrl, contactInfo.linkedinUrl, contactInfo.instagramUrl];
  const alternates = [
    ...supportedLanguages.map(code => ({ language: code, href: absolute(pagePath(page, code)) })),
    { language: 'x-default', href: absolute(pagePath(page, 'pt')) },
  ];
  const meta: { name?: string; property?: string; content: string }[] = [
    ...Object.entries({
      description, author: siteMetadata.personName, creator: siteMetadata.personName,
      publisher: siteMetadata.brandName, 'application-name': siteMetadata.shortTitle,
      'theme-color': siteMetadata.themeColor, 'color-scheme': 'dark',
      robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      'twitter:card': 'summary_large_image', 'twitter:title': shareTitle,
      'twitter:description': shareDescription, 'twitter:image': image, 'twitter:image:alt': imageAlt,
    }).map(([name, content]) => ({ name, content })),
    ...Object.entries({
      'og:locale': locales[language].ogLocale,
      'og:type': 'website', 'og:title': shareTitle, 'og:description': shareDescription, 'og:url': url,
      'og:site_name': siteMetadata.brandName, 'og:image': image, 'og:image:secure_url': image,
      'og:image:type': 'image/png', 'og:image:width': '1200', 'og:image:height': '630', 'og:image:alt': imageAlt,
    }).map(([property, content]) => ({ property, content })),
    ...supportedLanguages.filter(code => code !== language).map(code => ({ property: 'og:locale:alternate', content: locales[code].ogLocale })),
  ];
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage', '@id': `${url}#page`, url, name: title, description,
        inLanguage: lang, isPartOf: { '@id': `${home}#website` }, about: { '@id': `${baseUrl}#person` },
        mainEntity: { '@id': detail ? url + '#service' : url + '#portfolio' },
        ...(detail && { breadcrumb: { '@id': url + '#breadcrumb' } }),
      },
      {
        '@type': 'WebSite', '@id': `${home}#website`, url: home, name: siteMetadata.brandName,
        inLanguage: lang, description: copy.description, publisher: { '@id': `${baseUrl}#person` },
      },
      {
        '@type': 'Person', '@id': `${baseUrl}#person`, name: siteMetadata.personName,
        url: baseUrl, jobTitle: role,
        email: contactInfo.email, sameAs, knowsLanguage: ['Portuguese', 'English'],
        knowsAbout: ['Full Stack', 'React', 'TypeScript', 'UI/UX', t('SEO técnico'), ...services.map(service => t(service.title))],
      },
      {
        '@type': 'Organization', '@id': `${baseUrl}#business`, name: siteMetadata.brandName,
        url: baseUrl, logo: absolute('/favicon.png'), founder: { '@id': `${baseUrl}#person` },
        description: copy.description, sameAs, areaServed: 'Worldwide',
        contactPoint: {
          '@type': 'ContactPoint', contactType: 'sales', email: contactInfo.email,
          telephone: `+${contactInfo.whatsappNumber}`, availableLanguage: ['Portuguese', 'English'], areaServed: 'Worldwide',
        },
        ...(!detail && { hasOfferCatalog: {
          '@type': 'OfferCatalog', name: catalog,
          itemListElement: services.map(service => ({
            '@type': 'Offer', itemOffered: {
              '@type': 'Service', '@id': hasDetail(service.id) ? absolute(pagePath(service.id, language)) + '#service' : home + '#' + service.id + '-service',
              url: hasDetail(service.id) ? absolute(pagePath(service.id, language)) : home + '#' + service.id,
              name: t(service.title), serviceType: t(service.title), description: t(service.description),
              areaServed: 'Worldwide', provider: { '@id': `${baseUrl}#business` },
            },
          })),
        } }),
      },
      ...(detail ? [
        {
          '@type': 'Service', '@id': url + '#service', url, name: t(detail.title), description,
          areaServed: 'Worldwide', provider: { '@id': baseUrl + '#business' },
        },
        {
          '@type': 'BreadcrumbList', '@id': url + '#breadcrumb',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: t('Início'), item: home },
            { '@type': 'ListItem', position: 2, name: t(detail.title), item: url },
          ],
        },
      ] : [{
        '@type': 'ItemList', '@id': `${url}#portfolio`, name: portfolio,
        itemListElement: projects.map((project, index) => ({
          '@type': 'ListItem', position: index + 1,
          item: {
            '@type': 'CreativeWork', name: project.title, url: project.projectUrl,
            description: t(project.description), image: absolute(project.previewImage), genre: t(project.category),
            author: { '@id': `${baseUrl}#person` },
          },
        })),
      }]),
    ],
  };
  return { title, description, preload: preview.previewImage, url, lang, alternates, meta, structuredData };
}

const escapeHtml = (value: string) => value.replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]!);

// The same source feeds the browser and all pre-rendered pages.
export function renderSeoHead(language: Language, page: PageId = 'home') {
  const seo = getSeo(language, page);
  return [
    `<link rel="preload" as="image" href="${seo.preload}" type="image/webp" fetchpriority="high" />`,
    `<title>${escapeHtml(seo.title)}</title>`,
    `<link rel="canonical" href="${seo.url}" />`,
    ...seo.alternates.map(item => `<link rel="alternate" hreflang="${item.language}" href="${item.href}" />`),
    ...seo.meta.map(item => `<meta ${item.name ? `name="${item.name}"` : `property="${item.property}"`} content="${escapeHtml(item.content)}" />`),
    `<script id="site-schema" type="application/ld+json">${JSON.stringify(seo.structuredData).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ');
}
