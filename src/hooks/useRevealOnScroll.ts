import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from './useReducedMotion';

const pending = new Map<Element, () => void>();
let observer: IntersectionObserver | undefined;

function observeEntrance(element: Element, reveal: () => void) {
  observer ??= new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) pending.get(entry.target)?.();
    }
  }, { rootMargin: '0px 0px 48px' });
  const stop = () => {
    if (!pending.delete(element)) return;
    observer?.unobserve(element);
    if (!pending.size) {
      observer?.disconnect();
      observer = undefined;
    }
  };
  pending.set(element, () => {
    stop();
    reveal();
  });
  observer.observe(element);
  return stop;
}

export const useRevealOnScroll = <T extends HTMLElement>() => {
  const ref = useRef<T | null>(null);
  const reducedMotion = useReducedMotion();
  // The server and first client render always expose the content.
  const [isVisible, setIsVisible] = useState(true);
  const entered = useRef(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || entered.current) return;

    if (reducedMotion || typeof IntersectionObserver === 'undefined' || element.getBoundingClientRect().top < window.innerHeight) {
      setIsVisible(true);
      return;
    }

    setIsVisible(false);
    return observeEntrance(element, () => {
      entered.current = true;
      setIsVisible(true);
    });
  }, [reducedMotion]);

  return { ref, isVisible };
};
