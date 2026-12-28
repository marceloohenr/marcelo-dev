import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { LanguageContext, PageContext } from './i18n/LanguageContext';
import { resolveRoute } from './data/pages';

const route = resolveRoute(window.location.pathname);
const root = document.getElementById('root')!;
if (route) {
  const app = (
    <StrictMode>
      <LanguageContext.Provider value={route.language}>
        <PageContext.Provider value={route.page}><App /></PageContext.Provider>
      </LanguageContext.Provider>
    </StrictMode>
  );
  if (root.hasChildNodes()) hydrateRoot(root, app);
  else createRoot(root).render(app);
} else {
  document.title = '404 | Marcelo Henrique';
  createRoot(root).render(<main className="content-shell section-shell"><h1>404</h1><a href="/">Marcelo Henrique</a></main>);
}
