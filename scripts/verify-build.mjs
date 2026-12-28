import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';
import { loadEnv } from 'vite';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const root = resolve(dist, '..');
const googleMarkEnabled = loadEnv('production', root).VITE_GOOGLE_G_APPROVED === 'true';
const googleMark = resolve(dist, 'assets/google-g.png');
if (googleMarkEnabled) {
  assert.deepEqual(await readFile(googleMark), await readFile(resolve(root, 'src/assets/google-g.png')));
} else {
  await assert.rejects(access(googleMark), { code: 'ENOENT' });
}
const languages = ['pt', 'en'];
const base = 'https://marcelodev.online';
const sitemap = await readFile(resolve(dist, 'sitemap.xml'), 'utf8');
const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => {
  assert.equal(new URL(url).origin, base);
  return new URL(url).pathname;
});
assert.equal(paths.length, 6);
assert.equal(new Set(paths).size, paths.length);
const titles = new Set();
const descriptions = new Set();
const documents = new Map();
for (const path of paths) {
  const language = path.startsWith('/en/') ? 'en' : 'pt';
  const isHome = ['/', '/en/'].includes(path);
  const url = base + path;
  const html = await readFile(resolve(dist, path.slice(1), 'index.html'), 'utf8');
  // No scripts or remote resources are executed: validate what a crawler receives.
  const dom = new JSDOM(html, { url });
  const { document } = dom.window;
  assert.equal(document.documentElement.lang, language === 'pt' ? 'pt-BR' : language);
  assert.equal(document.querySelectorAll('h1').length, 1);
  assert.equal(document.querySelectorAll('link[rel="canonical"]').length, 1);
  assert.equal(document.querySelector('link[rel="canonical"]').href, url);
  assert.equal(document.querySelectorAll('link[rel="alternate"][hreflang]').length, languages.length + 1);
  documents.set(path, document);
  const description = document.querySelector('meta[name="description"]').content;
  assert.ok(description && document.title);
  titles.add(document.title);
  descriptions.add(description);
  assert.equal(document.querySelector('meta[property="og:url"]').content, url);
  assert.equal(document.querySelector('link[hreflang="' + language + '"]').href, url);
  assert.equal(document.querySelector('link[hreflang="x-default"]').href, document.querySelector('link[hreflang="pt"]').href);
  for (const code of languages) {
    const alternate = document.querySelector('link[hreflang="' + code + '"]').href;
    assert.equal(document.querySelector('.language-options a[hreflang="' + code + '"]').href, alternate);
    assert.ok(paths.includes(new URL(alternate).pathname));
  }
  assert.equal(document.querySelectorAll('meta[property="og:locale:alternate"]').length, languages.length - 1);
  assert.ok(!html.includes('/src/assets/'));
  assert.equal(document.querySelectorAll('.google-search-mark').length, isHome && googleMarkEnabled ? 2 : 0);
  if (isHome) {
    assert.equal(document.querySelectorAll('.search-example .search-provider').length, googleMarkEnabled ? 0 : 1);
    assert.equal(document.querySelectorAll('#busca-google summary .faq-search-icon').length, googleMarkEnabled ? 0 : 1);
    assert.equal(document.querySelectorAll('.project-showcase').length, 7);
    assert.ok(document.querySelector('.project-showcase a[href="https://cantoefibra.com/"]'));
    assert.ok(document.querySelector('.project-showcase a[href="https://studio-gaby-mendanha.vercel.app/"]'));
    assert.ok(document.querySelector('a[href="https://ronaldoleaonutri.online/"]'));
    assert.ok(document.querySelector('a[href="https://monopoliopods.com/"]'));
    const remoteAnswer = document.querySelector('#contratar-desenvolvedor p');
    assert.ok(remoteAnswer);
    if (language === 'pt') {
      assert.match(remoteAnswer.textContent, /Recife.*Pernambuco/);
      assert.doesNotMatch(html.replace(remoteAnswer.textContent, ''), /Recife|Pernambuco/i);
    } else assert.doesNotMatch(html, /Recife|Pernambuco/i);
    assert.equal(document.querySelectorAll('#servicos .service-card').length, 4);
    assert.equal(document.querySelectorAll('#processo ol > li').length, 6);
    assert.equal(document.querySelectorAll('.service-more').length, 2);
    assert.equal(document.querySelectorAll('.search-journey li').length, 5);
  } else {
    assert.doesNotMatch(html, /Recife|Pernambuco/i);
    assert.ok(document.querySelector('.service-example'));
    assert.equal(document.querySelectorAll('[data-quote]').length, 2);
  }
  assert.equal(document.querySelector('link[rel="preload"][as="image"]').href, document.querySelector('#inicio .project-preview img').src);
  for (const link of document.querySelectorAll('a[href^="#"]')) {
    assert.ok(document.getElementById(link.hash.slice(1)), `Missing target: ${link.hash}`);
  }
  assert.ok(!document.querySelector('.motion-toggle'));
  assert.equal(document.querySelectorAll('.service-faq-list details').length, isHome ? 9 : 3);
  assert.equal(document.querySelectorAll('.language-options a').length, 2);
  assert.equal(document.querySelector('link[rel="icon"]').getAttribute('href'), '/favicon.png?v=3');
  assert.equal(document.querySelector('link[rel="apple-touch-icon"]').getAttribute('href'), '/apple-touch-icon.png?v=3');
  const schema = JSON.parse(document.querySelector('#site-schema').textContent);
  assert.equal(schema['@graph'].find(item => item['@type'] === 'Organization').areaServed, 'Worldwide');
  for (const image of document.images) {
    assert.ok(image.alt || image.closest('[aria-hidden="true"]'), `Image missing description: ${image.src}`);
  }
  for (const element of document.querySelectorAll('img[src], script[src], link[rel="stylesheet"], link[rel="preload"]')) {
    const resource = new URL(element.getAttribute('src') ?? element.getAttribute('href'), url);
    if (resource.origin === new URL(url).origin) await access(resolve(dist, decodeURIComponent(resource.pathname.slice(1))));
  }
  await access(resolve(dist, new URL(document.querySelector('meta[property="og:image"]').content).pathname.slice(1)));
  assert.equal(document.querySelector('meta[property="og:image:type"]').content, 'image/png');
  assert.ok(document.querySelector('meta[property="og:title"]').content.includes('Marcelo Henrique'));
  const graph = schema['@graph'];
  if (isHome) {
    const catalog = graph.find(item => item['@type'] === 'Organization').hasOfferCatalog;
    assert.equal(catalog.itemListElement.length, 4);
    assert.deepEqual(graph.find(item => item['@type'] === 'ItemList').itemListElement.map(entry => entry.item.url),
      [...document.querySelectorAll('.project-showcase a')].map(link => link.getAttribute('href')));
    for (const offer of catalog.itemListElement) {
      const target = new URL(offer.itemOffered.url);
      if (target.hash) assert.ok(document.getElementById(target.hash.slice(1)));
      else assert.ok([...document.querySelectorAll('.service-more')].some(link => link.href === target.href));
    }
  } else {
    assert.equal(graph.find(item => item['@type'] === 'Service').url, url);
    assert.equal(graph.find(item => item['@type'] === 'BreadcrumbList').itemListElement[1].item, url);
    assert.ok(!graph.some(item => item['@type'] === 'ItemList'));
  }
  console.log('Verified static HTML, SEO, links and assets:', path);
}
assert.equal(titles.size, paths.length);
assert.equal(descriptions.size, paths.length);
for (const [path, document] of documents) {
  const language = path.startsWith('/en/') ? 'en' : 'pt';
  for (const link of document.querySelectorAll('a[href]')) {
    if (link.origin !== base) continue;
    const target = documents.get(link.pathname);
    assert.ok(target, 'Unknown internal page: ' + link.href);
    if (link.hash) assert.ok(target.getElementById(link.hash.slice(1)), 'Missing target: ' + link.href);
    if (link.hreflang) assert.equal(target.querySelector('link[hreflang="' + language + '"]').href, base + path);
  }
}
for (const document of documents.values()) document.defaultView.close();
assert.ok(!/\/es\/|\/fr\//.test(sitemap));
for (const code of ['es', 'fr']) {
  await assert.rejects(access(resolve(dist, code, 'index.html')), { code: 'ENOENT' });
}
