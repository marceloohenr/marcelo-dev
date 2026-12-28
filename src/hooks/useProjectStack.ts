import { useEffect, useRef } from 'react';
import { useReducedMotion } from './useReducedMotion';

const clamp = (value: number, min = 0, max = 1) => Math.min(Math.max(value, min), max);
const bottomGap = 16;

export function useProjectStack(count: number, filter: string) {
  const listRef = useRef<HTMLDivElement>(null);
  const projectRefs = useRef<Array<HTMLElement | null>>([]);
  const reducedMotion = useReducedMotion();
  const enabled = count > 1 && !reducedMotion;

  useEffect(() => {
    const list = listRef.current;
    const cards = projectRefs.current.slice(0, count).filter((card): card is HTMLElement => card !== null);
    if (!list || reducedMotion) return;

    if (!enabled) {
      const card = cards[0];
      if (!card || typeof IntersectionObserver === 'undefined' || card.getBoundingClientRect().top < window.innerHeight) return;
      card.dataset.entered = 'false';
      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          card.dataset.entered = 'true';
          observer.disconnect();
        }
      });
      observer.observe(card);
      return () => {
        observer.disconnect();
        delete card.dataset.entered;
      };
    }

    let frame = 0;
    let idleTimer: ReturnType<typeof setTimeout> | undefined;
    let nearViewport = true;
    let disposed = false;
    let viewportHeight = 0;
    let stickyTops: number[] = [];
    const update = () => {
      frame = 0;
      const height = Math.min(window.visualViewport?.height ?? window.innerHeight, window.innerHeight);
      if (!stickyTops.length || height !== viewportHeight) {
        viewportHeight = height;
        stickyTops = cards.map(card => {
          const preferredTop = Number.parseFloat(getComputedStyle(card).scrollMarginTop) || 0;
          // A negative inset lets a tall card scroll naturally until its link is visible.
          return Math.min(preferredTop, Math.floor(viewportHeight - card.offsetHeight - bottomGap));
        });
        cards.forEach((card, index) => card.style.setProperty('--sticky-top', `${stickyTops[index]}px`));
      }
      const entryStart = viewportHeight * 0.9;
      const rects = cards.map(card => card.getBoundingClientRect());
      const arrivals = rects.map((rect, index) => clamp((entryStart - rect.top) / Math.max(entryStart - Math.max(stickyTops[index], 0), 1)));
      cards.forEach((card, index) => {
        const depth = clamp(arrivals.slice(index + 1).reduce((sum, progress) => sum + progress, 0), 0, 4);
        card.style.setProperty('--stack-scale', (1 - depth * 0.012).toFixed(4));
        card.style.setProperty('--stack-tilt', `${(depth * 0.45).toFixed(3)}deg`);
        card.style.setProperty('--stack-recede-y', `${(depth * -4).toFixed(2)}px`);
        card.style.willChange = rects[index].top < viewportHeight && rects[index].bottom > 0 ? 'transform' : 'auto';
      });
    };
    const schedule = () => {
      if (disposed || !nearViewport || document.hidden) return;
      if (!frame) frame = requestAnimationFrame(update);
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => cards.forEach(card => { card.style.willChange = 'auto'; }), 180);
    };
    const onResize = () => { stickyTops = []; schedule(); };
    const visibilityObserver = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver(([entry]) => {
      nearViewport = entry.isIntersecting;
      if (nearViewport) schedule();
    }, { rootMargin: '200px' }) : null;
    visibilityObserver?.observe(list);
    const resizeObserver = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(onResize) : null;
    cards.forEach(card => resizeObserver?.observe(card));
    void document.fonts?.ready.then(onResize);
    document.addEventListener('visibilitychange', schedule);
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', onResize);
    window.visualViewport?.addEventListener('resize', onResize);
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      clearTimeout(idleTimer);
      visibilityObserver?.disconnect();
      resizeObserver?.disconnect();
      document.removeEventListener('visibilitychange', schedule);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', onResize);
      window.visualViewport?.removeEventListener('resize', onResize);
      cards.forEach(card => {
        card.style.removeProperty('--sticky-top');
        card.style.setProperty('--stack-scale', '1');
        card.style.setProperty('--stack-tilt', '0deg');
        card.style.setProperty('--stack-recede-y', '0px');
        card.style.willChange = 'auto';
      });
    };
  }, [count, filter, enabled, reducedMotion]);

  return { listRef, projectRefs, enabled };
}
