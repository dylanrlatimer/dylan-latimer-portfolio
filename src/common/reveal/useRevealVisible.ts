import { useLayoutEffect, useRef, useState, type RefObject } from 'react';

export type UseRevealVisibleOptions<T extends HTMLElement = HTMLElement> = {
  threshold?: number | number[];
  rootMargin?: string;
  // Observe `targetRef` instead of the hook’s ref (same observer options).
  targetRef?: RefObject<T | null>;
};

// One-shot in-view; pair with `data-reveal` (`scroll-reveal.css`).
export function useRevealVisible<T extends HTMLElement = HTMLDivElement>(
  options: UseRevealVisibleOptions<T> = {},
): { ref: RefObject<T | null>; visible: boolean } {
  const { targetRef, threshold = 0.3, rootMargin = '0px 0px -8% 0px' } = options;
  const internalRef = useRef<T>(null);
  const elementRef = targetRef ?? internalRef;
  const [visible, setVisible] = useState(false);
  const didRunRef = useRef(false);

  useLayoutEffect(() => {
    const el = elementRef.current;
    if (!el || didRunRef.current) {
      return;
    }

    const setVisibleOnce = () => {
      didRunRef.current = true;
      setVisible(true);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            continue;
          }
          setVisibleOnce();
          observer.disconnect();
          return;
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(el);

    for (const entry of observer.takeRecords()) {
      if (entry.isIntersecting) {
        setVisibleOnce();
        observer.disconnect();
        return;
      }
    }

    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return { ref: elementRef, visible };
}
