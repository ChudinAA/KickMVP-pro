
import { TimelineItem } from '@/components/timeline-item';
import { FloatingBubbles } from '@/components/floating-bubbles';
import { ParticleSystem } from '@/components/particle-system';
import { Lightbulb, Users, Target, PenTool, Smartphone, Palette, Code, Database, Settings, Bug, CheckCircle, Gauge, Rocket, Cloud, Handshake } from 'lucide-react';
import { useLanguage } from '@/hooks/use-language';

export const ProcessChapter = () => {
  const { t } = useLanguage();
  const timelineSteps = [
    {
      step: 1,
      title: t.processAnalyzeTitle,
      description: t.processAnalyzeSubtitle,
      icons: [Lightbulb, Users, Target],
      isRight: false
    },
    {
      step: 2,
      title: t.processDesignTitle,
      description: t.processDesignSubtitle,
      icons: [PenTool, Smartphone, Palette],
      isRight: true
    },
    {
      step: 3,
      title: t.processDevTitle,
      description: t.processDevSubtitle,
      icons: [Code, Database, Settings],
      isRight: false
    },
    {
      step: 4,
      title: t.processTestTitle,
      description: t.processTestSubtitle,
      icons: [Bug, CheckCircle, Gauge],
      isRight: true
    },
    {
      step: 5,
      title: t.processDeployTitle,
      description: t.processDeploySubtitle,
      icons: [Rocket, Cloud, Handshake],
      isRight: false
    }
  ];

  return (
    <>
      {/* Process intro section */}
      <section id="chapter4" className="chapter bg-gradient-to-b from-charcoal to-rich-black relative py-20 overflow-hidden">
        <ParticleSystem />
        <FloatingBubbles count={18} className="opacity-95" />
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="text-center">
            <h2 className="text-5xl md:text-7xl font-bold mb-8 text-reveal" data-testid="process-title">
              <span className="gradient-text">
                {t.processTitle}
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto text-reveal">
              {t.processSubtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Timeline steps as separate chapters */}
      {timelineSteps.map((step, index) => (
        <section 
          key={step.step}
          id={`process-step-${step.step}`} 
          className="chapter bg-gradient-to-b from-charcoal to-rich-black relative py-20 overflow-hidden"
          style={{ minHeight: '100vh' }}
        >
          <ParticleSystem />
          <FloatingBubbles count={12} className="opacity-80" />
          
          {/* Карточка с заголовком над ней */}
          <div className="max-w-6xl mx-auto px-6 relative z-10 flex items-center justify-center">
            <div className="w-full max-w-4xl">
              {/* Заголовок над карточкой */}
              <div className="text-center mb-20 relative z-10">
                <h3 className="text-4xl md:text-6xl font-bold gradient-text mb-20 text-reveal leading-tight md:leading-tight">
                  {step.title}
                </h3>
              </div>
              
              <div 
                className="timeline-item-enhanced timeline-card-enhanced relative mx-auto glass-effect rounded-xl p-8 w-full max-w-2xl group timeline-glow-enhanced"
                style={{
                  background: 'rgba(31, 41, 55, 0.4)',
                  backdropFilter: 'blur(15px)',
                  border: '2px solid rgba(99, 102, 241, 0.4)',
                  boxShadow: '0 0 60px rgba(99, 102, 241, 0.4), 0 0 120px rgba(251, 191, 36, 0.2), inset 0 0 30px rgba(99, 102, 241, 0.1)',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
                }}
              >
                {/* Step number circle */}
                <div className="flex items-center justify-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-electric to-amber rounded-full flex items-center justify-center timeline-icon-pulse">
                    <span className="text-white font-bold text-2xl">{step.step}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xl text-gray-300 mb-8 text-center leading-relaxed">
                  {step.description}
                </p>

                {/* Icons */}
                <div className="flex justify-center space-x-6">
                  {step.icons.map((Icon, iconIndex) => (
                    <div 
                      key={iconIndex}
                      className="transition-transform duration-300 hover:scale-125 p-3 rounded-full bg-gradient-to-r from-electric/20 to-amber/20"
                      style={{ animationDelay: `${iconIndex * 0.1}s` }}
                    >
                      <Icon 
                        className={`w-8 h-8 ${
                          iconIndex % 3 === 0 ? 'text-electric' :
                          iconIndex % 3 === 1 ? 'text-amber' :
                          'text-purple-400'
                        }`} 
                      />
                    </div>
                  ))}
                </div>
              </div>
              
            </div>
          </div>
        </section>
      ))}
    </>
  );
};
