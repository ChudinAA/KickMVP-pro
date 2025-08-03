import { useEffect } from 'react';
import { Navigation } from '@/components/navigation';
import { ScrollProgress } from '@/components/scroll-progress';
import { ParticleSystem } from '@/components/particle-system';
import { HeroChapter } from '@/components/chapters/hero-chapter';
import { PromiseChapter } from '@/components/chapters/promise-chapter';
import { PortfolioChapter } from '@/components/chapters/portfolio-chapter';
import { ProcessChapter } from '@/components/chapters/process-chapter';
import { CtaChapter } from '@/components/chapters/cta-chapter';
import { useSmoothScroll } from '@/hooks/use-smooth-scroll';
import { initStoryScroll, cleanupStoryScroll } from '@/lib/scroll-story';
import { Github, Linkedin, Twitter } from 'lucide-react';

export default function Home() {
  useSmoothScroll();

  useEffect(() => {
    // Initialize optimized story scroll animations
    const timer = setTimeout(() => {
      initStoryScroll();
    }, 100);

    return () => {
      clearTimeout(timer);
      // Не очищаем анимации при размонтировании, если происходит смена языка
      const isLanguageChange = document.body.hasAttribute('data-language-changing');
      if (!isLanguageChange) {
        cleanupStoryScroll();
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-rich-black text-gray-100">
      <Navigation />
      <ScrollProgress />

      <HeroChapter />
      <PromiseChapter />
      <PortfolioChapter />
      <ProcessChapter />
      <CtaChapter />
    </div>
  );
}