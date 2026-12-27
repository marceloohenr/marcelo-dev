import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { LanguageContext } from './i18n/LanguageContext';
import { getLanguage } from './i18n/language';

const language = getLanguage(window.location.pathname);
const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <LanguageContext.Provider value={language}><App /></LanguageContext.Provider>
  </StrictMode>
);

if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
