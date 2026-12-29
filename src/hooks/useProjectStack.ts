import { useEffect, useRef } from 'react';
import { followScroll } from '../utils/motion';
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

    const touch = window.matchMedia('(pointer: coarse)');
    const targets = cards.map(() => 0);
    const depths = cards.map(() => 0);
    let frame = 0;
    let lastTime = 0;
    let needsPositions = true;
    let nearViewport = true;
    let disposed = false;
    let viewportHeight = 0;
    let sizes: { preferred: number; height: number }[] = [];
    let stickyTops: number[] = [];
    const update = (time: number) => {
      frame = 0;
      if (!nearViewport || document.hidden) return;
      const height = Math.min(window.visualViewport?.height ?? window.innerHeight, window.innerHeight);
      const measuring = !sizes.length;
      if (measuring) {
        sizes = cards.map(card => ({
          preferred: Number.parseFloat(getComputedStyle(card).scrollMarginTop) || 0,
          height: card.offsetHeight,
        }));
      }
      const resized = measuring || height !== viewportHeight;
      const previousTops = stickyTops;
      if (resized) {
        // A negative inset lets a tall card scroll naturally until its link is visible.
        stickyTops = sizes.map(size => Math.min(size.preferred, Math.floor(height - size.height - bottomGap)));
      }
      if (needsPositions || resized) {
        needsPositions = false;
        viewportHeight = height;
        const entryStart = height * 0.9;
        let depth = 0;
        // Read the stack back to front before writing styles. Each arrival affects all cards behind it.
        for (let index = cards.length - 1; index >= 0; index--) {
          targets[index] = depth;
          if (index === 0 || depth === 4) continue;
          const top = cards[index].getBoundingClientRect().top;
          const arrival = clamp((entryStart - top) / Math.max(entryStart - Math.max(stickyTops[index], 0), 1));
          depth = Math.min(4, depth + arrival);
        }
      }
      const elapsed = lastTime ? time - lastTime : 1000 / 60;
      let settling = false;
      cards.forEach((card, index) => {
        if (previousTops[index] !== stickyTops[index]) {
          card.style.setProperty('--sticky-top', `${stickyTops[index]}px`);
        }
        const target = targets[index];
        if (depths[index] === target) return;
        const depth = touch.matches && !measuring ? followScroll(depths[index], target, elapsed) : target;
        depths[index] = depth;
        if (depth !== target) settling = true;
        card.style.setProperty('--stack-scale', (1 - depth * 0.012).toFixed(4));
        card.style.setProperty('--stack-tilt', `${(depth * 0.45).toFixed(3)}deg`);
        card.style.setProperty('--stack-recede-y', `${(depth * -4).toFixed(2)}px`);
      });
      lastTime = settling ? time : 0;
      if (settling) frame = requestAnimationFrame(update);
    };
    const schedule = () => {
      if (disposed || !nearViewport || document.hidden) return;
      needsPositions = true;
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onResize = () => { sizes = []; schedule(); };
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
    window.visualViewport?.addEventListener('resize', schedule);
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      visibilityObserver?.disconnect();
      resizeObserver?.disconnect();
      document.removeEventListener('visibilitychange', schedule);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', onResize);
      window.visualViewport?.removeEventListener('resize', schedule);
      cards.forEach(card => {
        card.style.removeProperty('--sticky-top');
        card.style.setProperty('--stack-scale', '1');
        card.style.setProperty('--stack-tilt', '0deg');
        card.style.setProperty('--stack-recede-y', '0px');
      });
    };
  }, [count, filter, enabled, reducedMotion]);

  return { listRef, projectRefs, enabled };
}
