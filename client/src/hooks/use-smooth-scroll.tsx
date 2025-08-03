import { useEffect } from 'react';

export const useSmoothScroll = () => {
  useEffect(() => {
    // Disable Lenis for better performance, use native smooth scroll instead
    return () => {};
  }, []);

  const scrollTo = (target: string | HTMLElement, options?: any) => {
    if (typeof target === 'string') {
      const element = document.querySelector(target);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start', ...options });
      }
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start', ...options });
    }
  };

  return { scrollTo };
};
