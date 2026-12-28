import { renderToString } from 'react-dom/server';
import App from './App';
import { LanguageContext, PageContext } from './i18n/LanguageContext';
import type { Language } from './i18n/language';
import { renderSeoHead } from './data/seo';
import { locales } from './i18n/locales';
import type { PageId } from './data/pages';
export { routes } from './data/pages';

export function renderPage(language: Language, page: PageId) {
  return {
    lang: locales[language].htmlLang,
    head: renderSeoHead(language, page),
    body: renderToString(
      <LanguageContext.Provider value={language}>
        <PageContext.Provider value={page}><App /></PageContext.Provider>
      </LanguageContext.Provider>
    ),
  };
}
