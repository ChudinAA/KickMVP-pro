import { ChevronDown, Play } from 'lucide-react';
import { useSmoothScroll } from '@/hooks/use-smooth-scroll';
import { useLanguage } from '@/hooks/use-language';

export const HeroChapter = () => {
  const { scrollTo } = useSmoothScroll();
  const { t } = useLanguage();

  const handleScrollToPortfolio = () => {
    scrollTo('#chapter3');
  };

  const handleStartProject = () => {
    scrollTo('#chapter5');
  };

  return (
    <section 
      id="chapter1" 
      className="chapter morphing-bg relative flex items-center justify-center overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, var(--rich-black) 0%, var(--charcoal) 25%, var(--cosmic) 50%, var(--electric) 75%, var(--amber) 100%)',
        backgroundSize: '300% 300%',
        animation: 'gradient-shift 15s ease infinite'
      }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      
      {/* Floating geometric shapes */}
      <div className="absolute top-20 left-20 w-32 h-32 bg-electric opacity-20 rounded-full animate-float"></div>
      <div className="absolute bottom-40 right-32 w-24 h-24 bg-amber opacity-30 animate-morph"></div>
      <div className="absolute top-1/2 left-10 w-16 h-16 bg-gradient-to-r from-electric to-amber opacity-25 animate-pulse-slow"></div>

      <div className="relative z-10 text-center max-w-6xl mx-auto px-6">
        <div className="mb-4">
          <div className="text-lg md:text-xl font-medium text-electric mb-2 text-reveal">
            {t.heroSubbrand}
          </div>
        </div>
        
        <h1 
          id="heroTitle"
          className="text-6xl md:text-8xl font-black mb-8 text-reveal"
          data-testid="hero-title"
        >
          <span className="gradient-text">
            {t.heroTitle.split('\n').map((line, index) => (
              <span key={index}>
                {line}
                {index < t.heroTitle.split('\n').length - 1 && <br />}
              </span>
            ))}
          </span>
        </h1>
        
        <p 
          id="heroSubtitle"
          className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto text-reveal"
          data-testid="hero-subtitle"
        >
          {t.heroSubtitle}
        </p>
        
        <div 
          id="heroActions"
          className="flex flex-col md:flex-row gap-6 justify-center items-center text-reveal"
          data-testid="hero-actions"
        >
          <button 
            className="cta-energy relative px-8 py-4 text-lg font-semibold rounded-xl z-10"
            onClick={handleStartProject}
            data-testid="button-start-project"
          >
            <span className="relative z-10">{t.heroStartProject}</span>
          </button>
          
          <button 
            className="flex items-center space-x-3 text-gray-400 hover:text-white transition-colors"
            onClick={handleScrollToPortfolio}
            data-testid="button-view-portfolio"
          >
            <div className="w-8 h-8 rounded-full bg-gray-600/30 flex items-center justify-center">
              <Play className="w-4 h-4 text-gray-300 ml-0.5" />
            </div>
            <span>{t.heroViewPortfolio}</span>
          </button>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-8 h-8 text-electric" />
      </div>
    </section>
  );
};
