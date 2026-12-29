import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { navigationItems, siteMetadata } from '../data/site';
import { pagePath } from '../data/pages';
import { services } from '../data/services';
import { contactInfo } from '../data/contact';
import { buildWhatsappUrl } from '../utils/contact';
import BrandMark from './BrandMark';
import LanguageSwitcher from './LanguageSwitcher';
import { useLanguage } from '../i18n/LanguageContext';

const desktopIds = new Set(['projetos', 'servicos', 'stack', 'sobre', 'processo', 'contato']);

export default function Navbar() {
  const { t, language, page } = useLanguage();
  const service = services.find(item => item.id === page);
  const home = pagePath('home', language);
  const destination = (id: string) =>
    page === 'home' || id === 'contato' || id === 'duvidas' ? '#' + id : home + '#' + id;
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');
  const triggerRef = useRef<HTMLButtonElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const destinationRef = useRef<string | null>(null);

  useEffect(() => {
    const initialHash = window.location.hash;
    if (!initialHash) return;
    let id: string;
    try {
      id = decodeURIComponent(initialHash.slice(1));
    } catch {
      return;
    }
    let disposed = false;
    let frame = 0;
    // The browser may resolve a fragment before React has mounted its target.
    const alignInitialAnchor = () => {
      if (disposed) return;
      frame = requestAnimationFrame(() => {
        if (window.location.hash === initialHash && window.scrollY === 0) {
          document.getElementById(id)?.scrollIntoView({ block: 'start', behavior: 'instant' });
        }
      });
    };
    if (document.fonts) void document.fonts.ready.then(alignInitialAnchor);
    else alignInitialAnchor();
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    let frame = 0;
    const sections = navigationItems
      .map(item => document.getElementById(item.id))
      .filter((element): element is HTMLElement => element !== null)
      .reverse();
    let positions: { id: string; top: number }[] = [];
    let pageHeight = 0;
    let active = 'inicio';
    let scrolled = false;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      if (!positions.length || !observer) {
        positions = sections.map(section => ({ id: section.id, top: section.getBoundingClientRect().top + y }));
        pageHeight = document.documentElement.scrollHeight;
      }
      const probe = y + Math.min(window.innerHeight * 0.2, 180);
      const remaining = pageHeight - window.innerHeight;
      const progress = remaining > 0 ? Math.min(1, Math.max(0, y / remaining)) : 0;
      const current = positions.find(section => section.top <= probe)?.id ?? 'inicio';
      if (current !== active) {
        active = current;
        setActiveSection(active);
      }
      if (scrolled !== (y > 24)) {
        scrolled = y > 24;
        setIsScrolled(scrolled);
      }
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${progress})`;
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const invalidate = () => { positions = []; schedule(); };
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(invalidate) : null;
    observer?.observe(document.body);
    sections.forEach(section => observer?.observe(section));
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', invalidate);
    return () => {
      observer?.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', invalidate);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const panel = panelRef.current;
    const trigger = triggerRef.current;
    const previousOverflow = document.body.style.overflow;
    const previousPadding = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) document.body.style.paddingRight = `${scrollbarWidth}px`;
    const background = Array.from(document.querySelectorAll<HTMLElement>('main, footer, .floating-whatsapp, .navbar-bar'));
    const inertStates = background.map(element => element.inert);
    background.forEach(element => { element.inert = true; });
    panel?.querySelector<HTMLButtonElement>('button')?.focus();
    const closeOnDesktop = () => { if (window.innerWidth >= 1024) setIsOpen(false); };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.preventDefault(); setIsOpen(false); }
      if (event.key !== 'Tab' || !panel) return;
      const elements = Array.from(panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'));
      const first = elements[0];
      const last = elements[elements.length - 1];
      if (event.shiftKey && (document.activeElement === first || !panel.contains(document.activeElement))) {
        event.preventDefault(); last?.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !panel.contains(document.activeElement))) {
        event.preventDefault(); first?.focus();
      }
    };
    document.addEventListener('keydown', handleKey);
    window.addEventListener('resize', closeOnDesktop);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPadding;
      background.forEach((element, index) => { element.inert = inertStates[index]; });
      document.removeEventListener('keydown', handleKey);
      window.removeEventListener('resize', closeOnDesktop);
      const destination = destinationRef.current;
      destinationRef.current = null;
      if (destination) document.getElementById(destination)?.focus({ preventScroll: true });
      else trigger?.focus({ preventScroll: true });
    };
  }, [isOpen]);

  return (
    <header className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}>
      <div className="reading-progress" aria-hidden="true" ref={progressRef} />
      <div className="content-shell navbar-bar">
        <a className="brand-link" href={page === 'home' ? '#inicio' : home}>
          <BrandMark />
          <span className="nav-brand-name">{siteMetadata.personName}<small>{t(siteMetadata.role)}</small></span>
          <span className="sr-only">{t('Início')}</span>
        </a>
        <nav aria-label={t('Navegação principal')} className="navbar-desktop">
          {navigationItems.filter(item => desktopIds.has(item.id)).map(item => <a key={item.id} href={destination(item.id)} className="nav-link" aria-current={activeSection === item.id ? 'location' : undefined}>{t(item.label)}</a>)}
        </nav>
        <div className="navbar-actions"><LanguageSwitcher /><a data-service={service?.id} href={buildWhatsappUrl(contactInfo.whatsappNumber, t(service?.inquiry ?? siteMetadata.budgetMessage))} target="_blank" rel="noopener noreferrer" className="nav-cta">{t('Vamos conversar')} <ArrowUpRight size={16} aria-hidden="true" /></a>
        <button ref={triggerRef} type="button" className="menu-trigger" aria-label={t('Abrir menu')} aria-expanded={isOpen} aria-controls="menu-mobile" onClick={() => setIsOpen(true)}><Menu size={22} aria-hidden="true" /></button></div>
      </div>
      {isOpen && <div className="mobile-menu-backdrop" onClick={() => setIsOpen(false)}>
        <div ref={panelRef} id="menu-mobile" role="dialog" aria-modal="true" aria-labelledby="menu-title" className="mobile-menu-panel" onClick={event => event.stopPropagation()}>
          <div className="mobile-menu-top"><p id="menu-title" className="eyebrow">{t('Explore o portfólio')}</p><button className="menu-trigger" type="button" aria-label={t('Fechar menu')} onClick={() => setIsOpen(false)}><X size={24} aria-hidden="true" /></button></div>
          <nav aria-label={t('Navegação mobile')}>{navigationItems.map((item, index) => <a key={item.id} href={destination(item.id)} aria-current={activeSection === item.id ? 'location' : undefined} onClick={() => { destinationRef.current = destination(item.id).startsWith('#') ? item.id : null; setIsOpen(false); }}><span>0{index + 1}</span>{t(item.label)}<ArrowUpRight size={18} aria-hidden="true" /></a>)}</nav>
          <p className="mobile-menu-caption">Marcelo Henrique · {t('Brasil e mundo')}</p>
        </div>
      </div>}
    </header>
  );
}
