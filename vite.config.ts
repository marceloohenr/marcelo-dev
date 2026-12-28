import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { resolveRoute, routes } from './src/data/pages';
import { siteMetadata } from './src/data/site';
import { locales } from './src/i18n/locales';
import { renderSeoHead } from './src/data/seo';

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...routes.map(({ path }) => '  <url><loc>' + new URL(path, siteMetadata.canonicalUrl).href + '</loc></url>'),
  '</urlset>', '',
].join('\n');

export default defineConfig({
  appType: 'mpa',
  plugins: [react(), {
    name: 'localized-seo',
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap });
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const pathname = req.url?.split('?')[0];
        if (pathname === '/sitemap.xml') {
          res.setHeader('Content-Type', 'application/xml; charset=utf-8');
          res.end(sitemap);
          return;
        }
        if (pathname && resolveRoute(pathname)) req.url = '/index.html';
        next();
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        const route = resolveRoute(req.url?.split('?')[0] ?? '');
        if (route) req.url = route.path + 'index.html';
        next();
      });
    },
    transformIndexHtml(html, context) {
      const route = resolveRoute((context.originalUrl ?? context.path).split('?')[0]);
      if (!route) return html;
      const { language, page } = route;
      return html
        .replace(/<html lang="[^"]+">/, `<html lang="${locales[language].htmlLang}">`)
        .replace(/<!--seo:start-->[\s\S]*?<!--seo:end-->/, () => `<!--seo:start-->\n    ${renderSeoHead(language, page)}\n    <!--seo:end-->`);
    },
  }],
  build: { manifest: true, assetsInlineLimit: 0 },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    css: true,
  },
});
