import { useState, useEffect } from 'react';
import { Rocket, Mail, MessageCircle } from 'lucide-react';
import { useSmoothScroll } from '@/hooks/use-smooth-scroll';
import { useLanguage } from '@/hooks/use-language';
import { LanguageSwitcher } from '@/components/language-switcher';

export const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollTo } = useSmoothScroll();
  const { t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const contactItems = [
    { 
      href: 'mailto:info.kickmvp@gmail.com', 
      label: t.contactEmail,
      icon: <Mail className="w-5 h-5" />,
      hoverColor: 'hover:text-electric hover:border-electric/50'
    },
    { 
      href: 'https://t.me/kickmvp', 
      label: t.contactTelegram,
      icon: <MessageCircle className="w-5 h-5" />,
      hoverColor: 'hover:text-amber hover:border-amber/50',
      external: true
    }
  ];

  const handleNavClick = (href: string) => {
    scrollTo(href);
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'glass-effect' : 'bg-transparent'
      }`}
      data-testid="navigation"
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-electric to-amber rounded-lg flex items-center justify-center animate-glow">
              <Rocket className="text-white w-5 h-5" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-electric to-amber bg-clip-text text-transparent">
              KickMVP
            </span>
          </div>
          
          <div className="hidden md:flex space-x-4">
            <LanguageSwitcher />
            {contactItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                {...(item.external && { target: '_blank', rel: 'noopener noreferrer' })}
                className={`group p-3 rounded-full bg-white/5 hover:bg-white/10 transition-all duration-300 border border-white/10 text-gray-300 ${item.hoverColor}`}
                title={`${t.contactVia} ${item.label}`}
                data-testid={`contact-${item.label.toLowerCase()}`}
              >
                {item.icon}
              </a>
            ))}
          </div>
          
          {/* Mobile version */}
          <div className="flex md:hidden space-x-2">
            <LanguageSwitcher />
            {contactItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                {...(item.external && { target: '_blank', rel: 'noopener noreferrer' })}
                className={`group p-2 rounded-full bg-white/5 hover:bg-white/10 transition-all duration-300 border border-white/10 text-gray-300 ${item.hoverColor}`}
                title={`${t.contactVia} ${item.label}`}
                data-testid={`contact-${item.label.toLowerCase()}-mobile`}
              >
                {item.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};
