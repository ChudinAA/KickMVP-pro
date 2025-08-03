
import { useState, useRef, useEffect } from 'react';
import { useLanguage } from '@/hooks/use-language';
import { Language, getLanguageInfo } from '@/lib/i18n';
import { ChevronDown } from 'lucide-react';

export const LanguageSwitcher = () => {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const languages: Language[] = ['en', 'ru', 'de', 'fr', 'it', 'es', 'pt'];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLanguageSelect = (selectedLang: Language) => {
    // Добавляем индикатор смены языка
    document.body.setAttribute('data-language-changing', 'true');
    
    setLanguage(selectedLang);
    setIsOpen(false);
    
    // Убираем индикатор после завершения смены
    setTimeout(() => {
      document.body.removeAttribute('data-language-changing');
    }, 500);
  };

  const currentLangInfo = getLanguageInfo(language);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group flex items-center space-x-2 p-3 rounded-full bg-white/5 hover:bg-white/10 transition-all duration-300 border border-white/10 text-gray-300 hover:text-white hover:border-white/30"
        title="Change language"
        data-testid="language-switcher"
      >
        <span className="text-lg">{currentLangInfo.flag}</span>
        <span className="text-sm font-medium hidden sm:block">{currentLangInfo.name}</span>
        <ChevronDown 
          className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} 
        />
      </button>

      {isOpen && (
        <div className="absolute top-full mt-2 right-0 w-48 bg-charcoal/95 backdrop-blur-md border border-white/10 rounded-lg shadow-xl overflow-hidden z-50">
          <div className="py-2">
            {languages.map((lang) => {
              const langInfo = getLanguageInfo(lang);
              const isSelected = language === lang;
              
              return (
                <button
                  key={lang}
                  onClick={() => handleLanguageSelect(lang)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 text-left transition-all duration-200 ${
                    isSelected 
                      ? 'bg-gradient-to-r from-electric/20 to-amber/20 text-white border-l-2 border-electric' 
                      : 'text-gray-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span className="text-lg">{langInfo.flag}</span>
                  <span className="text-sm font-medium">{langInfo.name}</span>
                  {isSelected && (
                    <div className="ml-auto w-2 h-2 rounded-full bg-electric animate-pulse" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
