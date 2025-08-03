import { FloatingBubbles } from '@/components/floating-bubbles';
import { ParticleSystem } from '@/components/particle-system';
import { useLanguage } from '@/hooks/use-language';

export const PromiseChapter = () => {
  const { t } = useLanguage();

  return (
    <section 
      id="chapter2" 
      className="chapter bg-gradient-to-b from-rich-black to-charcoal relative flex items-center justify-center overflow-hidden"
    >
      <ParticleSystem />
      <FloatingBubbles count={13} className="opacity-95" />
      <div className="max-w-6xl mx-auto px-6 text-center relative z-10">
        <div className="mb-16">
          <h2 className="text-5xl md:text-7xl font-bold mb-8 text-reveal" data-testid="promise-title">
            <span className="text-white">{t.promiseTitleDays}</span><br />
            <span className="gradient-text">{t.promiseTitleLaunch}</span>
          </h2>
        </div>
        
        {/* Animated counter */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="glass-effect rounded-2xl p-8 text-reveal" style={{ animationDelay: '0.2s' }}>
            <div 
              className="text-4xl md:text-6xl font-mono font-bold text-amber mb-4 counter"
              data-testid="counter-design"
              data-counter="24"
            >
              0
            </div>
            <div className="text-gray-400 text-lg">{t.promiseHoursDesign}</div>
          </div>
          <div className="glass-effect rounded-2xl p-8 text-reveal" style={{ animationDelay: '0.4s' }}>
            <div 
              className="text-4xl md:text-6xl font-mono font-bold text-electric mb-4 counter"
              data-testid="counter-development"
              data-counter="96"
            >
              0
            </div>
            <div className="text-gray-400 text-lg">{t.promiseHoursDevelopment}</div>
          </div>
          <div className="glass-effect rounded-2xl p-8 text-reveal" style={{ animationDelay: '0.6s' }}>
            <div 
              className="text-4xl md:text-6xl font-mono font-bold text-green-400 mb-4 counter"
              data-testid="counter-waiting"
              data-counter="0"
            >
              0
            </div>
            <div className="text-gray-400 text-lg">{t.promiseHoursTesting}</div>
          </div>
        </div>
        
        <p className="text-xl text-gray-300 max-w-4xl mx-auto text-reveal" style={{ animationDelay: '0.8s' }}>
          {t.promiseSubtitle.split('\n').map((line, index) => (
            <span key={index}>
              {line}
              {index < t.heroTitle.split('\n').length - 1 && <br />}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
};
