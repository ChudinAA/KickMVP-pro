import { useEffect, useRef, useState } from 'react';

export const useScrollAnimations = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const updateScrollProgress = () => {
      const scrollTop = window.pageYOffset;
      const docHeight = document.body.scrollHeight - window.innerHeight;
      const scrollPercent = (scrollTop / docHeight) * 100;
      setScrollProgress(scrollPercent);
    };

    window.addEventListener('scroll', updateScrollProgress);
    return () => window.removeEventListener('scroll', updateScrollProgress);
  }, []);

  const observeElements = (selector: string, callback: (entries: IntersectionObserverEntry[]) => void) => {
    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    observerRef.current = new IntersectionObserver(callback, {
      threshold: 0.1,
      rootMargin: '-10% 0px -10% 0px'
    });

    const elements = document.querySelectorAll(selector);
    elements.forEach(el => observerRef.current?.observe(el));
  };

  const revealOnScroll = (selector: string) => {
    observeElements(selector, (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
        }
      });
    });
  };

  useEffect(() => {
    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  return {
    scrollProgress,
    observeElements,
    revealOnScroll
  };
};
