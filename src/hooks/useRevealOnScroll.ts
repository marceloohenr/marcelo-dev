import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from './useReducedMotion';

export const useRevealOnScroll = <T extends HTMLElement>(
  threshold = 0.14,
  rootMargin = '0px 0px -12% 0px'
) => {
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
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entered.current = true;
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        rootMargin,
        threshold,
      }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [reducedMotion, rootMargin, threshold]);

  return { ref, isVisible };
};
