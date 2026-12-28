import { createContext, useContext } from 'react';
import type { PageId } from '../data/pages';
import { translate, type Language } from './language';

export const LanguageContext = createContext<Language>('pt');
export const PageContext = createContext<PageId>('home');
export function useLanguage() {
  const language = useContext(LanguageContext);
  return { language, page: useContext(PageContext), t: (text: string) => translate(text, language) };
}
